// Les gabarits de l'Écusson (récit 48) : icône d'app, écran de démarrage, visuel de la fiche Google
// Play et pastille claire, construits depuis l'Écusson et le Thème résolu d'un Club. On juge le SVG
// rendu : dimensions, fond, place et proportions de l'Écusson, sans jamais le modifier.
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
    expect(svg).toMatch(/<text [^>]*font-family="Fjalla One[^"]*"[^>]*>US Exemple<\/text>/)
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

  it('se termine par « Propulsé par Webisport », loin de l’Écusson (ADR 0001, 0010)', () => {
    const svg = storeFeatureGraphic({ crest, theme, clubName: 'US Exemple' })
    expect(svg).toMatch(/<text [^>]*text-anchor="end"[^>]*>Propulsé par Webisport<\/text>/)
    const mention = /<text x="([\d.]+)" y="([\d.]+)"[^>]*>Propulsé par Webisport</.exec(svg)
    expect(Number(mention?.[1])).toBeGreaterThan(1024 / 2)
    expect(Number(mention?.[2])).toBeGreaterThan(500 - 48)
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
    expect(lignes(svg).join(' ')).toBe(caption)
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

  it('une légende longue passe à la ligne sans sortir des marges', () => {
    const long = 'Les résultats, les classements et les convocations de toutes les équipes'
    const svg = storeScreenshot({ theme, screenshot, caption: long, store: 'google-play' })
    expect(lignes(svg).length).toBeGreaterThan(1)
    expect(lignes(svg).join(' ')).toBe(long)
    const taille = attribut(svg, 'text', 'font-size')
    for (const l of lignes(svg)) expect(0.62 * taille * l.length).toBeLessThanOrEqual(1080 - 2 * 64)
  })
})
