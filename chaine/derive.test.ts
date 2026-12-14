// Le test de dérive (récit 16, ADR 0006) : tout ce que l'usine produit est régénéré en mémoire et
// comparé aux fichiers versionnés ; une sortie modifiée à la main est refusée. Les polices ne sont
// pas régénérées (fontTools n'est pas relancé) : leur manifeste d'empreintes est vérifié. Repris
// de Katalyx (`chaine/derive.test.ts`), avec les TTF du paquet Dart.
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { beforeAll, describe, expect, it } from 'vitest'
import { ecarts, MANIFESTE_DES_POLICES, type Production, produire } from './usine.ts'

const DEPOT = join(import.meta.dirname, '..')
const RELANCER = 'lancer pnpm design:tokens et commiter le résultat'
const RELANCER_POLICES = 'lancer pnpm polices et commiter le résultat'
/** Les dossiers où le script `polices` livre : woff2 pour le web, TTF pour Flutter. */
const LIVRAISONS = ['packages/design/polices', 'packages/webisport_design/fonts']

let production: Production
beforeAll(async () => {
  production = await produire(DEPOT)
})

describe('jetons-a-jour', () => {
  it('la source du dépôt passe tous les contrôles', () => {
    expect(production.fautes).toEqual([])
  })

  it('chaque sortie versionnée est identique à sa régénération', () => {
    expect(ecarts(DEPOT, production).aEcrire, RELANCER).toEqual([])
  })

  it('aucun fichier en trop dans les dossiers que l’usine produit', () => {
    expect(ecarts(DEPOT, production).enTrop, RELANCER).toEqual([])
  })
})

interface Manifeste {
  recette: string
  sources: Record<string, string>
  sorties: { chemin: string; sha256: string; features: string[] }[]
  autres: Record<string, string>
  couverture: Record<string, string[]>
}

describe('polices-a-jour', () => {
  const sha = (chemin: string) =>
    createHash('sha256')
      .update(readFileSync(join(DEPOT, chemin)))
      .digest('hex')
  const manifeste = () =>
    JSON.parse(readFileSync(join(DEPOT, MANIFESTE_DES_POLICES), 'utf8')) as Manifeste

  it('le manifeste existe', () => {
    expect(existsSync(join(DEPOT, MANIFESTE_DES_POLICES)), RELANCER_POLICES).toBe(true)
  })

  it('les sources et le script sont ceux dont les polices sont sorties', () => {
    const m = manifeste()
    expect(sha('chaine/polices/polices.py'), RELANCER_POLICES).toBe(m.recette)
    const sources = Object.fromEntries(
      readdirSync(join(DEPOT, 'assets/polices'))
        .filter((f) => /\.(ttf|txt)$/.test(f))
        .sort()
        .map((f) => [f, sha(`assets/polices/${f}`)]),
    )
    expect(sources, RELANCER_POLICES).toEqual(m.sources)
  })

  it('chaque police livrée porte l’empreinte du manifeste, et rien d’autre n’est livré', () => {
    const m = manifeste()
    const attendu = {
      ...Object.fromEntries(m.sorties.map((s) => [s.chemin, s.sha256])),
      ...m.autres,
    }
    const livre = Object.fromEntries(
      LIVRAISONS.flatMap((dossier) =>
        readdirSync(join(DEPOT, dossier))
          .filter((f) => f !== 'manifeste.json')
          .map((f) => [`${dossier}/${f}`, sha(`${dossier}/${f}`)]),
      ),
    )
    expect(livre, RELANCER_POLICES).toEqual(attendu)
  })

  it('Fjalla One garde tnum dans le woff2 et le TTF ; DM Sans en woff2 et en TTF', () => {
    const { sorties } = manifeste()
    const fjalla = sorties.filter((s) => s.chemin.includes('fjalla-one'))
    expect(fjalla.map((s) => s.chemin.split('.').at(-1)).sort()).toEqual(['ttf', 'woff2'])
    for (const s of fjalla) expect(s.features, s.chemin).toContain('tnum')
    const dmSans = sorties.filter((s) => s.chemin.includes('dm-sans'))
    expect(dmSans.some((s) => s.chemin.endsWith('.woff2'))).toBe(true)
    expect(dmSans.some((s) => s.chemin.endsWith('.ttf'))).toBe(true)
  })

  it('U+00A0 est couvert par les deux polices ; U+202F manque à DM Sans (récit 36)', () => {
    const { couverture } = manifeste()
    const couvre = (police: string, point: number) =>
      (couverture[police] ?? []).some((plage) => {
        const [debut = '', fin = debut] = plage.split('-')
        return Number.parseInt(debut, 16) <= point && point <= Number.parseInt(fin, 16)
      })
    expect(couvre('fjalla-one', 0xa0)).toBe(true)
    expect(couvre('dm-sans', 0xa0)).toBe(true)
    expect(couvre('dm-sans', 0x202f)).toBe(false)
  })
})
