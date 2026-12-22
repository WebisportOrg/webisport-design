// Les feuilles du paquet (ADR 0006, 0007), une fonction par sortie : `outils.css` et
// `publication.css` (les variables `--ws-*` d'une Gamme sous l'identité Webisport, avec les
// `@font-face` des woff2) et `tailwind.css` (le pont `@theme inline` vers les variables des Outils).
// Toutes les couleurs sortent en hex `srgb` (récit 11). Copié de Katalyx (`chaine/sorties.ts`,
// v0.2.1) puis adapté : deux Gammes, pas de sombre, pas de `@source` (aucun Composant React).
import { cssColor } from './controles.ts'
import {
  isRole,
  type Measure,
  type Range,
  type ShadowLayer,
  type Source,
  type Token,
  unhandledType,
} from './lire.ts'

export const HEADER =
  'Généré par `pnpm design:tokens` depuis tokens/ (ADR 0006) : ne pas modifier à la main.'

/** Une police livrée, telle que le manifeste du script `polices` la décrit. */
export interface DeliveredFont {
  fichier: string
  famille: string
  /** `400`, ou une plage `100 1000` pour une police variable. */
  graisse: string
  /** Le format : `woff2` pour le web, `truetype` pour Flutter. */
  format: 'woff2' | 'truetype'
}

// --- Valeurs ---------------------------------------------------------------------------------------

const families = (f: string[]) => f.map((n) => (/\s/.test(n) ? `"${n}"` : n)).join(', ')
const measure = (m: Measure) => (m.value === 0 ? '0' : `${m.value}${m.unit}`)
const duration = (m: Measure) => (m.value === 0 ? '0s' : `${m.value}${m.unit}`)

const shadowCss = (o: ShadowLayer) =>
  `${o.inset ? 'inset ' : ''}${[o.offsetX, o.offsetY, o.blur, o.spread].map(measure).join(' ')} ${cssColor(o.color)}`

/** La valeur CSS d'un jeton. */
export function cssValue(j: Token): string {
  switch (j.type) {
    case 'color':
      return cssColor(j.valeur)
    case 'dimension': {
      const m = j.valeur
      // 16 px font 1 rem : la taille de texte de base du navigateur.
      return j.ext.unit === 'rem' && m.unit === 'px'
        ? measure({ value: m.value / 16, unit: 'rem' })
        : measure(m)
    }
    case 'duration':
      return duration(j.valeur)
    case 'shadow': {
      const shadows = Array.isArray(j.valeur) ? j.valeur : [j.valeur]
      return shadows.length === 0 ? 'none' : shadows.map(shadowCss).join(', ')
    }
    case 'number':
      return j.ext.unit === 'deg' ? `${j.valeur}deg` : String(j.valeur)
    case 'fontWeight':
      return String(j.valeur)
    case 'cubicBezier':
      return `cubic-bezier(${j.valeur.join(', ')})`
    case 'fontFamily':
      return families(j.valeur)
    default:
      return unhandledType(j)
  }
}

/** Les déclarations `--ws-*` des rôles. */
function declarations(tokens: Map<string, Token>): string[] {
  return [...tokens.values()].flatMap((j) =>
    isRole(j.nom) ? [`--ws-${j.nom}: ${cssValue(j)};`] : [],
  )
}

const rule = (selector: string, lines: string[], indent = '') =>
  lines.length === 0
    ? ''
    : `${indent}${selector} {\n${lines.map((l) => `${indent}  ${l}`).join('\n')}\n${indent}}`

const assemble = (blocks: string[]) => `${blocks.filter(Boolean).join('\n\n')}\n`

function fontFaces(fonts: DeliveredFont[]): string[] {
  return fonts
    .filter((p) => p.format === 'woff2')
    .map((p) =>
      rule('@font-face', [
        `font-family: "${p.famille}";`,
        `src: url("./polices/${p.fichier}") format("woff2");`,
        'font-style: normal;',
        `font-weight: ${p.graisse};`,
        'font-display: swap;',
      ]),
    )
}

// --- outils.css et publication.css ---------------------------------------------------------------

/**
 * Les variables d'une Gamme sous l'identité Webisport. Sur un Support d'un Club, le plugin injecte
 * les rôles de marque depuis le Thème résolu par-dessus (ADR 0006) ; les autres ne changent pas.
 */
export function rangeCss(source: Source, range: Range, fonts: DeliveredFont[]): string {
  const tokens = source.appliquer({ gamme: range, club: 'webisport' })
  // Le mouvement réduit (ADR 0009) : les durées marquées `reducedMotion` tombent à 0.
  const reducedOnes = [...tokens.values()]
    .filter((j) => isRole(j.nom) && j.type === 'duration' && j.ext.reducedMotion)
    .map((j) => `--ws-${j.nom}: 0s;`)
  return assemble([
    `/* ${HEADER} Gamme ${range === 'outils' ? 'Outils' : 'Publication'}, identité Webisport. */`,
    ...fontFaces(fonts),
    rule(':root', ['color-scheme: light;', ...declarations(tokens)]),
    reducedOnes.length === 0
      ? ''
      : `@media (prefers-reduced-motion: reduce) {\n${rule(':root', reducedOnes, '  ')}\n}`,
  ])
}

// --- tailwind.css ----------------------------------------------------------------------------------

/**
 * Les namespaces de Tailwind vidés : une classe de la palette par défaut (`bg-blue-500`) ne produit
 * plus rien. L'espacement est l'échelle du Socle, par sa valeur en px (`p-16` = 16 px).
 */
const EMPTIED_NAMESPACES = [
  'spacing',
  'color',
  'font',
  'font-weight',
  'text',
  'tracking',
  'leading',
  'radius',
  'shadow',
  'inset-shadow',
  'drop-shadow',
  'text-shadow',
  'blur',
  'ease',
  'animate',
]

/** Le nom Tailwind d'un rôle : `chrome` → `--color-chrome`, `font-size-body` → `--text-body`. */
function tailwindName(j: Token): string | undefined {
  if (j.type === 'color') return `--color-${j.nom}`
  if (j.type === 'fontFamily') return `--font-${j.nom.replace(/^font-/, '')}`
  if (j.type === 'fontWeight') return `--font-weight-${j.nom.replace(/^font-weight-/, '')}`
  if (j.type === 'dimension' && j.nom.startsWith('space-')) return `--spacing-${j.nom.slice(6)}`
  if (j.type === 'dimension' && j.nom.startsWith('font-size-')) return `--text-${j.nom.slice(10)}`
  if (j.type === 'dimension' && j.nom.startsWith('line-height-'))
    return `--leading-${j.nom.slice(12)}`
  if (j.type === 'dimension' && j.nom.startsWith('radius-')) return `--radius-${j.nom.slice(7)}`
  if (j.type === 'dimension' && j.nom.startsWith('target-')) return `--spacing-${j.nom}`
  if (j.type === 'shadow') return `--shadow-${j.nom.replace(/^shadow-/, '')}`
  if (j.type === 'cubicBezier') return `--ease-${j.nom.replace(/^easing-/, '')}`
  return undefined
}

/**
 * La feuille unique d'un Support web des Outils (Webigestion, ADR 0007) : elle importe Tailwind et
 * `outils.css`, puis pose le pont `@theme inline` vers les variables `--ws-*`.
 */
export function tailwindCss(source: Source): string {
  const tokens = source.appliquer({ gamme: 'outils', club: 'webisport' })
  const alias = [...tokens.values()]
    .filter((j) => isRole(j.nom))
    .flatMap((j) => {
      const name = tailwindName(j)
      return name ? [`${name}: var(--ws-${j.nom});`] : []
    })
  return assemble([
    `/* ${HEADER} La seule feuille qu'un Support web des Outils importe : elle porte Tailwind et outils.css. */`,
    '@import "tailwindcss";',
    '@import "./outils.css";',
    rule('@theme inline', [
      '--spacing: initial;',
      ...EMPTIED_NAMESPACES.map((n) => `--${n}-*: initial;`),
      '--spacing-0: 0px;',
      ...alias,
    ]),
  ])
}
