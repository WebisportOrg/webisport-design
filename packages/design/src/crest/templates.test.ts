// Les gabarits de l'Écusson (récit 48) : icône d'app, écran de démarrage, visuel de la fiche Google
// Play et pastille claire, construits depuis l'Écusson et le Thème résolu d'un Club. On juge le SVG
// rendu : dimensions, fond, place et proportions de l'Écusson, sans jamais le modifier.
import { join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import { describe, expect, it } from 'vitest'
import {
  appIcon,
  lightBadge,
  STORE_SCREENSHOT_SIZES,
  splashScreen,
  storeFeatureGraphic,
  storeScreenshot,
} from './templates.ts'

/** Un Écusson fictif, bouclier de rapport 1,15 (jamais celui d'un Club réel). */
const crest = { href: 'ecusson.svg', width: 400, height: 460 }
const theme = { chrome: '#1b32b5', accent: '#dd3333' }

const attribut = (svg: string, balise: string, nom: string) =>
  Number(new RegExp(`<${balise}[^>]*\\b${nom}="([\\d.]+)"`).exec(svg)?.[1])
const image = (svg: string) => ({
  x: attribut(svg, 'image', 'x'),
  y: attribut(svg, 'image', 'y'),
  w: attribut(svg, 'image', 'width'),
  h: attribut(svg, 'image', 'height'),
})

const FONTS = join(import.meta.dirname, '../../../../assets/polices')
interface Box {
  left: number
  right: number
  top: number
  bottom: number
}
/**
 * Rend un SVG avec les vraies polices, puis donne le cadre du trait oblique et celui du texte de sa
 * ligne, dans les unités du SVG. Le moteur ignore `text-transform` : les capitales doivent donc être
 * dans le SVG, et les textes d'essai sont en casse normale.
 */
function rendered(svg: string, resolution = 1080): { mark: Box; line: Box } {
  const render = new Resvg(svg, {
    fitTo: { mode: 'width', value: resolution },
    font: {
      loadSystemFonts: false,
      fontFiles: ['fjalla-one.ttf', 'dm-sans.ttf'].map((f) => join(FONTS, f)),
    },
  }).render()
  const { width, height, pixels } = render
  const unit = attribut(svg, 'svg', 'width') / width
  const box = (color: [number, number, number], within?: Box): Box => {
    const b = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity }
    for (let y = 0; y < height; y++) {
      if (within && (y * unit < within.top || y * unit > within.bottom)) continue
      for (let x = 0; x < width; x++) {
        if (within && x * unit < within.left) continue
        const i = (y * width + x) * 4
        if (color.some((v, k) => Math.abs((pixels[i + k] ?? 0) - v) > 40)) continue
        b.left = Math.min(b.left, x * unit)
        b.right = Math.max(b.right, (x + 1) * unit)
        b.top = Math.min(b.top, y * unit)
        b.bottom = Math.max(b.bottom, (y + 1) * unit)
      }
    }
    return b
  }
  const mark = box([0xdd, 0x33, 0x33])
  return { mark, line: box([255, 255, 255], mark) }
}

/** Le trait est debout, aux proportions de la Signature (6 × 20, 18°), devant la ligne, centré sur elle. */
function expectMarkBefore({ mark, line }: { mark: Box; line: Box }) {
  const height = mark.bottom - mark.top
  const width = 6 + 20 * Math.tan((18 * Math.PI) / 180)
  expect((mark.right - mark.left) / height).toBeCloseTo(width / 20, 1)
  expect(line.left - mark.right).toBeGreaterThan(0.15 * height)
  expect(line.left - mark.right).toBeLessThan(0.7 * height)
  expect(Math.abs((mark.top + mark.bottom) / 2 - (line.top + line.bottom) / 2)).toBeLessThan(
    0.1 * height,
  )
}

describe('appIcon', () => {
  const svg = appIcon({ crest, theme })

  it('un carré de 1024 px, plein, au chrome du Club', () => {
    expect(svg).toMatch(/^<svg [^>]*viewBox="0 0 1024 1024"/)
    expect(svg).toContain('<rect width="1024" height="1024" fill="#1b32b5"/>')
  })

  it('l’Écusson tient dans la zone sûre des icônes adaptatives (cercle de 61 % au centre)', () => {
    const { x, y, w, h } = image(svg)
    const rayon = (0.61 * 1024) / 2
    for (const [px, py] of [
      [x, y],
      [x + w, y],
      [x, y + h],
      [x + w, y + h],
    ] as const)
      expect(Math.hypot((px as number) - 512, (py as number) - 512)).toBeLessThanOrEqual(rayon)
    expect(x + w / 2).toBeCloseTo(512, 1)
    expect(y + h / 2).toBeCloseTo(512, 1)
  })

  it('l’Écusson garde ses proportions, sur une pastille claire', () => {
    const { w, h } = image(svg)
    expect(h / w).toBeCloseTo(460 / 400)
    expect(svg).toContain('preserveAspectRatio="xMidYMid meet"')
    expect(svg).toMatch(/<circle cx="512" cy="512" r="[\d.]+" fill="#fcfdfe" stroke="#dde2e7"/)
  })
})

describe('splashScreen', () => {
  it('le chrome en plein écran, l’Écusson sur sa pastille au centre', () => {
    const svg = splashScreen({ crest, theme, width: 1290, height: 2796 })
    expect(svg).toMatch(/viewBox="0 0 1290 2796"/)
    expect(svg).toContain('<rect width="1290" height="2796" fill="#1b32b5"/>')
    const { x, y, w, h } = image(svg)
    expect(x + w / 2).toBeCloseTo(645, 1)
    expect(y + h / 2).toBeCloseTo(1398, 1)
  })
})

describe('storeFeatureGraphic', () => {
  it('1024 × 500 au chrome, l’Écusson à gauche et le nom du Club en Fjalla One', () => {
    const svg = storeFeatureGraphic({ crest, theme, clubName: 'US Exemple' })
    expect(svg).toMatch(/viewBox="0 0 1024 500"/)
    expect(svg).toContain('<rect width="1024" height="500" fill="#1b32b5"/>')
    expect(image(svg).x + image(svg).w).toBeLessThan(1024 / 2)
    expect(svg).toMatch(/<text [^>]*font-family="Fjalla One[^"]*"[^>]*>US EXEMPLE<\/text>/)
  })

  it('un nom long réduit sa taille pour tenir à droite de l’Écusson ; un nom court reste à 72 px', () => {
    const taille = (clubName: string) =>
      attribut(storeFeatureGraphic({ crest, theme, clubName }), 'text', 'font-size')
    expect(taille('US Exemple')).toBe(72)
    const long = 'Association sportive de la Vallée'
    const svg = storeFeatureGraphic({ crest, theme, clubName: long })
    // Une capitale chasse en moyenne moins de 0,62 cadratin, police de repli comprise.
    expect(attribut(svg, 'text', 'x') + 0.62 * taille(long) * long.length).toBeLessThanOrEqual(
      1024 - 48,
    )
  })

  it('pose le trait oblique debout devant le nom, court ou long, et rien dessous', () => {
    for (const clubName of ['US Exemple', 'Association sportive de la Vallée du Modèle']) {
      const svg = storeFeatureGraphic({ crest, theme, clubName })
      const { mark, line } = rendered(svg, 3072)
      expectMarkBefore({ mark, line })
      // Après l'Écusson et sa pastille, avant la marge de droite.
      expect(mark.left).toBeGreaterThanOrEqual(72 + 300 + 40)
      expect(line.right).toBeLessThanOrEqual(1024 - 48)
      expect(svg.match(/<path /g)).toHaveLength(1)
    }
  })

  it('se termine par « Propulsé par Webisport », loin de l’Écusson (ADR 0001, 0010)', () => {
    const svg = storeFeatureGraphic({ crest, theme, clubName: 'US Exemple' })
    expect(svg).toMatch(/<text [^>]*text-anchor="end"[^>]*>Propulsé par Webisport<\/text>/)
    const mention = /<text x="([\d.]+)" y="([\d.]+)"[^>]*>Propulsé par Webisport</.exec(svg)
    expect(Number(mention?.[1])).toBeGreaterThan(1024 / 2)
    expect(Number(mention?.[2])).toBeGreaterThan(500 - 48)
  })

  it('écrit le nom en capitales françaises et garde sa casse d’origine pour qui le lit', () => {
    const svg = storeFeatureGraphic({ crest, theme, clubName: 'Étoile du Cœur « A&B »' })
    expect(svg).toMatch(
      /<text [^>]*aria-label="Étoile du Cœur « A&amp;B »"[^>]*>ÉTOILE DU CŒUR « A&amp;B »</,
    )
    expect(svg).not.toContain('text-transform')
  })

  it('échappe le nom du Club', () => {
    expect(storeFeatureGraphic({ crest, theme, clubName: 'A & B <C>' })).toContain(
      '>A &amp; B &lt;C&gt;</text>',
    )
  })
})

describe('lightBadge', () => {
  it('fond clair, anneau de 1 px, rayon plein ; marge de 4 px jusqu’à 40 px d’Écusson', () => {
    const svg = lightBadge({ crest, width: 40 })
    const { x, w } = image(svg)
    expect(w).toBe(40)
    expect(x).toBe(4)
    expect(svg).toMatch(/fill="#fcfdfe" stroke="#dde2e7" stroke-width="1"/)
  })

  it('marge de 8 px au-delà de 40 px', () => {
    const { x } = image(lightBadge({ crest, width: 56 }))
    expect(x).toBe(8)
  })
})

describe('storeScreenshot', () => {
  /** Une capture fictive de l'app, au format d'un téléphone. */
  const screenshot = { href: 'capture.png', width: 1179, height: 2556 }
  const caption = 'Les convocations du week-end'
  const lignes = (svg: string) =>
    [...svg.matchAll(/<tspan [^>]*>([^<]*)<\/tspan>/g)].map((m) => m[1] as string)

  it('aux dimensions de chaque store, au chrome du Club', () => {
    expect(STORE_SCREENSHOT_SIZES['app-store']).toEqual({ width: 1320, height: 2868 })
    expect(STORE_SCREENSHOT_SIZES['google-play']).toEqual({ width: 1080, height: 1920 })
    for (const store of ['app-store', 'google-play'] as const) {
      const { width, height } = STORE_SCREENSHOT_SIZES[store]
      const svg = storeScreenshot({ theme, screenshot, caption, store })
      expect(svg).toMatch(new RegExp(`viewBox="0 0 ${width} ${height}"`))
      expect(svg).toContain(`<rect width="${width}" height="${height}" fill="#1b32b5"/>`)
    }
  })

  it('la capture posée telle quelle, proportions gardées, sous la légende en Fjalla One', () => {
    const svg = storeScreenshot({ theme, screenshot, caption, store: 'app-store' })
    const { x, y, w, h } = image(svg)
    expect(h / w).toBeCloseTo(2556 / 1179)
    expect(x + w / 2).toBeCloseTo(660, 1)
    expect(y + h).toBeLessThanOrEqual(2868)
    const legende = attribut(svg, 'text', 'y')
    expect(legende).toBeLessThan(y)
    expect(svg).toMatch(/<text [^>]*font-family="Fjalla One[^"]*"/)
    expect(lignes(svg).join(' ')).toBe('LES CONVOCATIONS DU WEEK-END')
  })

  it('se termine par « Propulsé par Webisport », sous la capture', () => {
    const svg = storeScreenshot({ theme, screenshot, caption, store: 'google-play' })
    const mention = /<text x="[\d.]+" y="([\d.]+)"[^>]*>Propulsé par Webisport</.exec(svg)
    const { y, h } = image(svg)
    expect(Number(mention?.[1])).toBeGreaterThan(y + h)
  })

  it('une capture de la démo porte « données de démonstration » (feature-without-proof)', () => {
    expect(storeScreenshot({ theme, screenshot, caption, store: 'app-store' })).not.toContain(
      'données de démonstration',
    )
    expect(
      storeScreenshot({ theme, screenshot, caption, store: 'app-store', demo: true }),
    ).toContain('>Données de démonstration<')
  })

  it('pose le trait debout devant la première ligne, l’ensemble centré', () => {
    for (const store of ['app-store', 'google-play'] as const)
      for (const text of [
        'Vos matchs',
        'Les convocations du week-end',
        'Les résultats, les classements et les convocations de toutes les équipes',
        'Illimité et www mmm',
      ]) {
        const { width } = STORE_SCREENSHOT_SIZES[store]
        const svg = storeScreenshot({ theme, screenshot, caption: text, store })
        const { mark, line } = rendered(svg)
        expectMarkBefore({ mark, line })
        expect(Math.abs((mark.left + line.right) / 2 - width / 2), text).toBeLessThan(0.01 * width)
        expect(mark.left).toBeGreaterThanOrEqual((64 * width) / 1080 - 1)
        expect(svg.match(/<path /g)).toHaveLength(1)
      }
  })

  it('un mot plus long que la ligne réduit la taille, sans déborder', () => {
    const caption = 'Interdépartementalement vôtre'
    const svg = storeScreenshot({ theme, screenshot, caption, store: 'google-play' })
    const { mark, line } = rendered(svg)
    expectMarkBefore({ mark, line })
    expect(line.right).toBeLessThanOrEqual(1080 - 64)
  })

  it('une légende longue passe à la ligne sans sortir des marges', () => {
    const long = 'Les résultats, les classements et les convocations de toutes les équipes'
    const svg = storeScreenshot({ theme, screenshot, caption: long, store: 'google-play' })
    expect(lignes(svg).length).toBeGreaterThan(1)
    expect(lignes(svg).join(' ')).toBe(
      'LES RÉSULTATS, LES CLASSEMENTS ET LES CONVOCATIONS DE TOUTES LES ÉQUIPES',
    )
    const taille = attribut(svg, 'text', 'font-size')
    for (const l of lignes(svg)) expect(0.62 * taille * l.length).toBeLessThanOrEqual(1080 - 2 * 64)
  })
})
