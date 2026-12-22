// Les traces de l'identité (ticket #19, récits 43 à 47) : les SVG écrits à la main de
// `assets/identite/` (logo, Emblème, Néo et sa variante aux membres bleu nuit) et de
// `assets/icones/` (glyphes métier) sortent par le paquet `@webisport/design`. L'usine ne redessine
// rien : elle copie, préfixe les identifiants internes pour que deux traces d'une même page ne
// partagent pas une définition, contrôle les couleurs, et décline le logo (fond clair, mono,
// logotype seul, PNG des E-mails). Le PNG est rendu par resvg et encodé ici, pour une sortie stable.
// Repris de Katalyx (`chaine/logos.ts`, v0.2.1), avec les déclinaisons propres à Webisport.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { deflateSync } from 'node:zlib'
import { Resvg } from '@resvg/resvg-js'
import type { Source } from './lire.ts'
import { HEADER } from './sorties.ts'

export const IDENTITY_SOURCES = 'assets/identite'
export const ICON_SOURCES = 'assets/icones'
/** Où le paquet reçoit les traces, relativement à `packages/design/`. */
export const IDENTITY = 'identite'
export const ICONS = 'icones'
/** Les valeurs du Socle des gabarits de l'Écusson, relativement à `packages/design/`. */
export const TEMPLATES_FOUNDATION = 'src/crest/socle.g.ts'

/**
 * Les seules couleurs d'un tracé de l'identité : celles de l'identité Webisport et les deux encres
 * du Socle. Un tracé n'en invente aucune (amendement de l'ADR 0010).
 */
export const DRAWING_COLORS = [
  'color.webisport.blue',
  'color.webisport.red',
  'color.webisport.night',
  'color.webisport.light',
  'color.ink.light',
  'color.ink.dark',
] as const
/** L'encre unique du logo mono. */
const MONO_INK = 'color.ink.dark'
/** La couleur du logotype seul, posé sur fond clair. */
const LOGOTYPE_COLOR = 'color.webisport.blue'
/** Le papier des E-mails, fond opaque du PNG : il reste lisible quand un client inverse les couleurs. */
const EMAIL_PAPER = 'color.ink.light'
/** La largeur du PNG des E-mails : affiché à 160 px, en @2x. */
export const EMAIL_WIDTH = 320
/** Le nom en capitales du logotype seul, et l'approche ajoutée entre ses lettres (unités du dessin). */
const LOGOTYPE = 'WEBISPORT'
const LOGOTYPE_TRACKING = 60

export type Content = string | Uint8Array

const withoutComments = (svg: string) => svg.replace(/<!--[\s\S]*?-->/g, '')

function hexOf(source: Source, name: string): string {
  const token = source.appliquer({ gamme: 'outils', club: 'webisport' }).get(name)
  const hex = token?.type === 'color' ? token.valeur.hex : undefined
  if (!hex) throw new Error(`${name} : couleur absente de la source`)
  return hex.toLowerCase()
}

/** Préfixe les `id` d'un SVG et leurs renvois (`url(#…)`, `href="#…"`). */
export function prefixIds(svg: string, prefix: string): string {
  const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1] as string)
  return ids.reduce(
    (text, id) =>
      text
        .replaceAll(`id="${id}"`, `id="${prefix}-${id}"`)
        .replaceAll(`url(#${id})`, `url(#${prefix}-${id})`)
        .replaceAll(`href="#${id}"`, `href="#${prefix}-${id}"`),
    svg,
  )
}

/** Les fautes de couleur d'un tracé : toute couleur hors de `allowed` (hex en minuscules). */
export function checkColors(name: string, svg: string, allowed: string[]): string[] {
  const text = withoutComments(svg)
  const faults = [...text.matchAll(/#[0-9a-fA-F]{3,8}\b/g)]
    .map((m) => m[0])
    .filter((hex) => !allowed.includes(hex))
    .map((hex) => `${name} : la couleur ${hex} n'est pas une couleur de l'identité`)
  for (const m of text.matchAll(/\b(?:fill|stroke|stop-color|color)="([^"#][^"]*)"/g))
    if (!['none', 'currentColor'].includes(m[1] as string))
      faults.push(`${name} : la couleur « ${m[1]} » n'est pas un hex de l'identité`)
  return [...new Set(faults)]
}

/** Le logo sur fond clair : la source sans son liseré blanc, recadrée sur le disque. */
function lightLogo(logo: string): string {
  const edge = /<circle id="lisere" cx="([\d.]+)" cy="([\d.]+)" r="[\d.]+"[^>]*\/>\n?/.exec(logo)
  const disc = /<circle cx="[\d.]+" cy="[\d.]+" r="([\d.]+)"/.exec(logo.slice(edge?.index ?? 0))
  if (!edge || !disc) throw new Error('logo.svg : liseré ou disque introuvable')
  const [cx, cy, r] = [edge[1], edge[2], disc[1]].map(Number) as [number, number, number]
  return logo
    .replace(edge[0], '')
    .replace(/viewBox="[^"]*"/, `viewBox="${cx - r} ${cy - r} ${2 * r} ${2 * r}"`)
}

/**
 * Le logo mono : une seule encre, les blancs évidés par un masque. Ce qui est bleu ou rouge prend
 * l'encre ; ce qui est blanc laisse voir le fond.
 */
function monoLogo(light: string, ink: string, white: string): string {
  const opening = /<svg[^>]*>/.exec(light)?.[0] ?? ''
  const viewBox = /viewBox="([^"]*)"/.exec(opening)?.[1] ?? '0 0 0 0'
  const [x, y, l, h] = viewBox.split(/\s+/)
  const defsEnd = light.indexOf('</defs>') + '</defs>'.length
  const defs = light.slice(light.indexOf('<defs>'), defsEnd)
  const drawing = light
    .slice(defsEnd, light.lastIndexOf('</svg>'))
    .replace(/#[0-9a-f]{6}\b/g, (hex) => (hex === white ? '#000000' : '#ffffff'))
  return `${opening}
<!-- Le logo mono, décliné par l'usine depuis logo.svg : une seule encre, les blancs évidés. -->
${defs}
<mask id="evidement" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${l}" height="${h}">${drawing}</mask>
<rect x="${x}" y="${y}" width="${l}" height="${h}" fill="${ink}" mask="url(#evidement)"/>
</svg>
`
}

/** Le logotype seul : « WEBISPORT » en ligne, avec les lettres mêmes du logo. */
function logotype(logo: string, color: string): string {
  const letters = new Map(
    [...logo.matchAll(/<path id="lettre-(\w)" data-avance="(\d+)" d="([^"]+)"\/>/g)].map((m) => [
      m[1] as string,
      { avance: Number(m[2]), d: m[3] as string },
    ]),
  )
  let x = 0
  const placed: string[] = []
  for (const c of LOGOTYPE) {
    const letter = letters.get(c)
    if (!letter) throw new Error(`logo.svg : la lettre ${c} manque au lettrage`)
    placed.push(`<path transform="translate(${x} 0)" d="${letter.d}"/>`)
    x += letter.avance + LOGOTYPE_TRACKING
  }
  const width = x - LOGOTYPE_TRACKING
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -720 ${width} 740">
<!-- Le logotype seul, décliné par l'usine depuis les lettres de logo.svg. -->
<g fill="${color}">
${placed.join('\n')}
</g>
</svg>
`
}

/**
 * `packages/design/src/crest/socle.g.ts` : les valeurs du Socle que les gabarits de l'Écusson
 * lisent (récit 48) : la pastille claire de la Fiche Écusson, l'encre claire, la police des titres
 * et celle du texte, et le trait oblique d'un titre de section de la Publication (Fiche Signatures).
 */
export function templatesFoundation(source: Source): string {
  const tokens = source.appliquer({ gamme: 'outils', club: 'webisport' })
  const familyOf = (name: string) => {
    const j = tokens.get(name)
    return j?.type === 'fontFamily' ? j.valeur : undefined
  }
  const publication = source.appliquer({ gamme: 'publication', club: 'webisport' })
  const numberOf = (name: string) => {
    const j = publication.get(name)
    if (j?.type === 'dimension') return j.valeur.value
    return j?.type === 'number' ? j.valeur : undefined
  }
  const family = familyOf('font.display')
  const text = familyOf('font.text')
  return `// ${HEADER}

/** Les valeurs du Socle que les gabarits de l'Écusson lisent (Fiche Écusson). */
export const CREST_SOCLE = {
  paper: '${hexOf(source, 'color.neutral.0')}',
  ring: '${hexOf(source, 'color.neutral.200')}',
  inkLight: '${hexOf(source, 'color.ink.light')}',
  displayFont: '${(family ?? []).join(', ')}',
  textFont: '${(text ?? []).join(', ')}',
  /** Le trait oblique devant un titre de \`titleSize\` px, en px, incliné de \`angle\` degrés. */
  mark: {
    width: ${numberOf('dimension.band-marker-section-width')},
    height: ${numberOf('dimension.band-marker-section-height')},
    angle: ${Math.abs(numberOf('number.band-marker-skew') ?? 0)},
    gap: ${numberOf('space-8')},
    titleSize: ${numberOf('font-size-title-3')},
  },
} as const
`
}

/** Un PNG RVB sans transparence (type de couleur 2), encodé ici pour que la sortie soit stable. */
function rgbPng(width: number, height: number, rvba: Uint8Array): Uint8Array {
  const lines = Buffer.alloc((width * 3 + 1) * height)
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      for (let c = 0; c < 3; c++)
        lines[y * (width * 3 + 1) + 1 + x * 3 + c] = rvba[(y * width + x) * 4 + c] as number
  const table = Array.from({ length: 256 }, (_, n) => {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    return c >>> 0
  })
  const crc = (b: Buffer) => {
    let c = 0xffffffff
    for (const o of b) c = (table[(c ^ o) & 0xff] as number) ^ (c >>> 8)
    return (c ^ 0xffffffff) >>> 0
  }
  const block = (type: string, dataUri: Buffer) => {
    const body = Buffer.concat([Buffer.from(type, 'ascii'), dataUri])
    const length = Buffer.alloc(4)
    length.writeUInt32BE(dataUri.length)
    const sum = Buffer.alloc(4)
    sum.writeUInt32BE(crc(body))
    return Buffer.concat([length, body, sum])
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr.set([8, 2, 0, 0, 0], 8)
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    block('IHDR', ihdr),
    block('IDAT', deflateSync(lines, { level: 9 })),
    block('IEND', Buffer.alloc(0)),
  ])
}

const svgsOf = (folder: string) =>
  existsSync(folder)
    ? readdirSync(folder)
        .filter((f) => f.endsWith('.svg'))
        .sort()
    : []

/**
 * Les traces livrés, par chemin relatif à `packages/design/`, et les fautes qui empêchent de les
 * écrire. Rien si les dossiers de sources n'existent pas (dépôt d'essai).
 */
export function identity(
  root: string,
  source: Source,
): { fautes: string[]; fichiers: Map<string, Content> } {
  const faults: string[] = []
  const files = new Map<string, Content>()
  const folder = join(root, IDENTITY_SOURCES)
  const colors = DRAWING_COLORS.map((n) => hexOf(source, n))
  const drawings = new Map(svgsOf(folder).map((f) => [f, readFileSync(join(folder, f), 'utf8')]))
  for (const [f, svg] of drawings) {
    faults.push(...checkColors(`${IDENTITY_SOURCES}/${f}`, svg, colors))
    const name = f.replace(/\.svg$/, '')
    files.set(
      `${IDENTITY}/${name === 'logo' ? 'logo-fond-sombre' : name}.svg`,
      prefixIds(svg, `ws-${name === 'logo' ? 'logo-fond-sombre' : name}`),
    )
  }
  const logo = drawings.get('logo.svg')
  if (logo && faults.length === 0) {
    const light = lightLogo(logo)
    const variants: [string, string][] = [
      ['logo', light],
      ['logo-mono', monoLogo(light, hexOf(source, MONO_INK), hexOf(source, 'color.ink.light'))],
      ['logotype', logotype(logo, hexOf(source, LOGOTYPE_COLOR))],
    ]
    for (const [name, svg] of variants)
      files.set(`${IDENTITY}/${name}.svg`, prefixIds(svg, `ws-${name}`))
    const render = new Resvg(light, {
      background: hexOf(source, EMAIL_PAPER),
      fitTo: { mode: 'width', value: EMAIL_WIDTH },
      font: { loadSystemFonts: false },
    }).render()
    files.set(`${IDENTITY}/logo-email.png`, rgbPng(render.width, render.height, render.pixels))
  }
  files.set(TEMPLATES_FOUNDATION, templatesFoundation(source))
  const icons = join(root, ICON_SOURCES)
  for (const f of svgsOf(icons)) {
    const svg = readFileSync(join(icons, f), 'utf8')
    faults.push(...checkColors(`${ICON_SOURCES}/${f}`, svg, []))
    files.set(`${ICONS}/${f}`, svg)
  }
  return { fautes: faults, fichiers: files }
}
