// La source des jetons (ADR 0006) lue par Terrazzo : le resolver DTCG 2025.10 de `tokens/`, le set
// du Socle puis les modifiers `gamme` et `club`, appliqués par permutation. Terrazzo fait la
// lecture, la validation et la résolution des alias ; les sorties sont écrites par `sorties.ts` et
// `dart.ts`. Copié de Katalyx (`chaine/lire.ts`, v0.2.1) puis adapté : Gamme et Club au lieu de
// Déclinaison et thème, pas de sombre (ADR 0005), extension `fr.webisport.design`.
import { readFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { defineConfig, parse, type TokenNormalized } from '@terrazzo/parser'

export const RESOLVER = 'webisport.resolver.json'
export const EXTENSION = 'fr.webisport.design'

export type Gamme = 'outils' | 'publication'
export const GAMMES: readonly Gamme[] = ['outils', 'publication']
/**
 * Un contexte du modifier `club` : l'identité Webisport ou un Thème de référence fictif (ADR 0004,
 * récits 26 et 27), jamais un Club réel.
 */
export type Club = string
export interface Permutation {
  gamme: Gamme
  club: Club
}

export interface Pair {
  /** Un jeton, une pile de jetons (calque sur un fond) ou un littéral `#rrggbb`. */
  on: string | string[]
  min: number
}

/** Une valeur encore libre, relevée dans un prototype et tranchée par le conseil (ticket #18). */
export interface Arbitration {
  status: string
  source: string
  note?: string
}

/** Une mesure DTCG : `dimension` ou `duration`. */
export interface Measure {
  value: number
  unit: string
}

/** Une couleur DTCG telle que la source l'écrit : sRGB, avec son hex (contrôle `token-source`). */
export interface ColorValue {
  colorSpace?: string
  components?: number[]
  hex: string
  alpha?: number
}

/** Une ombre DTCG. */
export interface ShadowLayer {
  color: ColorValue
  offsetX: Measure
  offsetY: Measure
  blur: Measure
  spread: Measure
  inset?: boolean
}

/**
 * La valeur d'un jeton, discriminée par son type : un émetteur qui `switch` sur `type` sans traiter
 * l'un d'eux ne compile pas. Un type absent d'ici est refusé par les contrôles (`TOKEN_TYPES`).
 */
export type TypedValue =
  | { type: 'color'; valeur: ColorValue }
  | { type: 'dimension'; valeur: Measure }
  | { type: 'duration'; valeur: Measure }
  | { type: 'number'; valeur: number }
  | { type: 'fontWeight'; valeur: number }
  | { type: 'fontFamily'; valeur: string[] }
  | { type: 'cubicBezier'; valeur: number[] }
  | { type: 'shadow'; valeur: ShadowLayer | ShadowLayer[] }

export type TokenType = TypedValue['type']

/** Les types de jeton que les sorties savent émettre. */
export const TOKEN_TYPES: readonly TokenType[] = [
  'color',
  'dimension',
  'duration',
  'number',
  'fontWeight',
  'fontFamily',
  'cubicBezier',
  'shadow',
]

/** Pour le `default` d'un `switch` sur `type` : ne compile que si tous les types sont traités. */
export function unhandledType(token: never): never {
  throw new Error(`type de jeton non traité : ${(token as { type: string }).type}`)
}

/** Ce que les sorties et les contrôles lisent d'un jeton. */
export type Jeton = TypedValue & {
  nom: string
  description?: string
  /** L'extension `fr.webisport.design`. */
  ext: {
    usage?: string
    avoid?: string
    contrast?: Pair[]
    /** Une durée qui tombe à 0 en mouvement réduit (`prefers-reduced-motion: reduce`). */
    reducedMotion?: boolean
    /** L'unité de sortie d'un rôle : `rem` pour une taille de texte en px (WCAG 1.4.4). */
    unit?: 'rem'
    /** D'où vient une valeur fixée (un ADR, un fichier). */
    source?: string
    arbitration?: Arbitration
  }
  /** Le jeton dont il est l'alias (`color.neutral.100`), s'il en est un. */
  alias?: string
}

export interface Source {
  /** Les jetons d'une permutation, dans l'ordre de la source. */
  appliquer: (permutation: Permutation) => Map<string, Jeton>
  /** Les fichiers JSON de la source, par nom, tels qu'écrits (pour les contrôles de la source). */
  fichiers: Map<string, unknown>
  /** Les fichiers de chaque contexte des modifiers : `gamme.outils` → `['outils.tokens.json']`. */
  contextes: Map<string, string[]>
}

/**
 * Les chemins des jetons (les nœuds qui portent un `$value`) d'un groupe DTCG tel qu'écrit, en
 * profondeur et dans l'ordre du fichier.
 */
export function jetonsDe(noeud: unknown, chemin: string[] = []): string[] {
  if (!noeud || typeof noeud !== 'object') return []
  if ('$value' in noeud) return [chemin.join('.')]
  return Object.entries(noeud)
    .filter(([cle]) => !cle.startsWith('$'))
    .flatMap(([cle, enfant]) => jetonsDe(enfant, [...chemin, cle]))
}

const ordre = (fichiers: unknown[]): string[] => [...new Set(fichiers.flatMap((f) => jetonsDe(f)))]

/**
 * Lit la source de `dossier`. `surcharges` remplace le contenu de fichiers de ce dossier, par nom,
 * sans toucher au disque : l'usine y passe les Thèmes de référence qu'elle vient de calculer.
 */
export async function lireSource(
  dossier: string,
  surcharges: ReadonlyMap<string, string> = new Map(),
): Promise<Source> {
  const lireTexte = (nom: string) => surcharges.get(nom) ?? readFileSync(join(dossier, nom), 'utf8')
  const chemin = join(dossier, RESOLVER)
  const texte = lireTexte(RESOLVER)
  const config = defineConfig({}, { cwd: pathToFileURL(`${dossier}/`) })
  const req = async (src: URL) => {
    const fichier = fileURLToPath(src)
    return dirname(fichier) === resolve(dossier)
      ? lireTexte(basename(fichier))
      : readFileSync(fichier, 'utf8')
  }
  const { resolver } = await parse([{ src: texte, filename: pathToFileURL(chemin) }], {
    config,
    req,
  })
  const definition = JSON.parse(texte) as {
    sets: Record<string, { sources: { $ref: string }[] }>
    modifiers: Record<string, { contexts: Record<string, { $ref: string }[]> }>
  }
  const fichiers = new Map<string, unknown>()
  const lire = (ref: string) => {
    const nom = ref.replace(/^\.\//, '')
    if (!fichiers.has(nom)) fichiers.set(nom, JSON.parse(lireTexte(nom)))
    return nom
  }
  const contextes = new Map<string, string[]>()
  const socle: string[] = Object.values(definition.sets).flatMap((s) =>
    s.sources.map((r) => lire(r.$ref)),
  )
  for (const [modifier, m] of Object.entries(definition.modifiers))
    for (const [contexte, refs] of Object.entries(m.contexts))
      contextes.set(
        `${modifier}.${contexte}`,
        refs.map((r) => lire(r.$ref)),
      )
  const rangDe = (p: Permutation) => {
    const noms = [
      ...socle,
      ...(contextes.get(`gamme.${p.gamme}`) ?? []),
      ...(contextes.get(`club.${p.club}`) ?? []),
    ]
    return new Map(ordre(noms.map((n) => fichiers.get(n))).map((nom, i) => [nom, i]))
  }

  const cache = new Map<string, Map<string, Jeton>>()
  const appliquer = (permutation: Permutation) => {
    // Un modifier absent de la source (le `club` retiré pour lire le Socle seul) n'est pas passé.
    const entree = Object.fromEntries(
      Object.entries({ gamme: permutation.gamme, club: permutation.club }).filter(
        ([m]) => m in definition.modifiers,
      ),
    )
    const cle = JSON.stringify(entree)
    const deja = cache.get(cle)
    if (deja) return deja
    const jetons = resolver.apply(entree) as Record<string, TokenNormalized>
    const rang = rangDe(permutation)
    const tries = Object.values(jetons).sort(
      (a, b) =>
        (rang.get(a.id) ?? Infinity) - (rang.get(b.id) ?? Infinity) || a.id.localeCompare(b.id),
    )
    const resultat = new Map(
      tries.map((t) => [
        t.id,
        // Terrazzo a validé la valeur selon son type DTCG ; un type qu'aucune sortie n'émet passe
        // ici tel quel et les contrôles le refusent (`verifierSource`).
        {
          nom: t.id,
          type: t.$type,
          valeur: t.$value,
          description: t.$description,
          ext: ((t.$extensions as Record<string, unknown> | undefined)?.[EXTENSION] ??
            {}) as Jeton['ext'],
          alias: typeof t.aliasOf === 'string' ? t.aliasOf : undefined,
        } as Jeton,
      ]),
    )
    cache.set(cle, resultat)
    return resultat
  }
  return { appliquer, fichiers, contextes }
}

/**
 * Un jeton primitif du Socle, qui ne sort jamais en variable : une Gamme le choisit par un rôle.
 * Une famille par Fondation qui porte des valeurs brutes.
 */
export const FAMILLES_PRIMITIVES = [
  'color',
  'font',
  'font-weight',
  'dimension',
  'number',
  'shadow',
  'duration',
  'easing',
] as const
const PRIMITIF = new RegExp(`^(${FAMILLES_PRIMITIVES.join('|')})\\.`)
export const estPrimitif = (nom: string) => PRIMITIF.test(nom)

/** Un jeton du Décor (récit 17) : hors des rôles de Gamme, émis seulement en Dart. */
export const estDecor = (nom: string) => nom.startsWith('decor.')

/** Un rôle : ni primitif ni Décor. Seuls les rôles sortent en variables `--ws-*`. */
export const estRole = (nom: string) => !estPrimitif(nom) && !estDecor(nom)
