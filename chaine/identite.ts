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
import { ENTETE } from './sorties.ts'

export const SOURCES_IDENTITE = 'assets/identite'
export const SOURCES_ICONES = 'assets/icones'
/** Où le paquet reçoit les traces, relativement à `packages/design/`. */
export const IDENTITE = 'identite'
export const ICONES = 'icones'
/** Les valeurs du Socle des gabarits de l'Écusson, relativement à `packages/design/`. */
export const SOCLE_DES_GABARITS = 'src/crest/socle.g.ts'

/**
 * Les seules couleurs d'un tracé de l'identité : celles de l'identité Webisport et les deux encres
 * du Socle. Un tracé n'en invente aucune (amendement de l'ADR 0010).
 */
export const COULEURS_DES_TRACES = [
  'color.webisport.blue',
  'color.webisport.red',
  'color.webisport.night',
  'color.webisport.light',
  'color.ink.light',
  'color.ink.dark',
] as const
/** L'encre unique du logo mono. */
const ENCRE_MONO = 'color.ink.dark'
/** La couleur du logotype seul, posé sur fond clair. */
const COULEUR_LOGOTYPE = 'color.webisport.blue'
/** Le papier des E-mails, fond opaque du PNG : il reste lisible quand un client inverse les couleurs. */
const PAPIER_EMAIL = 'color.ink.light'
/** La largeur du PNG des E-mails : affiché à 160 px, en @2x. */
export const LARGEUR_EMAIL = 320
/** Le nom en capitales du logotype seul, et l'approche ajoutée entre ses lettres (unités du dessin). */
const LOGOTYPE = 'WEBISPORT'
const APPROCHE_LOGOTYPE = 60

export type Contenu = string | Uint8Array

const sansCommentaires = (svg: string) => svg.replace(/<!--[\s\S]*?-->/g, '')

function hexDe(source: Source, nom: string): string {
  const jeton = source.appliquer({ gamme: 'outils', club: 'webisport' }).get(nom)
  const hex = jeton?.type === 'color' ? jeton.valeur.hex : undefined
  if (!hex) throw new Error(`${nom} : couleur absente de la source`)
  return hex.toLowerCase()
}

/** Préfixe les `id` d'un SVG et leurs renvois (`url(#…)`, `href="#…"`). */
export function prefixerIdentifiants(svg: string, prefixe: string): string {
  const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1] as string)
  return ids.reduce(
    (texte, id) =>
      texte
        .replaceAll(`id="${id}"`, `id="${prefixe}-${id}"`)
        .replaceAll(`url(#${id})`, `url(#${prefixe}-${id})`)
        .replaceAll(`href="#${id}"`, `href="#${prefixe}-${id}"`),
    svg,
  )
}

/** Les fautes de couleur d'un tracé : toute couleur hors de `permises` (hex en minuscules). */
export function verifierCouleurs(nom: string, svg: string, permises: string[]): string[] {
  const texte = sansCommentaires(svg)
  const fautes = [...texte.matchAll(/#[0-9a-fA-F]{3,8}\b/g)]
    .map((m) => m[0])
    .filter((hex) => !permises.includes(hex))
    .map((hex) => `${nom} : la couleur ${hex} n'est pas une couleur de l'identité`)
  for (const m of texte.matchAll(/\b(?:fill|stroke|stop-color|color)="([^"#][^"]*)"/g))
    if (!['none', 'currentColor'].includes(m[1] as string))
      fautes.push(`${nom} : la couleur « ${m[1]} » n'est pas un hex de l'identité`)
  return [...new Set(fautes)]
}

/** Le logo sur fond clair : la source sans son liseré blanc, recadrée sur le disque. */
function logoClair(logo: string): string {
  const lisere = /<circle id="lisere" cx="([\d.]+)" cy="([\d.]+)" r="[\d.]+"[^>]*\/>\n?/.exec(logo)
  const disque = /<circle cx="[\d.]+" cy="[\d.]+" r="([\d.]+)"/.exec(logo.slice(lisere?.index ?? 0))
  if (!lisere || !disque) throw new Error('logo.svg : liseré ou disque introuvable')
  const [cx, cy, r] = [lisere[1], lisere[2], disque[1]].map(Number) as [number, number, number]
  return logo
    .replace(lisere[0], '')
    .replace(/viewBox="[^"]*"/, `viewBox="${cx - r} ${cy - r} ${2 * r} ${2 * r}"`)
}

/**
 * Le logo mono : une seule encre, les blancs évidés par un masque. Ce qui est bleu ou rouge prend
 * l'encre ; ce qui est blanc laisse voir le fond.
 */
function logoMono(clair: string, encre: string, blanc: string): string {
  const ouverture = /<svg[^>]*>/.exec(clair)?.[0] ?? ''
  const viewBox = /viewBox="([^"]*)"/.exec(ouverture)?.[1] ?? '0 0 0 0'
  const [x, y, l, h] = viewBox.split(/\s+/)
  const finDefs = clair.indexOf('</defs>') + '</defs>'.length
  const defs = clair.slice(clair.indexOf('<defs>'), finDefs)
  const dessin = clair
    .slice(finDefs, clair.lastIndexOf('</svg>'))
    .replace(/#[0-9a-f]{6}\b/g, (hex) => (hex === blanc ? '#000000' : '#ffffff'))
  return `${ouverture}
<!-- Le logo mono, décliné par l'usine depuis logo.svg : une seule encre, les blancs évidés. -->
${defs}
<mask id="evidement" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${l}" height="${h}">${dessin}</mask>
<rect x="${x}" y="${y}" width="${l}" height="${h}" fill="${encre}" mask="url(#evidement)"/>
</svg>
`
}

/** Le logotype seul : « WEBISPORT » en ligne, avec les lettres mêmes du logo. */
function logotype(logo: string, couleur: string): string {
  const lettres = new Map(
    [...logo.matchAll(/<path id="lettre-(\w)" data-avance="(\d+)" d="([^"]+)"\/>/g)].map((m) => [
      m[1] as string,
      { avance: Number(m[2]), d: m[3] as string },
    ]),
  )
  let x = 0
  const poses: string[] = []
  for (const c of LOGOTYPE) {
    const lettre = lettres.get(c)
    if (!lettre) throw new Error(`logo.svg : la lettre ${c} manque au lettrage`)
    poses.push(`<path transform="translate(${x} 0)" d="${lettre.d}"/>`)
    x += lettre.avance + APPROCHE_LOGOTYPE
  }
  const largeur = x - APPROCHE_LOGOTYPE
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -720 ${largeur} 740">
<!-- Le logotype seul, décliné par l'usine depuis les lettres de logo.svg. -->
<g fill="${couleur}">
${poses.join('\n')}
</g>
</svg>
`
}

/**
 * `packages/design/src/crest/socle.g.ts` : les valeurs du Socle que les gabarits de l'Écusson
 * lisent (récit 48) : la pastille claire de la Fiche Écusson, l'encre claire, la police des titres
 * et celle du texte.
 */
export function socleDesGabarits(source: Source): string {
  const jetons = source.appliquer({ gamme: 'outils', club: 'webisport' })
  const familleDe = (nom: string) => {
    const j = jetons.get(nom)
    return j?.type === 'fontFamily' ? j.valeur : undefined
  }
  const famille = familleDe('font.display')
  const texte = familleDe('font.text')
  return `// ${ENTETE}

/** Les valeurs du Socle que les gabarits de l'Écusson lisent (Fiche Écusson). */
export const CREST_SOCLE = {
  paper: '${hexDe(source, 'color.neutral.0')}',
  ring: '${hexDe(source, 'color.neutral.200')}',
  inkLight: '${hexDe(source, 'color.ink.light')}',
  displayFont: '${(famille ?? []).join(', ')}',
  textFont: '${(texte ?? []).join(', ')}',
} as const
`
}

/** Un PNG RVB sans transparence (type de couleur 2), encodé ici pour que la sortie soit stable. */
function pngRvb(largeur: number, hauteur: number, rvba: Uint8Array): Uint8Array {
  const lignes = Buffer.alloc((largeur * 3 + 1) * hauteur)
  for (let y = 0; y < hauteur; y++)
    for (let x = 0; x < largeur; x++)
      for (let c = 0; c < 3; c++)
        lignes[y * (largeur * 3 + 1) + 1 + x * 3 + c] = rvba[(y * largeur + x) * 4 + c] as number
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
  const bloc = (type: string, donnees: Buffer) => {
    const corps = Buffer.concat([Buffer.from(type, 'ascii'), donnees])
    const longueur = Buffer.alloc(4)
    longueur.writeUInt32BE(donnees.length)
    const somme = Buffer.alloc(4)
    somme.writeUInt32BE(crc(corps))
    return Buffer.concat([longueur, corps, somme])
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(largeur, 0)
  ihdr.writeUInt32BE(hauteur, 4)
  ihdr.set([8, 2, 0, 0, 0], 8)
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    bloc('IHDR', ihdr),
    bloc('IDAT', deflateSync(lignes, { level: 9 })),
    bloc('IEND', Buffer.alloc(0)),
  ])
}

const svgsDe = (dossier: string) =>
  existsSync(dossier)
    ? readdirSync(dossier)
        .filter((f) => f.endsWith('.svg'))
        .sort()
    : []

/**
 * Les traces livrés, par chemin relatif à `packages/design/`, et les fautes qui empêchent de les
 * écrire. Rien si les dossiers de sources n'existent pas (dépôt d'essai).
 */
export function identite(
  racine: string,
  source: Source,
): { fautes: string[]; fichiers: Map<string, Contenu> } {
  const fautes: string[] = []
  const fichiers = new Map<string, Contenu>()
  const dossier = join(racine, SOURCES_IDENTITE)
  const couleurs = COULEURS_DES_TRACES.map((n) => hexDe(source, n))
  const traces = new Map(svgsDe(dossier).map((f) => [f, readFileSync(join(dossier, f), 'utf8')]))
  for (const [f, svg] of traces) {
    fautes.push(...verifierCouleurs(`${SOURCES_IDENTITE}/${f}`, svg, couleurs))
    const nom = f.replace(/\.svg$/, '')
    fichiers.set(
      `${IDENTITE}/${nom === 'logo' ? 'logo-fond-sombre' : nom}.svg`,
      prefixerIdentifiants(svg, `ws-${nom === 'logo' ? 'logo-fond-sombre' : nom}`),
    )
  }
  const logo = traces.get('logo.svg')
  if (logo && fautes.length === 0) {
    const clair = logoClair(logo)
    const declinaisons: [string, string][] = [
      ['logo', clair],
      ['logo-mono', logoMono(clair, hexDe(source, ENCRE_MONO), hexDe(source, 'color.ink.light'))],
      ['logotype', logotype(logo, hexDe(source, COULEUR_LOGOTYPE))],
    ]
    for (const [nom, svg] of declinaisons)
      fichiers.set(`${IDENTITE}/${nom}.svg`, prefixerIdentifiants(svg, `ws-${nom}`))
    const rendu = new Resvg(clair, {
      background: hexDe(source, PAPIER_EMAIL),
      fitTo: { mode: 'width', value: LARGEUR_EMAIL },
      font: { loadSystemFonts: false },
    }).render()
    fichiers.set(`${IDENTITE}/logo-email.png`, pngRvb(rendu.width, rendu.height, rendu.pixels))
  }
  fichiers.set(SOCLE_DES_GABARITS, socleDesGabarits(source))
  const icones = join(racine, SOURCES_ICONES)
  for (const f of svgsDe(icones)) {
    const svg = readFileSync(join(icones, f), 'utf8')
    fautes.push(...verifierCouleurs(`${SOURCES_ICONES}/${f}`, svg, []))
    fichiers.set(`${ICONES}/${f}`, svg)
  }
  return { fautes, fichiers }
}
