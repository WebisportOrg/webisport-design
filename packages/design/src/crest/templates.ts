// `@webisport/design/crest-templates` : les gabarits de l'Écusson (récit 48). L'équipe prépare une
// nouvelle version d'Application de Club depuis l'Écusson du Club et son Thème résolu, sans rien
// inventer : l'icône d'app, l'écran de démarrage, le visuel de la fiche Google Play, les captures des
// fiches App Store et Google Play et la pastille claire sortent ici, en SVG, à rendre en PNG par
// l'outil de son choix. Un contenu des stores est consacré au Club : il porte son Thème, sans
// Emblème ni Néo, et se termine par « Propulsé par Webisport », loin de l'Écusson (ADR 0001, 0010). L'Écusson n'est jamais
// recoloré, recadré ni déformé (Fiche Écusson) : il est posé tel quel, proportions gardées, sur une
// pastille claire. Les valeurs de la pastille viennent du Socle (`socle.g.ts`), tranchées par Victor (#21).
// Sans module de Node : il tourne dans le navigateur comme dans Node.
import { CREST_SOCLE } from './socle.g.ts'

/** L'Écusson d'un Club : une image (chemin, URL ou `data:`) et ses dimensions propres. */
export interface Crest {
  href: string
  width: number
  height: number
}

/** Ce que les gabarits lisent du Thème résolu. */
export interface CrestTheme {
  chrome: string
  accent: string
}

export interface CrestTemplateInput {
  crest: Crest
  theme: CrestTheme
}

/** La zone sûre d'une icône adaptative Android : un cercle de 66 dp sur 108, au centre. */
export const ADAPTIVE_SAFE_ZONE = 66 / 108
/** La part du diamètre de la pastille que la diagonale de l'Écusson occupe au plus. */
const CREST_IN_BADGE = 0.9

const escape = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const n = (v: number) => Number(v.toFixed(2)).toString()

/** La mention de Webisport sur un Support d'un Club, à ses places fixes (ADR 0001). */
export const POWERED_BY = 'Propulsé par Webisport'

/** Une capitale chasse en moyenne moins de 0,62 cadratin, en Fjalla One comme en police de repli. */
const CAP_ADVANCE = 0.62

const open = (width: number, height: number) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`

/** L'Écusson posé tel quel, proportions gardées, au plus grand dans une boîte centrée sur (cx, cy). */
function placeCrest(crest: Crest, cx: number, cy: number, maxWidth: number, maxHeight: number) {
  const scale = Math.min(maxWidth / crest.width, maxHeight / crest.height)
  const [w, h] = [crest.width * scale, crest.height * scale]
  return `<image href="${escape(crest.href)}" x="${n(cx - w / 2)}" y="${n(cy - h / 2)}" width="${n(w)}" height="${n(h)}" preserveAspectRatio="xMidYMid meet"/>`
}

/**
 * Une pastille ronde au centre (cx, cy), de diamètre `diameter`, l'Écusson dedans : la diagonale de
 * sa boîte tient dans le cercle, avec une marge.
 */
function roundBadge(crest: Crest, cx: number, cy: number, diameter: number): string {
  const ratio = crest.height / crest.width
  const width = (diameter * CREST_IN_BADGE) / Math.hypot(1, ratio)
  return `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(diameter / 2)}" fill="${CREST_SOCLE.paper}" stroke="${CREST_SOCLE.ring}" stroke-width="${n(diameter / 256)}"/>
${placeCrest(crest, cx, cy, width, width * ratio)}`
}

/**
 * L'icône d'app : un carré de 1024 px au chrome du Club, plein (l'App Store refuse la transparence),
 * l'Écusson sur sa pastille claire dans la zone sûre des icônes adaptatives d'Android.
 */
export function appIcon({ crest, theme }: CrestTemplateInput): string {
  const size = 1024
  const diameter = size * ADAPTIVE_SAFE_ZONE
  return `${open(size, size)}
<rect width="${size}" height="${size}" fill="${theme.chrome}"/>
${roundBadge(crest, size / 2, size / 2, diameter)}
</svg>
`
}

/**
 * L'écran de démarrage : le chrome en plein écran et l'Écusson sur sa pastille au centre, au tiers
 * de la largeur (le cercle de 192 dp sur 288 de l'écran de démarrage d'Android 12 y tient).
 */
export function splashScreen({
  crest,
  theme,
  width,
  height,
}: CrestTemplateInput & { width: number; height: number }): string {
  return `${open(width, height)}
<rect width="${width}" height="${height}" fill="${theme.chrome}"/>
${roundBadge(crest, width / 2, height / 2, width / 3)}
</svg>
`
}

/**
 * Le visuel de la fiche Google Play (1024 × 500) : le chrome, l'Écusson sur sa pastille à gauche, le
 * nom du Club en Fjalla One, en capitales par le style, à l'encre posée sur le chrome, souligné
 * du trait oblique à l'accent (Signature 4) ; « Propulsé par Webisport » en bas à droite.
 */
export function storeFeatureGraphic({
  crest,
  theme,
  clubName,
  ink = CREST_SOCLE.inkLight,
}: CrestTemplateInput & { clubName: string; ink?: string }): string {
  const [width, height] = [1024, 500]
  const diameter = 300
  const x = 72 + diameter + 48
  // Le nom tient avant la marge de droite.
  const fontSize = Math.min(72, Math.floor((width - 48 - x) / (CAP_ADVANCE * clubName.length)))
  return `${open(width, height)}
<rect width="${width}" height="${height}" fill="${theme.chrome}"/>
${roundBadge(crest, 72 + diameter / 2, height / 2, diameter)}
<path d="M${x + 4} ${height / 2 + 40}h96l-4 12h-96z" fill="${theme.accent}"/>
<text x="${x}" y="${height / 2 + 16}" font-family="${CREST_SOCLE.displayFont}" font-size="${fontSize}" fill="${ink}" style="text-transform:uppercase">${escape(clubName)}</text>
<text x="${width - 48}" y="${height - 32}" text-anchor="end" font-family="${CREST_SOCLE.textFont}" font-size="20" fill="${ink}">${POWERED_BY}</text>
</svg>
`
}

/** Les dimensions des captures de chaque store : iPhone 6,9 pouces pour l'App Store, 9:16 pour Google Play. */
export const STORE_SCREENSHOT_SIZES = {
  'app-store': { width: 1320, height: 2868 },
  'google-play': { width: 1080, height: 1920 },
} as const

export type Store = keyof typeof STORE_SCREENSHOT_SIZES

/** Coupe une légende en lignes d'au plus `max` caractères, sans couper un mot. */
function wrap(text: string, max: number): string[] {
  const lines: string[] = []
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const last = lines.at(-1)
    if (last !== undefined && `${last} ${word}`.length <= max)
      lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
  }
  return lines
}

/**
 * Une capture de la fiche App Store ou Google Play : le chrome du Club, une légende en Fjalla One à
 * l'encre posée sur le chrome, soulignée du trait oblique à l'accent, la capture de l'app posée
 * telle quelle dessous, et « Propulsé par Webisport » en pied. Une capture de la démo porte
 * « Données de démonstration » (règle `feature-without-proof`). La légende ne promet rien que
 * l'app ne fasse (catalogue « fonctions et preuves ») : elle vient de l'équipe, jamais d'ici.
 */
export function storeScreenshot({
  theme,
  screenshot,
  caption,
  store,
  demo = false,
  ink = CREST_SOCLE.inkLight,
}: {
  theme: CrestTheme
  screenshot: Crest
  caption: string
  store: Store
  demo?: boolean
  ink?: string
}): string {
  const { width, height } = STORE_SCREENSHOT_SIZES[store]
  const unit = width / 1080
  const margin = 64 * unit
  const fontSize = Math.round(84 * unit)
  const lines = wrap(caption, Math.floor((width - 2 * margin) / (CAP_ADVANCE * fontSize)))
  const lineHeight = Math.round(fontSize * 1.15)
  const top = 160 * unit
  const rule = top + (lines.length - 1) * lineHeight + 40 * unit
  const small = Math.round(28 * unit)
  const footer = height - 56 * unit
  const shotTop = rule + 72 * unit
  const shotBottom = footer - small - (demo ? small * 1.5 : 0) - 56 * unit
  const scale = Math.min(
    (width - 2 * margin) / screenshot.width,
    (shotBottom - shotTop) / screenshot.height,
  )
  const [w, h] = [screenshot.width * scale, screenshot.height * scale]
  const tspans = lines
    .map(
      (line, i) =>
        `<tspan x="${n(width / 2)}" dy="${i === 0 ? 0 : lineHeight}">${escape(line)}</tspan>`,
    )
    .join('')
  const note = (y: number, text: string) =>
    `<text x="${n(width / 2)}" y="${n(y)}" text-anchor="middle" font-family="${CREST_SOCLE.textFont}" font-size="${small}" fill="${ink}">${text}</text>`
  return `${open(width, height)}
<rect width="${width}" height="${height}" fill="${theme.chrome}"/>
<text x="${n(width / 2)}" y="${n(top)}" text-anchor="middle" font-family="${CREST_SOCLE.displayFont}" font-size="${fontSize}" fill="${ink}" style="text-transform:uppercase">${tspans}</text>
<path d="M${n(width / 2 - 48 * unit + 4 * unit)} ${n(rule)}h${n(96 * unit)}l${n(-4 * unit)} ${n(12 * unit)}h${n(-96 * unit)}z" fill="${theme.accent}"/>
<image href="${escape(screenshot.href)}" x="${n((width - w) / 2)}" y="${n(shotTop)}" width="${n(w)}" height="${n(h)}" preserveAspectRatio="xMidYMid meet"/>
${demo ? `${note(footer - small * 1.5, 'Données de démonstration')}\n` : ''}${note(footer, POWERED_BY)}
</svg>
`
}

/**
 * La pastille claire d'un Écusson posé sur un fond qui ne le porte pas : fond clair, rayon plein,
 * anneau de 1 px ; marge de 4 px jusqu’à 40 px d’Écusson, de 8 au-delà (Fiche Écusson, tranché par Victor, #21).
 */
export function lightBadge({ crest, width }: { crest: Crest; width: number }): string {
  const margin = width <= 40 ? 4 : 8
  const height = (crest.height * width) / crest.width
  const [w, h] = [width + 2 * margin, height + 2 * margin]
  return `${open(w, h)}
<rect x="0.5" y="0.5" width="${n(w - 1)}" height="${n(h - 1)}" rx="${n(Math.min(w, h) / 2 - 0.5)}" fill="${CREST_SOCLE.paper}" stroke="${CREST_SOCLE.ring}" stroke-width="1"/>
<image href="${escape(crest.href)}" x="${margin}" y="${margin}" width="${n(width)}" height="${n(height)}" preserveAspectRatio="xMidYMid meet"/>
</svg>
`
}
