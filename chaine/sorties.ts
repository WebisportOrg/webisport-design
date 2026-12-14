// Les feuilles du paquet (ADR 0006, 0007), une fonction par sortie : `outils.css` et
// `publication.css` (les variables `--ws-*` d'une Gamme sous l'identité Webisport, avec les
// `@font-face` des woff2) et `tailwind.css` (le pont `@theme inline` vers les variables des Outils).
// Toutes les couleurs sortent en hex `srgb` (récit 11). Copié de Katalyx (`chaine/sorties.ts`,
// v0.2.1) puis adapté : deux Gammes, pas de sombre, pas de `@source` (aucun Composant React).
import { couleurCss } from './controles.ts'
import { estRole, type Gamme, type Jeton, type Source } from './lire.ts'

export const ENTETE =
  'Généré par `pnpm design:tokens` depuis tokens/ (ADR 0006) : ne pas modifier à la main.'

interface Mesure {
  value: number
  unit: string
}

/** Une police livrée, telle que le manifeste du script `polices` la décrit. */
export interface PoliceLivree {
  fichier: string
  famille: string
  /** `400`, ou une plage `100 1000` pour une police variable. */
  graisse: string
  /** Le format : `woff2` pour le web, `truetype` pour Flutter. */
  format: 'woff2' | 'truetype'
}

// --- Valeurs ---------------------------------------------------------------------------------------

const familles = (f: string[]) => f.map((n) => (/\s/.test(n) ? `"${n}"` : n)).join(', ')
const mesure = (m: Mesure) => (m.value === 0 ? '0' : `${m.value}${m.unit}`)
const duree = (m: Mesure) => (m.value === 0 ? '0s' : `${m.value}${m.unit}`)

interface Ombre {
  color: { hex: string; alpha?: number }
  offsetX: Mesure
  offsetY: Mesure
  blur: Mesure
  spread: Mesure
  inset?: boolean
}

const ombreCss = (o: Ombre) =>
  `${o.inset ? 'inset ' : ''}${[o.offsetX, o.offsetY, o.blur, o.spread].map(mesure).join(' ')} ${couleurCss(o.color)}`

/** La valeur CSS d'un jeton, ou `undefined` s'il ne sort pas en variable. */
export function valeurCss(j: Jeton): string | undefined {
  const v = j.valeur
  switch (j.type) {
    case 'color':
      return couleurCss(v as { hex: string; alpha?: number })
    case 'dimension': {
      const m = v as Mesure
      // 16 px font 1 rem : la taille de texte de base du navigateur.
      return j.ext.unit === 'rem' && m.unit === 'px'
        ? mesure({ value: m.value / 16, unit: 'rem' })
        : mesure(m)
    }
    case 'duration':
      return duree(v as Mesure)
    case 'shadow': {
      const ombres = Array.isArray(v) ? v : [v]
      return ombres.length === 0 ? 'none' : ombres.map(ombreCss).join(', ')
    }
    case 'fontWeight':
    case 'number':
      return String(v)
    case 'cubicBezier':
      return `cubic-bezier(${(v as number[]).join(', ')})`
    case 'fontFamily':
      return familles(v as string[])
    default:
      return undefined
  }
}

/** Les déclarations `--ws-*` des rôles. */
function declarations(jetons: Map<string, Jeton>): string[] {
  return [...jetons.values()].flatMap((j) => {
    if (!estRole(j.nom)) return []
    const valeur = valeurCss(j)
    return valeur === undefined ? [] : [`--ws-${j.nom}: ${valeur};`]
  })
}

const regle = (selecteur: string, lignes: string[], retrait = '') =>
  lignes.length === 0
    ? ''
    : `${retrait}${selecteur} {\n${lignes.map((l) => `${retrait}  ${l}`).join('\n')}\n${retrait}}`

const assembler = (blocs: string[]) => `${blocs.filter(Boolean).join('\n\n')}\n`

function fontFaces(polices: PoliceLivree[]): string[] {
  return polices
    .filter((p) => p.format === 'woff2')
    .map((p) =>
      regle('@font-face', [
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
export function gammeCss(source: Source, gamme: Gamme, polices: PoliceLivree[]): string {
  const jetons = source.appliquer({ gamme, club: 'webisport' })
  // Le mouvement réduit (ADR 0009) : les durées marquées `reducedMotion` tombent à 0.
  const reduites = [...jetons.values()]
    .filter((j) => estRole(j.nom) && j.type === 'duration' && j.ext.reducedMotion)
    .map((j) => `--ws-${j.nom}: 0s;`)
  return assembler([
    `/* ${ENTETE} Gamme ${gamme === 'outils' ? 'Outils' : 'Publication'}, identité Webisport. */`,
    ...fontFaces(polices),
    regle(':root', ['color-scheme: light;', ...declarations(jetons)]),
    reduites.length === 0
      ? ''
      : `@media (prefers-reduced-motion: reduce) {\n${regle(':root', reduites, '  ')}\n}`,
  ])
}

// --- tailwind.css ----------------------------------------------------------------------------------

/**
 * Les namespaces de Tailwind vidés : une classe de la palette par défaut (`bg-blue-500`) ne produit
 * plus rien. L'espacement est l'échelle du Socle, par sa valeur en px (`p-16` = 16 px).
 */
const NAMESPACES_VIDES = [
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
function nomTailwind(j: Jeton): string | undefined {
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
  const jetons = source.appliquer({ gamme: 'outils', club: 'webisport' })
  const alias = [...jetons.values()]
    .filter((j) => estRole(j.nom))
    .flatMap((j) => {
      const nom = nomTailwind(j)
      return nom ? [`${nom}: var(--ws-${j.nom});`] : []
    })
  return assembler([
    `/* ${ENTETE} La seule feuille qu'un Support web des Outils importe : elle porte Tailwind et outils.css. */`,
    '@import "tailwindcss";',
    '@import "./outils.css";',
    regle('@theme inline', [
      '--spacing: initial;',
      ...NAMESPACES_VIDES.map((n) => `--${n}-*: initial;`),
      '--spacing-0: 0px;',
      ...alias,
    ]),
  ])
}
