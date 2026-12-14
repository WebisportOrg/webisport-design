// `@webisport/design/crest-templates` : les gabarits de l'Écusson (récit 48). L'équipe prépare une
// nouvelle version d'Application de Club depuis l'Écusson du Club et son Thème résolu, sans rien
// inventer : l'icône d'app, l'écran de démarrage, le visuel de la fiche Google Play et la pastille
// claire sortent ici, en SVG, à rendre en PNG par l'outil de son choix. L'Écusson n'est jamais
// recoloré, recadré ni déformé (Fiche Écusson) : il est posé tel quel, proportions gardées, sur une
// pastille claire. Les valeurs de la pastille viennent du Socle (`socle.g.ts`), à arbitrer (#21).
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
 * du trait oblique à l'accent (Signature 4).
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
  // Une capitale chasse en moyenne moins de 0,62 cadratin, en Fjalla One comme dans une police de
  // repli du système : le nom tient avant la marge de droite.
  const fontSize = Math.min(72, Math.floor((width - 48 - x) / (0.62 * clubName.length)))
  return `${open(width, height)}
<rect width="${width}" height="${height}" fill="${theme.chrome}"/>
${roundBadge(crest, 72 + diameter / 2, height / 2, diameter)}
<path d="M${x + 4} ${height / 2 + 40}h96l-4 12h-96z" fill="${theme.accent}"/>
<text x="${x}" y="${height / 2 + 16}" font-family="${CREST_SOCLE.displayFont}" font-size="${fontSize}" fill="${ink}" style="text-transform:uppercase">${escape(clubName)}</text>
</svg>
`
}

/**
 * La pastille claire d'un Écusson posé sur un fond qui ne le porte pas : fond clair, rayon plein,
 * anneau de 1 px ; marge de 4 px jusqu'à 40 px d'Écusson, de 8 au-delà (Fiche Écusson, provisoire).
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
