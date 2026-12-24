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
import type { Hex } from '../packages/design/src/theme/contrast.ts'
import {
  declaredPairs,
  deriveThemeWith,
  KNOWN_RULE_VERSIONS,
  type NewRole,
  type ResolvedTheme,
  RULE_VERSION,
  roleFallbacks,
  type Socle,
} from '../packages/design/src/theme/derive-theme.ts'
import {
  type Arbitration,
  type Pair,
  RANGES,
  type Range,
  RESOLVER,
  type Source,
  type Token,
} from './lire.ts'

export const REFERENCES = 'themes-de-reference.json'
export const clubFile = (id: string) => `club-${id}.tokens.json`
const HEADER =
  'Généré par `pnpm design:tokens` depuis tokens/ (ADR 0006) : ne pas modifier à la main.'

/** Un Thème de référence tel que saisi : deux couleurs `#rrggbb`, ou un alias d'un primitif. */
export interface ReferenceTheme {
  name: string
  color1: string
  color2: string
  /** Le cas difficile de la règle que ce Thème reproduit. */
  case: string
  /** D'où il vient, pour le mainteneur : le site montre `case`, jamais elle. */
  provenance?: string
  arbitration?: Arbitration
}

export function readReferences(folder: string): Map<string, ReferenceTheme> {
  const json = JSON.parse(readFileSync(join(folder, REFERENCES), 'utf8')) as {
    themes: Record<string, ReferenceTheme>
  }
  return new Map(Object.entries(json.themes))
}

/** Le resolver sans le modifier `club` : le Socle et les Gammes seuls, que la règle lit. */
export function resolverWithoutClub(text: string): string {
  const resolver = JSON.parse(text) as {
    modifiers: Record<string, unknown>
    resolutionOrder: { $ref: string }[]
  }
  delete resolver.modifiers.club
  resolver.resolutionOrder = resolver.resolutionOrder.filter((r) => r.$ref !== '#/modifiers/club')
  return JSON.stringify(resolver)
}

/** Les contextes du modifier `club` et les Thèmes de référence se répondent un pour un. */
export function checkContexts(resolver: string, references: Map<string, ReferenceTheme>): string[] {
  const contexts = Object.keys(
    (JSON.parse(resolver) as { modifiers: { club?: { contexts: Record<string, unknown> } } })
      .modifiers.club?.contexts ?? {},
  )
  return [
    ...[...references.keys()]
      .filter((id) => !contexts.includes(id))
      .map((id) => `${id} : Thème de référence absent du modifier club (${RESOLVER})`),
    ...contexts
      .filter((id) => !references.has(id))
      .map((id) => `${id} : contexte du modifier club sans Thème de référence (${REFERENCES})`),
  ]
}

// --- Les rôles d'un Thème résolu en jetons ---------------------------------------------------------

/**
 * Les rôles du Thème que la Publication n'a pas : elle reste en « Programme » (ADR 0016), sans
 * Boutons teintés ni graphiques. Le trait oblique, Signature constante, sort dans les deux Gammes.
 */
const TOOLS_ONLY: Range[] = ['outils']

/**
 * Les fonds fixes où le texte coloré tient l'AA, dans chaque Gamme qui les a : les deux fonds clairs
 * et les cinq lavis (ADR 0015).
 */
const COLORED_TEXT_BACKGROUNDS: { on: string; ranges?: Range[] }[] = [
  { on: 'background' },
  { on: 'surface' },
  { on: 'success-tint' },
  { on: 'warning-tint' },
  { on: 'error-tint' },
  { on: 'upcoming-tint', ranges: TOOLS_ONLY },
  { on: 'online-tint', ranges: TOOLS_ONLY },
]

interface RoleName {
  nom: string
  /** Le rôle du Thème résolu dont il prend la valeur. */
  champ: 'chrome' | 'onChrome' | 'accent' | 'onAccent' | 'coloredText' | NewRole
  description: string
  usage: string
  avoid: string
  contrast: Pair[]
  /** Les seules Gammes où il sort. Absent : toutes. */
  ranges?: Range[]
}

const ROLES: RoleName[] = [
  {
    nom: 'chrome',
    champ: 'chrome',
    description: 'Le chrome : la couleur la plus foncée du Thème, en aplat exact (Signature 3).',
    usage:
      'Barre latérale, en-tête, navigation basse, bouton principal, Boîte de chiffres mise en avant.',
    avoid: 'Un texte sur fond clair : employer colored-text.',
    // La 1ʳᵉ série d'un graphique, en barre, en anneau ou en courbe.
    contrast: [{ on: 'surface', min: 3, ranges: TOOLS_ONLY }],
  },
  {
    nom: 'on-chrome',
    champ: 'onChrome',
    description: 'L’encre posée sur le chrome, calculée par la règle de dérivation.',
    usage: 'Texte et icônes sur le chrome.',
    avoid: 'Un texte sur fond clair.',
    // Sur le chrome nu, puis sous le voile du survol de la Barre latérale.
    contrast: [
      { on: 'chrome', min: 4.5 },
      { on: ['chrome', 'chrome-veil'], min: 4.5, ranges: TOOLS_ONLY },
    ],
  },
  {
    nom: 'accent',
    champ: 'accent',
    description: 'L’accent : l’autre couleur du Thème, en aplat exact, rare.',
    usage:
      'Filet de l’entrée active du menu, bandes, onglet actif de la navigation basse des apps (ADR 0015).',
    avoid:
      'Une erreur (ADR 0002) ; un texte sur fond clair ; un bouton ; le trait oblique : employer theme-mark.',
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
    contrast: [
      ...COLORED_TEXT_BACKGROUNDS,
      { on: 'theme-tint', ranges: TOOLS_ONLY },
      { on: 'theme-tint-strong', ranges: TOOLS_ONLY },
    ].map(({ on, ...ranges }) => ({ on, min: 4.5, ...ranges })),
  },
  {
    nom: 'theme-tint',
    champ: 'themeTint',
    description: 'La Teinte du Thème : la couleur du Club, en version pâle (ADR 0015).',
    usage:
      'Bouton secondaire, élément actif ou coché, pastille du sujet « Club », Portrait, fond des barres et des anneaux.',
    avoid: 'Un état, un classement ou un autre sujet ; un fond de page ou de Carte.',
    contrast: [],
    ranges: TOOLS_ONLY,
  },
  {
    nom: 'theme-tint-strong',
    champ: 'themeTintStrong',
    description: 'La Teinte du Thème appuyée.',
    usage:
      'Survol et appui de ce qui est à la Teinte du Thème ; disque de l’étape courante (Étapes).',
    avoid: 'Un autre fond au repos : employer theme-tint.',
    contrast: [],
    ranges: TOOLS_ONLY,
  },
  {
    nom: 'theme-mark',
    champ: 'themeMark',
    description: 'Le trait oblique, sur fond clair : l’accent, ou le chrome s’il est quasi blanc.',
    usage: 'Le trait oblique devant un titre (Signature constante).',
    avoid: 'Un texte ; sur le chrome : employer accent.',
    contrast: [],
  },
  {
    nom: 'theme-series-2',
    champ: 'themeSeries2',
    description: 'La 2ᵉ série d’un graphique ; la 1ʳᵉ est le chrome.',
    usage: 'Barre, anneau ou courbe, sur surface, nom et valeur écrits à côté.',
    avoid: 'Un texte ; un sujet qui a sa couleur.',
    contrast: [{ on: 'surface', min: 3 }],
    ranges: TOOLS_ONLY,
  },
  {
    nom: 'theme-series-3',
    champ: 'themeSeries3',
    description: 'La 3ᵉ série d’un graphique, hors courbe : elle ne tient pas 3:1 sur une Carte.',
    usage: 'Barre ou anneau seulement, nom et valeur écrits à côté.',
    avoid: 'Une courbe ; un texte ; une 4ᵉ série, qui passe à « Autres » en gris.',
    contrast: [],
    ranges: TOOLS_ONLY,
  },
]

const hexOf = (j: Token | undefined) => (j?.type === 'color' ? (j.valeur.hex as Hex) : undefined)

/** Les valeurs du Socle que la règle lit, prises dans la source (le modifier `club` retiré). */
export function ruleFoundation(source: Source): { socle?: Socle; fautes: string[] } {
  const faults: string[] = []
  const readValue = (range: (typeof RANGES)[number], name: string) => {
    const hex = hexOf(source.appliquer({ gamme: range, club: '' }).get(name))
    if (!hex) faults.push(`${name} : couleur du Socle absente, la règle de dérivation la lit`)
    return hex ?? '#'
  }
  const foundation: Socle = {
    inkLight: readValue('outils', 'color.ink.light'),
    inkDark: readValue('outils', 'color.ink.dark'),
    fallbackChrome: readValue('outils', 'color.fallback-chrome'),
    error: readValue('outils', 'color.error-solid'),
    background: readValue('outils', 'background'),
    surface: readValue('outils', 'surface'),
    coloredTextBackgrounds: [
      ...new Set(
        RANGES.flatMap((g) =>
          COLORED_TEXT_BACKGROUNDS.filter(({ ranges }) => ranges?.includes(g) ?? true).map((b) =>
            readValue(g, b.on),
          ),
        ),
      ),
    ],
  }
  return faults.length > 0 ? { fautes: faults } : { socle: foundation, fautes: faults }
}

/** Le Thème résolu de chaque Thème de référence ; un alias `{color.…}` se lit dans le Socle. */
export function deriveReferences(
  references: Map<string, ReferenceTheme>,
  foundation: Socle,
  source: Source,
): { themes: Map<string, ResolvedTheme>; fautes: string[] } {
  const tokens = source.appliquer({ gamme: 'outils', club: '' })
  const input = (value: string) => {
    const alias = /^\{(.+)\}$/.exec(value)?.[1]
    return alias ? (hexOf(tokens.get(alias)) ?? value) : value
  }
  const themes = new Map<string, ResolvedTheme>()
  const faults: string[] = []
  for (const [id, ref] of references)
    try {
      themes.set(id, deriveThemeWith(foundation, input(ref.color1), input(ref.color2)))
    } catch (e) {
      faults.push(`${id} : ${(e as Error).message} (${REFERENCES})`)
    }
  return { themes, fautes: faults }
}

/** Du JSON indenté comme Biome l'écrit : un tableau de valeurs simples tient sur une ligne. */
export function json(value: unknown): string {
  return `${JSON.stringify(value, null, 2).replace(/\[\n\s+([^[\]{}]*?)\n\s*\]/g, (_, items: string) => `[${items.split(/,\n\s*/).join(', ')}]`)}\n`
}

const dtcgColor = (hex: string) => ({
  colorSpace: 'srgb',
  components: [1, 3, 5].map(
    (i) => Math.round((Number.parseInt(hex.slice(i, i + 2), 16) / 255) * 10000) / 10000,
  ),
  alpha: 1,
  hex,
})

/** Le contexte `club` d'un Thème de référence : ses rôles de marque en hex `srgb`. */
export function clubTokens(ref: ReferenceTheme, theme: ResolvedTheme): string {
  const flags = [
    theme.chromeIsFallback ? 'chrome de repli' : '',
    theme.accentNearWhite ? 'accent quasi blanc' : '',
  ].filter(Boolean)
  const warningList = theme.warnings.map((w) => w.code)
  const description = [
    `${HEADER} Thème de référence « ${ref.name} », fictif. ${ref.case}`,
    ` Couleurs saisies ${theme.color1} et ${theme.color2}, règle de dérivation v${theme.version}`,
    flags.length > 0 ? `, ${flags.join(', ')}` : '',
    warningList.length > 0 ? ` ; avertissements : ${warningList.join(', ')}.` : '.',
  ].join('')
  const tokens: Record<string, unknown> = { $description: description }
  for (const role of ROLES)
    tokens[role.nom] = {
      $type: 'color',
      $value: dtcgColor(theme[role.champ]),
      $description: role.description,
      $extensions: {
        'fr.webisport.design': {
          usage: role.usage,
          avoid: role.avoid,
          contrast: role.contrast,
          ...(role.ranges ? { ranges: role.ranges } : {}),
        },
      },
    }
  return json(tokens)
}

/** `socle.g.ts` : les valeurs du Socle que la règle lit hors de la chaîne. */
export function foundationTs(foundation: Socle): string {
  // Une valeur par ligne, comme Biome plie un tableau trop long pour tenir sur une.
  const backgrounds = foundation.coloredTextBackgrounds.map((f) => `    '${f}',\n`).join('')
  return `// ${HEADER}
import type { Socle } from './derive-theme.ts'

/** Les valeurs du Socle que la règle de dérivation lit (ADR 0004). */
export const SOCLE: Socle = {
  inkLight: '${foundation.inkLight}',
  inkDark: '${foundation.inkDark}',
  fallbackChrome: '${foundation.fallbackChrome}',
  error: '${foundation.error}',
  background: '${foundation.background}',
  surface: '${foundation.surface}',
  coloredTextBackgrounds: [
${backgrounds}  ],
}
`
}

/** `vecteurs.json` : le format est décrit dans `packages/design/README.md`. */
export function vectors(
  references: Map<string, ReferenceTheme>,
  themes: Map<string, ResolvedTheme>,
  foundation: Socle,
): string {
  return json({
    $comment: HEADER,
    $description:
      'Les vecteurs de la règle de dérivation (spec #15) : pour chaque Thème de référence, les deux couleurs saisies et le Thème résolu attendu. Le contrôle serveur du plugin vérifie qu’un Thème résolu porte une version connue (knownVersions), des hex #rrggbb, et que chaque paire de pairs atteint son min par la formule WCAG 2 ; un fond en #rrggbb est un fond du Socle, sinon c’est un rôle du Thème résolu. Un Thème enregistré avant la version 4 s’affiche avec fallbacks : le repli de chaque rôle qui lui manque, un neutre #rrggbb ou un rôle du même Thème. fallbackChrome est le neutre foncé que prend le chrome de repli.',
    ruleVersion: RULE_VERSION,
    knownVersions: KNOWN_RULE_VERSIONS,
    pairs: declaredPairs(foundation),
    fallbacks: roleFallbacks(foundation),
    fallbackChrome: foundation.fallbackChrome,
    themes: [...themes].map(([id, theme]) => ({
      id,
      name: references.get(id)?.name,
      input: { color1: theme.color1, color2: theme.color2 },
      theme,
    })),
  })
}
