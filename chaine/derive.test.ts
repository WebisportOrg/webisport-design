// Le test de dérive (récit 16, ADR 0006) : tout ce que l'usine produit est régénéré en mémoire et
// comparé aux fichiers versionnés ; une sortie modifiée à la main est refusée. Les polices ne sont
// pas régénérées (fontTools n'est pas relancé) : leur manifeste d'empreintes est vérifié. Repris
// de Katalyx (`chaine/derive.test.ts`), avec les TTF du paquet Dart.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { beforeAll, describe, expect, it } from 'vitest'
import { FONT_MANIFEST, gaps, type ProductionResult, produce } from './usine.ts'

const REPO = join(import.meta.dirname, '..')
const RERUN = 'lancer pnpm design:tokens et commiter le résultat'
const RERUN_FONTS = 'lancer pnpm polices et commiter le résultat'
/** Les dossiers où le script `polices` livre : woff2 pour le web, TTF pour Flutter. */
const DELIVERIES = ['packages/design/polices', 'packages/webisport_design/fonts']

let production: ProductionResult
beforeAll(async () => {
  production = await produce(REPO)
})

describe('jetons-a-jour', () => {
  it('la source du dépôt passe tous les contrôles', () => {
    expect(production.fautes).toEqual([])
  })

  it('chaque sortie versionnée est identique à sa régénération', () => {
    expect(gaps(REPO, production).aEcrire, RERUN).toEqual([])
  })

  it('aucun fichier en trop dans les dossiers que l’usine produit', () => {
    expect(gaps(REPO, production).enTrop, RERUN).toEqual([])
  })
})

interface Manifest {
  recette: string
  sources: Record<string, string>
  sorties: { chemin: string; sha256: string; features: string[] }[]
  autres: Record<string, string>
  couverture: Record<string, string[]>
}

describe('polices-a-jour', () => {
  const sha = (path: string) =>
    createHash('sha256')
      .update(readFileSync(join(REPO, path)))
      .digest('hex')
  const manifest = () => JSON.parse(readFileSync(join(REPO, FONT_MANIFEST), 'utf8')) as Manifest

  it('le manifeste existe', () => {
    expect(existsSync(join(REPO, FONT_MANIFEST)), RERUN_FONTS).toBe(true)
  })

  it('les sources et le script sont ceux dont les polices sont sorties', () => {
    const m = manifest()
    expect(sha('chaine/polices/polices.py'), RERUN_FONTS).toBe(m.recette)
    const sources = Object.fromEntries(
      readdirSync(join(REPO, 'assets/polices'))
        .filter((f) => /\.(ttf|txt)$/.test(f))
        .sort()
        .map((f) => [f, sha(`assets/polices/${f}`)]),
    )
    expect(sources, RERUN_FONTS).toEqual(m.sources)
  })

  it('chaque police livrée porte l’empreinte du manifeste, et rien d’autre n’est livré', () => {
    const m = manifest()
    const expected = {
      ...Object.fromEntries(m.sorties.map((s) => [s.chemin, s.sha256])),
      ...m.autres,
    }
    const delivered = Object.fromEntries(
      DELIVERIES.flatMap((folder) =>
        readdirSync(join(REPO, folder))
          .filter((f) => f !== 'manifeste.json')
          .map((f) => [`${folder}/${f}`, sha(`${folder}/${f}`)]),
      ),
    )
    expect(delivered, RERUN_FONTS).toEqual(expected)
  })

  it('Fjalla One garde tnum dans le woff2 et le TTF ; DM Sans en woff2 et en TTF', () => {
    const { sorties: outputs } = manifest()
    const fjalla = outputs.filter((s) => s.chemin.includes('fjalla-one'))
    expect(fjalla.map((s) => s.chemin.split('.').at(-1)).sort()).toEqual(['ttf', 'woff2'])
    for (const s of fjalla) expect(s.features, s.chemin).toContain('tnum')
    const dmSans = outputs.filter((s) => s.chemin.includes('dm-sans'))
    expect(dmSans.some((s) => s.chemin.endsWith('.woff2'))).toBe(true)
    expect(dmSans.some((s) => s.chemin.endsWith('.ttf'))).toBe(true)
  })

  it('U+00A0 est couvert par les deux polices ; U+202F manque à DM Sans (récit 36)', () => {
    const { couverture: coverage } = manifest()
    const covers = (font: string, dot: number) =>
      (coverage[font] ?? []).some((range) => {
        const [start = '', end = start] = range.split('-')
        return Number.parseInt(start, 16) <= dot && dot <= Number.parseInt(end, 16)
      })
    expect(covers('fjalla-one', 0xa0)).toBe(true)
    expect(covers('dm-sans', 0xa0)).toBe(true)
    expect(covers('dm-sans', 0x202f)).toBe(false)
  })
})
