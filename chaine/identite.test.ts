// Les tracés de l'identité dans le paquet (ticket #19, récits 43 à 48) : ce que l'usine livre depuis
// `assets/identite/` et `assets/icones/`, jugé sur `produire`, sans toucher au disque. Les tracés
// eux-mêmes se valident sur les Planches, jamais par capture (spec #15).
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import { beforeAll, describe, expect, it } from 'vitest'
import { type Production, produire } from './usine.ts'

const DEPOT = join(import.meta.dirname, '..')

let production: Production
beforeAll(async () => {
  production = await produire(DEPOT)
})

const texte = (chemin: string) => String(production.fichiers.get(`packages/design/${chemin}`))
const couleurs = (svg: string) =>
  [...new Set(svg.replace(/<!--[\s\S]*?-->/g, '').match(/#[0-9a-f]{6}\b/g))].sort()
/** Les pixels RVBA d'un SVG livré, rendu par resvg à la largeur donnée. */
const pixels = (svg: string, largeur: number) => {
  const rendu = new Resvg(svg, { fitTo: { mode: 'width', value: largeur } }).render()
  return { largeur: rendu.width, hauteur: rendu.height, rvba: rendu.pixels }
}

const livres = (dossier: string) =>
  [...production.fichiers.keys()]
    .filter((c) => c.startsWith(`packages/design/${dossier}/`))
    .map((c) => c.slice(`packages/design/${dossier}/`.length))
    .sort()

describe('identite : ce que le paquet reçoit', () => {
  it('le logo et ses variantes, l’Emblème, Néo et sa variante, et le PNG des E-mails', () => {
    expect(livres('identite')).toEqual([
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
    const racine = mkdtempSync(join(tmpdir(), 'webisport-identite-'))
    for (const d of ['tokens', 'assets/identite'])
      cpSync(join(DEPOT, d), join(racine, d), { recursive: true })
    const neo = join(racine, 'assets/identite/neo.svg')
    writeFileSync(neo, readFileSync(neo, 'utf8').replace('#da1212', '#e01e1e'))
    const essai = await produire(racine)
    expect(essai.fautes).toEqual([
      "assets/identite/neo.svg : la couleur #e01e1e n'est pas une couleur de l'identité",
    ])
    expect(essai.fichiers.size).toBe(0)
  })
})

describe('identite : les déclinaisons du logo', () => {
  it('fond sombre : la source, avec le liseré blanc qui détache le disque bleu', () => {
    expect(texte('identite/logo-fond-sombre.svg')).toContain('id="ws-logo-fond-sombre-lisere"')
    expect(texte('identite/logo-fond-sombre.svg')).toContain('viewBox="0 0 684 684"')
  })

  it('fond clair : sans liseré, recadré sur le disque bleu', () => {
    expect(texte('identite/logo.svg')).not.toContain('lisere')
    expect(texte('identite/logo.svg')).toContain('viewBox="16 16 652 652"')
    expect(couleurs(texte('identite/logo.svg'))).toEqual(['#004aad', '#da1212', '#ffffff'])
  })

  it('mono : une seule encre, les blancs évidés (le centre du bouclier laisse voir le fond)', () => {
    const svg = texte('identite/logo-mono.svg')
    const { largeur, rvba } = pixels(svg, 652)
    const alpha = (x: number, y: number) => rvba[(y * largeur + x) * 4 + 3]
    const encre = (x: number, y: number) =>
      [0, 1, 2].map((c) => rvba[(y * largeur + x) * 4 + c]).join(',')
    // Le bord du disque est d'encre ; l'intérieur du bouclier, blanc dans la source, est évidé.
    expect(alpha(326, 4)).toBe(255)
    expect(encre(326, 4)).toBe('21,25,30')
    expect(alpha(326, 210)).toBe(0)
    expect(couleurs(svg.replace(/<mask[\s\S]*<\/mask>/, ''))).toEqual(['#15191e'])
  })

  it('logotype seul : « WEBISPORT » en ligne, des lettres mêmes du logo, en bleu', () => {
    const svg = texte('identite/logotype.svg')
    const lettre = (c: string) =>
      new RegExp(`id="lettre-${c}" data-avance="\\d+" d="([^"]+)"`).exec(
        texte('identite/logo.svg').replaceAll('ws-logo-', ''),
      )?.[1]
    const poses = [...svg.matchAll(/<path transform="translate\((\d+) 0\)" d="([^"]+)"/g)]
    expect(poses.map((p) => p[2])).toEqual([...'WEBISPORT'].map(lettre))
    expect(couleurs(svg)).toEqual(['#004aad'])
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
    const autre = await produire(DEPOT)
    expect(
      Buffer.from(autre.fichiers.get('packages/design/identite/logo-email.png') as Uint8Array),
    ).toEqual(png())
  })
})

describe('identite : l’Emblème et Néo', () => {
  /** Le dessin d'un tracé, identifiants et commentaires retirés, pour comparer deux sources. */
  const dessin = (svg: string) =>
    svg
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/ id="[^"]+"/g, '')
      .replace(/\s+/g, ' ')
  const bandes = (svg: string) =>
    /<g fill="#004aad">[\s\S]*?<\/g>\s*<g fill="#da1212">[\s\S]*?<\/g>/.exec(dessin(svg))?.[0]

  it('le logo et Néo portent l’Emblème même de embleme.svg', () => {
    const embleme = bandes(texte('identite/embleme.svg'))
    expect(embleme).toBeDefined()
    for (const f of ['logo.svg', 'logo-fond-sombre.svg', 'neo.svg', 'neo-membres-bleu-nuit.svg'])
      expect(bandes(texte(`identite/${f}`)), f).toBe(embleme)
  })

  it('la variante de Néo ne change que ses membres, du clair au bleu nuit', () => {
    const neo = texte('identite/neo.svg')
    const variante = texte('identite/neo-membres-bleu-nuit.svg')
    expect(couleurs(neo)).toContain('#f4f8fb')
    expect(couleurs(variante)).not.toContain('#f4f8fb')
    expect(dessin(variante).replaceAll('#0a286e', '#f4f8fb')).toBe(dessin(neo))
  })
})

describe('identite : des tracés posables ensemble', () => {
  it('aucun identifiant n’est partagé entre deux tracés livrés', () => {
    const vus = new Map<string, string>()
    for (const [chemin, contenu] of production.fichiers) {
      if (!/packages\/design\/(identite|icones)\/.*\.svg$/.test(chemin)) continue
      for (const [, id] of String(contenu).matchAll(/\bid="([^"]+)"/g)) {
        expect(vus.get(id as string), `${id} dans ${chemin}`).toBeUndefined()
        vus.set(id as string, chemin)
      }
    }
    expect(vus.size).toBeGreaterThan(0)
  })
})

describe('icones : les glyphes métier', () => {
  it('score, classement, convocation, maillot, terrain et résultats, en contour et en plein', () => {
    expect(livres('icones')).toEqual([
      'classement-plein.svg',
      'classement.svg',
      'convocation-plein.svg',
      'convocation.svg',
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
    const encre = (f: string) => {
      const { rvba } = pixels(texte(`icones/${f}`).replaceAll('currentColor', '#000'), 240)
      let n = 0
      for (let i = 3; i < rvba.length; i += 4) n += (rvba[i] as number) / 255
      return n
    }
    for (const f of livres('icones').filter((f) => !f.endsWith('-plein.svg')))
      expect(encre(f.replace('.svg', '-plein.svg')), f).toBeGreaterThanOrEqual(encre(f))
  })

  it('sur la grille de Material Symbols Rounded : 24 × 24, trait de 2, bouts ronds, couleur du texte', () => {
    for (const f of livres('icones')) {
      const svg = texte(`icones/${f}`)
      expect(svg, f).toMatch(
        /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">/,
      )
      expect(couleurs(svg), f).toEqual([])
    }
  })

  it('chaque glyphe tient dans la zone utile de 20 × 20, à 2 du bord', () => {
    for (const f of livres('icones')) {
      // Rendu en noir à 240 px : 10 px par unité de la grille.
      const { largeur, hauteur, rvba } = pixels(
        texte(`icones/${f}`).replaceAll('currentColor', '#000'),
        240,
      )
      let [x0, y0, x1, y1] = [largeur, hauteur, 0, 0]
      for (let y = 0; y < hauteur; y++)
        for (let x = 0; x < largeur; x++)
          if ((rvba[(y * largeur + x) * 4 + 3] as number) > 0) {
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
  const paquet = JSON.parse(readFileSync(join(DEPOT, 'packages/design/package.json'), 'utf8')) as {
    exports: Record<string, unknown>
  }
  const exporte = (chemin: string) =>
    Object.keys(paquet.exports).some((motif) =>
      motif.endsWith('*') ? `./${chemin}`.startsWith(motif.slice(0, -1)) : motif === `./${chemin}`,
    )

  it('chaque tracé livré a son chemin d’export', () => {
    for (const chemin of production.fichiers.keys()) {
      const relatif = chemin.replace(/^packages\/design\//, '')
      if (/^(identite|icones)\//.test(relatif)) expect(exporte(relatif), relatif).toBe(true)
    }
  })
  it('l’archive npm embarque chaque tracé livré', () => {
    const [archive] = JSON.parse(
      execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], {
        cwd: join(DEPOT, 'packages/design'),
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }),
    ) as { files: { path: string }[] }[]
    const embarques = new Set(archive?.files.map((f) => f.path))
    for (const chemin of production.fichiers.keys()) {
      const relatif = chemin.replace(/^packages\/design\//, '')
      if (/^(identite|icones)\//.test(relatif)) expect(embarques.has(relatif), relatif).toBe(true)
    }
  })
})
