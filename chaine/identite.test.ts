// Les tracés de l'identité dans le paquet (ticket #19, récits 43 à 48) : ce que l'usine livre depuis
// `assets/identite/` et `assets/icones/`, jugé sur `produce`, sans toucher au disque. Les tracés
// eux-mêmes se valident sur les Planches, jamais par capture (spec #15).
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import { beforeAll, describe, expect, it } from 'vitest'
import { type ProductionResult, produce } from './usine.ts'

const REPO = join(import.meta.dirname, '..')

let production: ProductionResult
beforeAll(async () => {
  production = await produce(REPO)
})

const text = (path: string) => String(production.fichiers.get(`packages/design/${path}`))
const colors = (svg: string) =>
  [...new Set(svg.replace(/<!--[\s\S]*?-->/g, '').match(/#[0-9a-f]{6}\b/g))].sort()
/** Les pixels RVBA d'un SVG livré, rendu par resvg à la largeur donnée. */
const pixels = (svg: string, width: number) => {
  const render = new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render()
  return { largeur: render.width, hauteur: render.height, rvba: render.pixels }
}

const deliveredFiles = (folder: string) =>
  [...production.fichiers.keys()]
    .filter((c) => c.startsWith(`packages/design/${folder}/`))
    .map((c) => c.slice(`packages/design/${folder}/`.length))
    .sort()

describe('identite : ce que le paquet reçoit', () => {
  it('le logo et ses variantes, l’Emblème, Néo et sa variante, et le PNG des E-mails', () => {
    expect(deliveredFiles('identite')).toEqual([
      'embleme.svg',
      'logo-email.png',
      'logo-fond-sombre.svg',
      'logo-mono.svg',
      'logo.svg',
      'logotype.svg',
      'neo-membres-bleu-nuit.svg',
      'neo.svg',
    ])
  })
})

describe('identite : contrôles avant émission', () => {
  it('un tracé à une couleur hors de l’identité est refusé, et rien n’est écrit', async () => {
    const root = mkdtempSync(join(tmpdir(), 'webisport-identite-'))
    for (const d of ['tokens', 'assets/identite'])
      cpSync(join(REPO, d), join(root, d), { recursive: true })
    const neo = join(root, 'assets/identite/neo.svg')
    writeFileSync(neo, readFileSync(neo, 'utf8').replace('#da1212', '#e01e1e'))
    const trial = await produce(root)
    expect(trial.fautes).toEqual([
      "assets/identite/neo.svg : la couleur #e01e1e n'est pas une couleur de l'identité",
    ])
    expect(trial.fichiers.size).toBe(0)
  })
})

describe('identite : les déclinaisons du logo', () => {
  it('fond sombre : la source, avec le liseré blanc qui détache le disque bleu', () => {
    expect(text('identite/logo-fond-sombre.svg')).toContain('id="ws-logo-fond-sombre-lisere"')
    expect(text('identite/logo-fond-sombre.svg')).toContain('viewBox="0 0 684 684"')
  })

  it('fond clair : sans liseré, recadré sur le disque bleu', () => {
    expect(text('identite/logo.svg')).not.toContain('lisere')
    expect(text('identite/logo.svg')).toContain('viewBox="16 16 652 652"')
    expect(colors(text('identite/logo.svg'))).toEqual(['#004aad', '#da1212', '#ffffff'])
  })

  it('mono : une seule encre, les blancs évidés (le centre du bouclier laisse voir le fond)', () => {
    const svg = text('identite/logo-mono.svg')
    const { largeur: width, rvba } = pixels(svg, 652)
    const alpha = (x: number, y: number) => rvba[(y * width + x) * 4 + 3]
    const ink = (x: number, y: number) =>
      [0, 1, 2].map((c) => rvba[(y * width + x) * 4 + c]).join(',')
    // Le bord du disque est d'encre ; l'intérieur du bouclier, blanc dans la source, est évidé.
    expect(alpha(326, 4)).toBe(255)
    expect(ink(326, 4)).toBe('21,25,30')
    expect(alpha(326, 210)).toBe(0)
    expect(colors(svg.replace(/<mask[\s\S]*<\/mask>/, ''))).toEqual(['#15191e'])
  })

  it('logotype seul : « WEBISPORT » en ligne, des lettres mêmes du logo, en bleu', () => {
    const svg = text('identite/logotype.svg')
    const letter = (c: string) =>
      new RegExp(`id="lettre-${c}" data-avance="\\d+" d="([^"]+)"`).exec(
        text('identite/logo.svg').replaceAll('ws-logo-', ''),
      )?.[1]
    const placed = [...svg.matchAll(/<path transform="translate\((\d+) 0\)" d="([^"]+)"/g)]
    expect(placed.map((p) => p[2])).toEqual([...'WEBISPORT'].map(letter))
    expect(colors(svg)).toEqual(['#004aad'])
  })
})

describe('identite : le PNG des E-mails', () => {
  const png = () =>
    Buffer.from(production.fichiers.get('packages/design/identite/logo-email.png') as Uint8Array)

  it('un PNG RVB sans transparence, de 320 px de large (affiché à 160 px)', () => {
    const b = png()
    expect(b.subarray(0, 8)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
    expect(b.subarray(12, 16).toString('ascii')).toBe('IHDR')
    expect(b.readUInt32BE(16)).toBe(320)
    expect(b.readUInt32BE(20)).toBe(320)
    expect([b[24], b[25]]).toEqual([8, 2])
  })

  it('stable : deux productions donnent les mêmes octets', async () => {
    const other = await produce(REPO)
    expect(
      Buffer.from(other.fichiers.get('packages/design/identite/logo-email.png') as Uint8Array),
    ).toEqual(png())
  })
})

describe('identite : l’Emblème et Néo', () => {
  /** Le dessin d'un tracé, identifiants et commentaires retirés, pour comparer deux sources. */
  const drawing = (svg: string) =>
    svg
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/ id="[^"]+"/g, '')
      .replace(/\s+/g, ' ')
  const bands = (svg: string) =>
    /<g fill="#004aad">[\s\S]*?<\/g>\s*<g fill="#da1212">[\s\S]*?<\/g>/.exec(drawing(svg))?.[0]

  it('le logo et Néo portent l’Emblème même de embleme.svg', () => {
    const emblem = bands(text('identite/embleme.svg'))
    expect(emblem).toBeDefined()
    for (const f of ['logo.svg', 'logo-fond-sombre.svg', 'neo.svg', 'neo-membres-bleu-nuit.svg'])
      expect(bands(text(`identite/${f}`)), f).toBe(emblem)
  })

  it('la variante de Néo ne change que ses membres, du clair au bleu nuit', () => {
    const neo = text('identite/neo.svg')
    const variant = text('identite/neo-membres-bleu-nuit.svg')
    expect(colors(neo)).toContain('#f4f8fb')
    expect(colors(variant)).not.toContain('#f4f8fb')
    expect(drawing(variant).replaceAll('#0a286e', '#f4f8fb')).toBe(drawing(neo))
  })
})

describe('identite : des tracés posables ensemble', () => {
  it('aucun identifiant n’est partagé entre deux tracés livrés', () => {
    const seenOnes = new Map<string, string>()
    for (const [path, content] of production.fichiers) {
      if (!/packages\/design\/(identite|icones)\/.*\.svg$/.test(path)) continue
      for (const [, id] of String(content).matchAll(/\bid="([^"]+)"/g)) {
        expect(seenOnes.get(id as string), `${id} dans ${path}`).toBeUndefined()
        seenOnes.set(id as string, path)
      }
    }
    expect(seenOnes.size).toBeGreaterThan(0)
  })
})

describe('icones : les glyphes métier', () => {
  it('score, classement, convocation, maillot, terrain, résultats, cône et joueur, en contour et en plein', () => {
    expect(deliveredFiles('icones')).toEqual([
      'classement-plein.svg',
      'classement.svg',
      'cone-plein.svg',
      'cone.svg',
      'convocation-plein.svg',
      'convocation.svg',
      'joueur-plein.svg',
      'joueur.svg',
      'maillot-plein.svg',
      'maillot.svg',
      'resultats-plein.svg',
      'resultats.svg',
      'score-plein.svg',
      'score.svg',
      'terrain-plein.svg',
      'terrain.svg',
    ])
  })

  it('la version pleine (état actif, ADR 0005) encre au moins autant que le contour', () => {
    const ink = (f: string) => {
      const { rvba } = pixels(text(`icones/${f}`).replaceAll('currentColor', '#000'), 240)
      let n = 0
      for (let i = 3; i < rvba.length; i += 4) n += (rvba[i] as number) / 255
      return n
    }
    for (const f of deliveredFiles('icones').filter((f) => !f.endsWith('-plein.svg')))
      expect(ink(f.replace('.svg', '-plein.svg')), f).toBeGreaterThanOrEqual(ink(f))
  })

  it('sur la grille de Material Symbols Rounded : 24 × 24, trait de 2, bouts ronds, couleur du texte', () => {
    for (const f of deliveredFiles('icones')) {
      const svg = text(`icones/${f}`)
      expect(svg, f).toMatch(
        /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">/,
      )
      expect(colors(svg), f).toEqual([])
    }
  })

  it('chaque glyphe tient dans la zone utile de 20 × 20, à 2 du bord', () => {
    for (const f of deliveredFiles('icones')) {
      // Rendu en noir à 240 px : 10 px par unité de la grille.
      const {
        largeur: width,
        hauteur: height,
        rvba,
      } = pixels(text(`icones/${f}`).replaceAll('currentColor', '#000'), 240)
      let [x0, y0, x1, y1] = [width, height, 0, 0]
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++)
          if ((rvba[(y * width + x) * 4 + 3] as number) > 0) {
            x0 = Math.min(x0, x)
            y0 = Math.min(y0, y)
            x1 = Math.max(x1, x)
            y1 = Math.max(y1, y)
          }
      expect([x0, y0], f).toEqual([
        expect.toSatisfy((v: number) => v >= 19),
        expect.toSatisfy((v: number) => v >= 19),
      ])
      expect([x1, y1], f).toEqual([
        expect.toSatisfy((v: number) => v <= 220),
        expect.toSatisfy((v: number) => v <= 220),
      ])
    }
  })
})

describe('le paquet exporte tout ce qu’il reçoit', () => {
  const pkg = JSON.parse(readFileSync(join(REPO, 'packages/design/package.json'), 'utf8')) as {
    exports: Record<string, unknown>
  }
  const exported = (path: string) =>
    Object.keys(pkg.exports).some((pattern) =>
      pattern.endsWith('*')
        ? `./${path}`.startsWith(pattern.slice(0, -1))
        : pattern === `./${path}`,
    )

  it('chaque tracé livré a son chemin d’export', () => {
    for (const path of production.fichiers.keys()) {
      const relPath = path.replace(/^packages\/design\//, '')
      if (/^(identite|icones)\//.test(relPath)) expect(exported(relPath), relPath).toBe(true)
    }
  })
  it('l’archive npm embarque chaque tracé livré', () => {
    const [archive] = JSON.parse(
      execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], {
        cwd: join(REPO, 'packages/design'),
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }),
    ) as { files: { path: string }[] }[]
    const bundled = new Set(archive?.files.map((f) => f.path))
    for (const path of production.fichiers.keys()) {
      const relPath = path.replace(/^packages\/design\//, '')
      if (/^(identite|icones)\//.test(relPath)) expect(bundled.has(relPath), relPath).toBe(true)
    }
  })
})
