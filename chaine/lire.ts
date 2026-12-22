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

export type Range = 'outils' | 'publication'
export const RANGES: readonly Range[] = ['outils', 'publication']
/**
 * Un contexte du modifier `club` : l'identité Webisport ou un Thème de référence fictif (ADR 0004,
 * récits 26 et 27), jamais un Club réel.
 */
export type Club = string
export interface Permutation {
  gamme: Range
  club: Club
}

export interface Pair {
  /** Un jeton, une pile de jetons (calque sur un fond) ou un littéral `#rrggbb`. */
  on: string | string[]
  min: number
  /** Les Gammes où la paire vaut, quand son fond n'est un rôle que de celles-là. Absent : toutes. */
  ranges?: Range[]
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
export type Token = TypedValue & {
  nom: string
  description?: string
  /** L'extension `fr.webisport.design`. */
  ext: {
    usage?: string
    avoid?: string
    contrast?: Pair[]
    /**
     * Les seules Gammes où un rôle du Thème sort : les contextes de `club` valent pour les deux, et
     * tous leurs rôles ne sont pas des deux (ADR 0015). Absent : toutes.
     */
    ranges?: Range[]
    /** Une durée qui tombe à 0 en mouvement réduit (`prefers-reduced-motion: reduce`). */
    reducedMotion?: boolean
    /**
     * L'unité de sortie d'un rôle : `rem` pour une taille de texte en px (WCAG 1.4.4), `deg` pour
     * un nombre qui est un angle, que CSS n'accepte pas nu dans `skewX()`.
     */
    unit?: 'rem' | 'deg'
    /** D'où vient une valeur fixée (un ADR, un fichier). */
    source?: string
    arbitration?: Arbitration
  }
  /** Le jeton dont il est l'alias (`color.neutral.100`), s'il en est un. */
  alias?: string
}

export interface Source {
  /** Les jetons d'une permutation, dans l'ordre de la source. */
  appliquer: (permutation: Permutation) => Map<string, Token>
  /** Les fichiers JSON de la source, par nom, tels qu'écrits (pour les contrôles de la source). */
  fichiers: Map<string, unknown>
  /** Les fichiers de chaque contexte des modifiers : `gamme.outils` → `['outils.tokens.json']`. */
  contextes: Map<string, string[]>
}

/**
 * Les chemins des jetons (les nœuds qui portent un `$value`) d'un groupe DTCG tel qu'écrit, en
 * profondeur et dans l'ordre du fichier.
 */
export function tokensOf(node: unknown, path: string[] = []): string[] {
  if (!node || typeof node !== 'object') return []
  if ('$value' in node) return [path.join('.')]
  return Object.entries(node)
    .filter(([key]) => !key.startsWith('$'))
    .flatMap(([key, child]) => tokensOf(child, [...path, key]))
}

const order = (files: unknown[]): string[] => [...new Set(files.flatMap((f) => tokensOf(f)))]

/**
 * Lit la source de `folder`. `overrides` remplace le contenu de fichiers de ce dossier, par nom,
 * sans toucher au disque : l'usine y passe les Thèmes de référence qu'elle vient de calculer.
 */
export async function readSource(
  folder: string,
  overrides: ReadonlyMap<string, string> = new Map(),
): Promise<Source> {
  const readText = (name: string) => overrides.get(name) ?? readFileSync(join(folder, name), 'utf8')
  const path = join(folder, RESOLVER)
  const text = readText(RESOLVER)
  const config = defineConfig({}, { cwd: pathToFileURL(`${folder}/`) })
  const req = async (src: URL) => {
    const file = fileURLToPath(src)
    return dirname(file) === resolve(folder) ? readText(basename(file)) : readFileSync(file, 'utf8')
  }
  const { resolver } = await parse([{ src: text, filename: pathToFileURL(path) }], {
    config,
    req,
  })
  const definition = JSON.parse(text) as {
    sets: Record<string, { sources: { $ref: string }[] }>
    modifiers: Record<string, { contexts: Record<string, { $ref: string }[]> }>
  }
  const files = new Map<string, unknown>()
  const read = (ref: string) => {
    const name = ref.replace(/^\.\//, '')
    if (!files.has(name)) files.set(name, JSON.parse(readText(name)))
    return name
  }
  const contexts = new Map<string, string[]>()
  const foundation: string[] = Object.values(definition.sets).flatMap((s) =>
    s.sources.map((r) => read(r.$ref)),
  )
  for (const [modifier, m] of Object.entries(definition.modifiers))
    for (const [context, refs] of Object.entries(m.contexts))
      contexts.set(
        `${modifier}.${context}`,
        refs.map((r) => read(r.$ref)),
      )
  const rankOf = (p: Permutation) => {
    const names = [
      ...foundation,
      ...(contexts.get(`gamme.${p.gamme}`) ?? []),
      ...(contexts.get(`club.${p.club}`) ?? []),
    ]
    return new Map(order(names.map((n) => files.get(n))).map((name, i) => [name, i]))
  }

  const cache = new Map<string, Map<string, Token>>()
  const applyPermutation = (permutation: Permutation) => {
    // Un modifier absent de la source (le `club` retiré pour lire le Socle seul) n'est pas passé.
    const entry = Object.fromEntries(
      Object.entries({ gamme: permutation.gamme, club: permutation.club }).filter(
        ([m]) => m in definition.modifiers,
      ),
    )
    const key = JSON.stringify(entry)
    const already = cache.get(key)
    if (already) return already
    const tokens = resolver.apply(entry) as Record<string, TokenNormalized>
    const rank = rankOf(permutation)
    const sorted = Object.values(tokens).sort(
      (a, b) =>
        (rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity) || a.id.localeCompare(b.id),
    )
    const inRange = ({ ranges }: { ranges?: Range[] }) =>
      ranges === undefined || ranges.includes(permutation.gamme)
    const result = new Map(
      sorted.flatMap((t) => {
        const ext = ((t.$extensions as Record<string, unknown> | undefined)?.[EXTENSION] ??
          {}) as Token['ext']
        if (!inRange(ext)) return []
        // Terrazzo a validé la valeur selon son type DTCG ; un type qu'aucune sortie n'émet passe
        // ici tel quel et les contrôles le refusent (`checkSource`).
        const token = {
          nom: t.id,
          type: t.$type,
          valeur: t.$value,
          description: t.$description,
          ext: ext.contrast ? { ...ext, contrast: ext.contrast.filter(inRange) } : ext,
          alias: typeof t.aliasOf === 'string' ? t.aliasOf : undefined,
        } as Token
        return [[t.id, token] as const]
      }),
    )
    cache.set(key, result)
    return result
  }
  return { appliquer: applyPermutation, fichiers: files, contextes: contexts }
}

/**
 * Un jeton primitif du Socle, qui ne sort jamais en variable : une Gamme le choisit par un rôle.
 * Une famille par Fondation qui porte des valeurs brutes.
 */
export const PRIMITIVE_FAMILIES = [
  'color',
  'font',
  'font-weight',
  'dimension',
  'number',
  'shadow',
  'duration',
  'easing',
] as const
const PRIMITIVE = new RegExp(`^(${PRIMITIVE_FAMILIES.join('|')})\\.`)
export const isPrimitive = (name: string) => PRIMITIVE.test(name)

/** Un jeton du Décor (récit 17) : hors des rôles de Gamme, émis seulement en Dart. */
export const isDecor = (name: string) => name.startsWith('decor.')

/** Un rôle : ni primitif ni Décor. Seuls les rôles sortent en variables `--ws-*`. */
export const isRole = (name: string) => !isPrimitive(name) && !isDecor(name)
