// Les Thèmes de référence (récits 26 et 27, ADR 0004 et 0006) : leurs deux couleurs saisies sont
// dans `tokens/themes-de-reference.json` ; l'usine les passe par la règle de dérivation du paquet
// (`packages/design/src/theme/`), la seule qui existe, et en produit :
// - `tokens/club-<id>.tokens.json`, un contexte du modifier `club` par Thème, que les contrôles
//   vérifient paire par paire sur les hex émis comme toute la source ;
// - `packages/design/src/theme/socle.g.ts`, les valeurs du Socle que la règle lit (encres, chrome de
//   repli, erreur, fonds clairs du texte coloré), pour qu'elle tourne sans lire `tokens/` ;
// - `packages/design/derivation/vecteurs.json`, les vecteurs du contrôle serveur du plugin.
// La règle lit le Socle dans la source même : une valeur du Socle changée change aussitôt les
// Thèmes de référence, sans attendre que `socle.g.ts` soit réécrit.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  declaredPairs,
  deriveThemeWith,
  KNOWN_RULE_VERSIONS,
  type ResolvedTheme,
  RULE_VERSION,
  type Socle,
} from '../packages/design/src/theme/derive-theme.ts'
import { type Arbitration, GAMMES, type Jeton, type Pair, RESOLVER, type Source } from './lire.ts'

export const REFERENCES = 'themes-de-reference.json'
export const fichierDuClub = (id: string) => `club-${id}.tokens.json`
const ENTETE =
  'Généré par `pnpm design:tokens` depuis tokens/ (ADR 0006) : ne pas modifier à la main.'

/** Un Thème de référence tel que saisi : deux couleurs `#rrggbb`, ou un alias d'un primitif. */
export interface ThemeDeReference {
  name: string
  color1: string
  color2: string
  /** Le cas difficile de la règle que ce Thème reproduit. */
  case: string
  arbitration?: Arbitration
}

export function lireReferences(dossier: string): Map<string, ThemeDeReference> {
  const json = JSON.parse(readFileSync(join(dossier, REFERENCES), 'utf8')) as {
    themes: Record<string, ThemeDeReference>
  }
  return new Map(Object.entries(json.themes))
}

/** Le resolver sans le modifier `club` : le Socle et les Gammes seuls, que la règle lit. */
export function resolverSansClub(texte: string): string {
  const resolver = JSON.parse(texte) as {
    modifiers: Record<string, unknown>
    resolutionOrder: { $ref: string }[]
  }
  delete resolver.modifiers.club
  resolver.resolutionOrder = resolver.resolutionOrder.filter((r) => r.$ref !== '#/modifiers/club')
  return JSON.stringify(resolver)
}

/** Les contextes du modifier `club` et les Thèmes de référence se répondent un pour un. */
export function verifierContextes(
  resolver: string,
  references: Map<string, ThemeDeReference>,
): string[] {
  const contextes = Object.keys(
    (JSON.parse(resolver) as { modifiers: { club?: { contexts: Record<string, unknown> } } })
      .modifiers.club?.contexts ?? {},
  )
  return [
    ...[...references.keys()]
      .filter((id) => !contextes.includes(id))
      .map((id) => `${id} : Thème de référence absent du modifier club (${RESOLVER})`),
    ...contextes
      .filter((id) => !references.has(id))
      .map((id) => `${id} : contexte du modifier club sans Thème de référence (${REFERENCES})`),
  ]
}

// --- Les rôles d'un Thème résolu en jetons ---------------------------------------------------------

/** Les fonds où le texte coloré tient l'AA : ses paires déclarées, dans chaque Gamme. */
const FONDS_DU_TEXTE_COLORE = ['background', 'surface']

interface Role {
  nom: string
  /** Le rôle du Thème résolu dont il prend la valeur. */
  champ: keyof Pick<ResolvedTheme, 'chrome' | 'onChrome' | 'accent' | 'onAccent' | 'coloredText'>
  description: string
  usage: string
  avoid: string
  contrast: Pair[]
}

const ROLES: Role[] = [
  {
    nom: 'chrome',
    champ: 'chrome',
    description: 'Le chrome : la couleur la plus foncée du Thème, en aplat exact (Signature 3).',
    usage:
      'Barre latérale, en-tête, navigation basse, bouton principal, Boîte de chiffres mise en avant.',
    avoid: 'Un texte sur fond clair : employer colored-text.',
    contrast: [],
  },
  {
    nom: 'on-chrome',
    champ: 'onChrome',
    description: 'L’encre posée sur le chrome, calculée par la règle de dérivation.',
    usage: 'Texte et icônes sur le chrome.',
    avoid: 'Un texte sur fond clair.',
    contrast: [{ on: 'chrome', min: 4.5 }],
  },
  {
    nom: 'accent',
    champ: 'accent',
    description: 'L’accent : l’autre couleur du Thème, en aplat exact, rare.',
    usage: 'Onglet actif, trait oblique, bandes, aplat d’action rare.',
    avoid: 'Une erreur (ADR 0002) ; un texte sur fond clair ; un bouton (ADR 0012).',
    contrast: [],
  },
  {
    nom: 'on-accent',
    champ: 'onAccent',
    description: 'L’encre posée sur l’accent, calculée par la règle de dérivation.',
    usage: 'Texte et icônes sur un aplat d’accent.',
    avoid: 'Un texte sur fond clair.',
    contrast: [{ on: 'accent', min: 4.5 }],
  },
  {
    nom: 'colored-text',
    champ: 'coloredText',
    description: 'Le texte coloré, dérivé du chrome et assombri jusqu’à l’AA (ADR 0004, 0005).',
    usage: 'Liens, onglet actif, filets et tout texte coloré sur fond clair.',
    avoid: 'Un dérivé de l’accent, qui tomberait sur l’olive ou le gris.',
    contrast: FONDS_DU_TEXTE_COLORE.map((on) => ({ on, min: 4.5 })),
  },
]

const hexDe = (j: Jeton | undefined) => (j?.type === 'color' ? j.valeur.hex : undefined)

/** Les valeurs du Socle que la règle lit, prises dans la source (le modifier `club` retiré). */
export function socleDeLaRegle(source: Source): { socle?: Socle; fautes: string[] } {
  const fautes: string[] = []
  const lu = (gamme: (typeof GAMMES)[number], nom: string) => {
    const hex = hexDe(source.appliquer({ gamme, club: '' }).get(nom))
    if (!hex) fautes.push(`${nom} : couleur du Socle absente, la règle de dérivation la lit`)
    return hex ?? ''
  }
  const socle: Socle = {
    inkLight: lu('outils', 'color.ink.light'),
    inkDark: lu('outils', 'color.ink.dark'),
    fallbackChrome: lu('outils', 'color.fallback-chrome'),
    error: lu('outils', 'color.error'),
    coloredTextBackgrounds: [
      ...new Set(GAMMES.flatMap((g) => FONDS_DU_TEXTE_COLORE.map((r) => lu(g, r)))),
    ],
  }
  return fautes.length > 0 ? { fautes } : { socle, fautes }
}

/** Le Thème résolu de chaque Thème de référence ; un alias `{color.…}` se lit dans le Socle. */
export function deriverLesReferences(
  references: Map<string, ThemeDeReference>,
  socle: Socle,
  source: Source,
): { themes: Map<string, ResolvedTheme>; fautes: string[] } {
  const jetons = source.appliquer({ gamme: 'outils', club: '' })
  const saisie = (valeur: string) => {
    const alias = /^\{(.+)\}$/.exec(valeur)?.[1]
    return alias ? (hexDe(jetons.get(alias)) ?? valeur) : valeur
  }
  const themes = new Map<string, ResolvedTheme>()
  const fautes: string[] = []
  for (const [id, ref] of references)
    try {
      themes.set(id, deriveThemeWith(socle, saisie(ref.color1), saisie(ref.color2)))
    } catch (e) {
      fautes.push(`${id} : ${(e as Error).message} (${REFERENCES})`)
    }
  return { themes, fautes }
}

/** Du JSON indenté comme Biome l'écrit : un tableau de valeurs simples tient sur une ligne. */
export function json(valeur: unknown): string {
  return `${JSON.stringify(valeur, null, 2).replace(/\[\n\s+([^[\]{}]*?)\n\s*\]/g, (_, items: string) => `[${items.split(/,\n\s*/).join(', ')}]`)}\n`
}

const couleurDtcg = (hex: string) => ({
  colorSpace: 'srgb',
  components: [1, 3, 5].map(
    (i) => Math.round((Number.parseInt(hex.slice(i, i + 2), 16) / 255) * 10000) / 10000,
  ),
  alpha: 1,
  hex,
})

/** Le contexte `club` d'un Thème de référence : ses rôles de marque en hex `srgb`. */
export function clubTokens(ref: ThemeDeReference, theme: ResolvedTheme): string {
  const drapeaux = [
    theme.chromeIsFallback ? 'chrome de repli' : '',
    theme.accentNearWhite ? 'accent quasi blanc' : '',
  ].filter(Boolean)
  const avertissements = theme.warnings.map((w) => w.code)
  const description = [
    `${ENTETE} Thème de référence « ${ref.name} », fictif. ${ref.case}`,
    ` Couleurs saisies ${theme.color1} et ${theme.color2}, règle de dérivation v${theme.version}`,
    drapeaux.length > 0 ? `, ${drapeaux.join(', ')}` : '',
    avertissements.length > 0 ? ` ; avertissements : ${avertissements.join(', ')}.` : '.',
  ].join('')
  const jetons: Record<string, unknown> = { $description: description }
  for (const role of ROLES)
    jetons[role.nom] = {
      $type: 'color',
      $value: couleurDtcg(theme[role.champ]),
      $description: role.description,
      $extensions: {
        'fr.webisport.design': { usage: role.usage, avoid: role.avoid, contrast: role.contrast },
      },
    }
  return json(jetons)
}

/** `socle.g.ts` : les valeurs du Socle que la règle lit hors de la chaîne. */
export function socleTs(socle: Socle): string {
  const fonds = socle.coloredTextBackgrounds.map((f) => `'${f}'`).join(', ')
  return `// ${ENTETE}
import type { Socle } from './derive-theme.ts'

/** Les valeurs du Socle que la règle de dérivation lit (ADR 0004). */
export const SOCLE: Socle = {
  inkLight: '${socle.inkLight}',
  inkDark: '${socle.inkDark}',
  fallbackChrome: '${socle.fallbackChrome}',
  error: '${socle.error}',
  coloredTextBackgrounds: [${fonds}],
}
`
}

/** `vecteurs.json` : le format est décrit dans `packages/design/README.md`. */
export function vecteurs(
  references: Map<string, ThemeDeReference>,
  themes: Map<string, ResolvedTheme>,
  socle: Socle,
): string {
  return json({
    $comment: ENTETE,
    $description:
      'Les vecteurs de la règle de dérivation (spec #15) : pour chaque Thème de référence, les deux couleurs saisies et le Thème résolu attendu. Le contrôle serveur du plugin vérifie qu’un Thème résolu porte une version connue (knownVersions), des hex #rrggbb, et que chaque paire de pairs atteint son min par la formule WCAG 2 ; un fond en #rrggbb est un fond du Socle, sinon c’est un rôle du Thème résolu.',
    ruleVersion: RULE_VERSION,
    knownVersions: KNOWN_RULE_VERSIONS,
    pairs: declaredPairs(socle),
    themes: [...themes].map(([id, theme]) => ({
      id,
      name: references.get(id)?.name,
      input: { color1: theme.color1, color2: theme.color2 },
      theme,
    })),
  })
}
