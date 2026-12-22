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
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const n = (v: number) => Number(v.toFixed(2)).toString()

/** La mention de Webisport sur un Support d'un Club, à ses places fixes (ADR 0001). */
export const POWERED_BY = 'Propulsé par Webisport'

/** Une capitale chasse en moyenne moins de 0,62 cadratin, en Fjalla One comme en police de repli. */
const CAP_ADVANCE = 0.62
/** La hauteur des capitales de Fjalla One, en cadratins. */
const CAP_HEIGHT = 0.834
/**
 * Les chasses de Fjalla One, en millièmes de cadratin : de quoi centrer une ligne et son trait. Une
 * lettre accentuée chasse comme sa lettre ; un signe absent d'ici compte pour la moyenne.
 */
const ADVANCES: Record<number, string> = {
  216: ' ',
  243: '.,:;·',
  266: 'I/',
  298: '’',
  325: "'!",
  374: 'L()',
  402: 'EFJ17',
  418: 'TZ',
  456: 'CSXVY',
  467: 'A',
  488: 'PK23-',
  505: 'BG?5689',
  520: 'OQRD0',
  539: 'HNU4',
  586: '&',
  616: 'Æ',
  655: 'Œ«»–',
  689: 'M',
  717: 'W',
}
const ADVANCE_OF = new Map(
  Object.entries(ADVANCES).flatMap(([advance, signs]) =>
    [...signs].map((sign) => [sign, Number(advance) / 1000] as const),
  ),
)

/**
 * Les capitales de la Signature 1, écrites dans le SVG : un moteur qui en fait un PNG n'applique pas
 * toujours `text-transform`, et l'image perdrait ses capitales et son centrage. L'appelant écrit en
 * casse normale, et `aria-label` garde cette casse : une exception nommée de `uppercase-in-source`
 * (Victor, #65).
 */
const capitals = (text: string) => text.toLocaleUpperCase('fr')

/** La largeur d'un texte en capitales Fjalla One, en cadratins. */
const capsWidth = (caps: string) =>
  [...caps.normalize('NFD').replace(/\p{M}/gu, '')].reduce(
    (sum, sign) => sum + (ADVANCE_OF.get(sign) ?? 0.48),
    0,
  )

const MARK_SLANT = CREST_SOCLE.mark.height * Math.tan((CREST_SOCLE.mark.angle * Math.PI) / 180)
/** La place du trait oblique et de son écart devant un texte, en cadratins de ce texte. */
const MARK_ADVANCE =
  (CREST_SOCLE.mark.width + MARK_SLANT + CREST_SOCLE.mark.gap) / CREST_SOCLE.mark.titleSize

/**
 * Le trait oblique debout (Signature constante), à l'accent sur le chrome : son pied à gauche en `x`,
 * à l'échelle du texte qu'il précède et centré sur la hauteur de ses capitales.
 */
function obliqueMark(x: number, baseline: number, fontSize: number, fill: string): string {
  const scale = fontSize / CREST_SOCLE.mark.titleSize
  const [w, h, slant] = [
    CREST_SOCLE.mark.width * scale,
    CREST_SOCLE.mark.height * scale,
    MARK_SLANT * scale,
  ]
  const foot = baseline - (CAP_HEIGHT * fontSize) / 2 + h / 2
  return `<path d="M${n(x)} ${n(foot)}h${n(w)}l${n(slant)} ${n(-h)}h${n(-w)}z" fill="${fill}"/>`
}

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
 * nom du Club en Fjalla One, en capitales, à l'encre posée sur le chrome, précédé
 * du trait oblique debout à l'accent (Signature 4) ; « Propulsé par Webisport » en bas à droite.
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
  const name = capitals(clubName)
  // Le trait et le nom tiennent avant la marge de droite.
  const fontSize = Math.min(
    72,
    Math.floor((width - 48 - x) / (MARK_ADVANCE + CAP_ADVANCE * name.length)),
  )
  const baseline = height / 2 + (CAP_HEIGHT * fontSize) / 2
  return `${open(width, height)}
<rect width="${width}" height="${height}" fill="${theme.chrome}"/>
${roundBadge(crest, 72 + diameter / 2, height / 2, diameter)}
${obliqueMark(x, baseline, fontSize, theme.accent)}
<text x="${n(x + MARK_ADVANCE * fontSize)}" y="${n(baseline)}" font-family="${CREST_SOCLE.displayFont}" font-size="${fontSize}" fill="${ink}" aria-label="${escape(clubName)}">${escape(name)}</text>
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

/**
 * Coupe une légende en lignes d'au plus `max` caractères, `first` pour la première, qui laisse sa
 * place au trait, sans couper un mot.
 */
function wrap(words: string[], first: number, max: number): string[] {
  const lines: string[] = []
  for (const word of words) {
    const last = lines.at(-1)
    if (last !== undefined && `${last} ${word}`.length <= (lines.length === 1 ? first : max))
      lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
  }
  return lines
}

/**
 * Une capture de la fiche App Store ou Google Play : le chrome du Club, une légende en Fjalla One, en
 * capitales, à l'encre posée sur le chrome, centrée, le trait oblique debout à l'accent devant sa première ligne,
 * la capture de l'app posée telle quelle dessous, et « Propulsé par Webisport » en pied. Une capture de la démo porte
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
  const words = capitals(caption).split(/\s+/).filter(Boolean)
  const longest = Math.max(...words.map((word) => word.length), 1)
  const room = width - 2 * margin
  // Un mot plus long que la ligne réduit toute la légende : il ne se coupe pas.
  const fontSize = Math.min(
    Math.round(84 * unit),
    Math.floor(room / (MARK_ADVANCE + CAP_ADVANCE * longest)),
  )
  const fits = (place: number) => Math.floor(place / (CAP_ADVANCE * fontSize))
  const lines = wrap(words, fits(room - MARK_ADVANCE * fontSize), fits(room))
  const lineHeight = Math.round(fontSize * 1.15)
  const top = 160 * unit
  // Le trait et la première ligne se centrent ensemble. Cette ligne part du trait (`start`) : dans
  // une police de repli, plus large, elle s'en écarte sans jamais passer dessous.
  const markX = (width - (MARK_ADVANCE + capsWidth(lines[0] ?? '')) * fontSize) / 2
  const firstX = markX + MARK_ADVANCE * fontSize
  const small = Math.round(28 * unit)
  const footer = height - 56 * unit
  const shotTop = top + (lines.length - 1) * lineHeight + 80 * unit
  const shotBottom = footer - small - (demo ? small * 1.5 : 0) - 56 * unit
  const scale = Math.min(
    (width - 2 * margin) / screenshot.width,
    (shotBottom - shotTop) / screenshot.height,
  )
  const [w, h] = [screenshot.width * scale, screenshot.height * scale]
  const tspans = lines
    .map((line, i) =>
      i === 0
        ? `<tspan x="${n(firstX)}" text-anchor="start">${escape(line)}</tspan>`
        : `<tspan x="${n(width / 2)}" dy="${lineHeight}">${escape(line)}</tspan>`,
    )
    .join('')
  const note = (y: number, text: string) =>
    `<text x="${n(width / 2)}" y="${n(y)}" text-anchor="middle" font-family="${CREST_SOCLE.textFont}" font-size="${small}" fill="${ink}">${text}</text>`
  return `${open(width, height)}
<rect width="${width}" height="${height}" fill="${theme.chrome}"/>
<text x="${n(width / 2)}" y="${n(top)}" text-anchor="middle" font-family="${CREST_SOCLE.displayFont}" font-size="${fontSize}" fill="${ink}" aria-label="${escape(caption)}">${tspans}</text>
${obliqueMark(markX, top, fontSize, theme.accent)}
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
