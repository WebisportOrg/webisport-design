// Les Thèmes de référence dans la chaîne (récits 26 et 27, point de test n° 2 de la spec #15) :
// `pnpm design:tokens` calcule le Thème résolu de chacun par la règle de dérivation, en fait un
// contexte du modifier `club`, en vérifie chaque paire sur les hex émis, et exporte leurs vecteurs
// pour le contrôle serveur du plugin. On juge les fichiers produits, sur un dépôt d'essai.
import { cpSync, existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { contrast } from '../packages/design/src/theme/contrast.ts'
import { designTokens } from './usine.ts'

const DEPOT = join(import.meta.dirname, '..')
const VECTEURS = 'packages/design/derivation/vecteurs.json'
const SOCLE_DE_LA_REGLE = 'packages/design/src/theme/socle.g.ts'

function essai(): string {
  const racine = mkdtempSync(join(tmpdir(), 'webisport-themes-'))
  cpSync(join(DEPOT, 'tokens'), join(racine, 'tokens'), { recursive: true })
  return racine
}
const lire = (racine: string, chemin: string) => readFileSync(join(racine, chemin), 'utf8')
const lireJson = (racine: string, chemin: string) => JSON.parse(lire(racine, chemin))
function fausser(racine: string, fichier: string, modifier: (json: any) => void) {
  const chemin = join(racine, 'tokens', fichier)
  const json = JSON.parse(readFileSync(chemin, 'utf8'))
  modifier(json)
  writeFileSync(chemin, JSON.stringify(json))
}

const hex = (racine: string, club: string, role: string) =>
  lireJson(racine, `tokens/club-${club}.tokens.json`)[role].$value.hex

describe('pnpm design:tokens : les Thèmes de référence dans le modifier club', () => {
  it('écrit le Thème résolu de chacun en jetons DTCG, aplats exacts et encres calculées', async () => {
    const racine = essai()
    expect((await designTokens(racine)).fautes).toEqual([])
    expect(hex(racine, 'jaune-bleu-nuit', 'chrome')).toBe('#162657')
    expect(hex(racine, 'jaune-bleu-nuit', 'accent')).toBe('#eec21b')
    expect(hex(racine, 'jaune-bleu-nuit', 'on-accent')).toBe('#15191e')
    expect(hex(racine, 'jaune-ciel', 'chrome')).toBe('#1d2530')
    expect(hex(racine, 'rouge-erreur', 'colored-text')).not.toBe('#d81b3f')
  })

  it('l’identité Webisport passe par la même règle, depuis les primitifs du Socle', async () => {
    const racine = essai()
    await designTokens(racine)
    expect(hex(racine, 'webisport', 'chrome')).toBe('#004aad')
    expect(hex(racine, 'webisport', 'accent')).toBe('#da1212')
    expect(hex(racine, 'webisport', 'colored-text')).toBe('#004aad')
    expect(lire(racine, 'packages/design/outils.css')).toContain('--ws-on-chrome: #ffffff;')
  })

  it('suit le Socle : un autre chrome de repli change le Thème résolu des Clubs qui le prennent', async () => {
    const racine = essai()
    fausser(racine, 'socle.tokens.json', (j) => {
      j.color['fallback-chrome'].$value.hex = '#202a38'
      j.color['fallback-chrome'].$value.components = [0.1255, 0.1647, 0.2196]
    })
    expect((await designTokens(racine)).fautes).toEqual([])
    expect(hex(racine, 'jaune-ciel', 'chrome')).toBe('#202a38')
    expect(hex(racine, 'webisport', 'chrome')).toBe('#004aad')
    expect(lire(racine, SOCLE_DE_LA_REGLE)).toContain("fallbackChrome: '#202a38'")
  })

  it('refuse un Thème de référence absent du modifier club, et un contexte sans Thème', async () => {
    const racine = essai()
    fausser(racine, 'webisport.resolver.json', (j) => {
      delete j.modifiers.club.contexts.webivolley
      j.modifiers.club.contexts.inconnu = [{ $ref: './club-inconnu.tokens.json' }]
    })
    const { fautes, ecrits } = await designTokens(racine)
    expect(fautes.join('\n')).toMatch(/webivolley : Thème de référence absent du modifier club/)
    expect(fautes.join('\n')).toMatch(/inconnu : contexte du modifier club sans Thème de référence/)
    expect(ecrits).toEqual([])
  })

  it('refuse une couleur saisie illisible, sans rien écrire', async () => {
    const racine = essai()
    fausser(racine, 'themes-de-reference.json', (j) => {
      j.themes['vert-blanc'].color2 = 'blanc'
    })
    const { fautes, ecrits } = await designTokens(racine)
    expect(fautes.join('\n')).toMatch(/vert-blanc : Couleur secondaire illisible : « blanc »/)
    expect(ecrits).toEqual([])
    expect(existsSync(join(racine, VECTEURS))).toBe(false)
  })
})

describe('pnpm design:tokens : les vecteurs pour le contrôle serveur du plugin', () => {
  it('donnent la version de la règle, les paires déclarées et le Thème résolu de chaque Thème', async () => {
    const racine = essai()
    await designTokens(racine)
    const vecteurs = lireJson(racine, VECTEURS)
    expect(vecteurs.ruleVersion).toBe(1)
    expect(vecteurs.knownVersions).toEqual([1])
    expect(vecteurs.pairs).toContainEqual({
      foreground: 'onChrome',
      background: 'chrome',
      min: 4.5,
    })
    expect(vecteurs.pairs).toContainEqual({
      foreground: 'coloredText',
      background: '#eef1f4',
      min: 4.5,
    })
    const ids = vecteurs.themes.map((t: { id: string }) => t.id)
    expect(ids).toEqual(Object.keys(lireJson(racine, 'tokens/themes-de-reference.json').themes))
    expect(vecteurs.themes[0]).toMatchObject({
      id: 'webisport',
      input: { color1: '#004aad', color2: '#da1212' },
      theme: { version: 1, chrome: '#004aad', onChrome: '#ffffff', chromeIsFallback: false },
    })
  })

  it('chaque paire tient l’AA sur chaque vecteur, comme le plugin la recalcule', async () => {
    const racine = essai()
    await designTokens(racine)
    const { pairs, themes } = lireJson(racine, VECTEURS)
    for (const { id, theme } of themes)
      for (const { foreground, background, min } of pairs) {
        const fond = background.startsWith('#') ? background : theme[background]
        expect(
          contrast(theme[foreground], fond),
          `${id} : ${foreground} sur ${background}`,
        ).toBeGreaterThanOrEqual(min)
      }
  })
})
