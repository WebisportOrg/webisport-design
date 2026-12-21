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

const REPO = join(import.meta.dirname, '..')
const VECTORS = 'packages/design/derivation/vecteurs.json'
const RULE_FOUNDATION = 'packages/design/src/theme/socle.g.ts'

function trial(): string {
  const root = mkdtempSync(join(tmpdir(), 'webisport-themes-'))
  cpSync(join(REPO, 'tokens'), join(root, 'tokens'), { recursive: true })
  return root
}
const read = (root: string, path: string) => readFileSync(join(root, path), 'utf8')
const readJson = (root: string, path: string) => JSON.parse(read(root, path))
function corrupt(root: string, file: string, modifier: (json: any) => void) {
  const path = join(root, 'tokens', file)
  const json = JSON.parse(readFileSync(path, 'utf8'))
  modifier(json)
  writeFileSync(path, JSON.stringify(json))
}

const hex = (root: string, club: string, role: string) =>
  readJson(root, `tokens/club-${club}.tokens.json`)[role].$value.hex

describe('pnpm design:tokens : les Thèmes de référence dans le modifier club', () => {
  it('écrit le Thème résolu de chacun en jetons DTCG, aplats exacts et encres calculées', async () => {
    const root = trial()
    expect((await designTokens(root)).fautes).toEqual([])
    expect(hex(root, 'jaune-bleu-nuit', 'chrome')).toBe('#162657')
    expect(hex(root, 'jaune-bleu-nuit', 'accent')).toBe('#eec21b')
    expect(hex(root, 'jaune-bleu-nuit', 'on-accent')).toBe('#15191e')
    expect(hex(root, 'jaune-ciel', 'chrome')).toBe('#1d2530')
    expect(hex(root, 'rouge-erreur', 'colored-text')).not.toBe('#d81b3f')
  })

  it('l’identité Webisport passe par la même règle, depuis les primitifs du Socle', async () => {
    const root = trial()
    await designTokens(root)
    expect(hex(root, 'webisport', 'chrome')).toBe('#004aad')
    expect(hex(root, 'webisport', 'accent')).toBe('#da1212')
    expect(hex(root, 'webisport', 'colored-text')).toBe('#004aad')
    expect(read(root, 'packages/design/outils.css')).toContain('--ws-on-chrome: #ffffff;')
  })

  it('suit le Socle : un autre chrome de repli change le Thème résolu des Clubs qui le prennent', async () => {
    const root = trial()
    corrupt(root, 'socle.tokens.json', (j) => {
      j.color['fallback-chrome'].$value.hex = '#202a38'
      j.color['fallback-chrome'].$value.components = [0.1255, 0.1647, 0.2196]
    })
    expect((await designTokens(root)).fautes).toEqual([])
    expect(hex(root, 'jaune-ciel', 'chrome')).toBe('#202a38')
    expect(hex(root, 'webisport', 'chrome')).toBe('#004aad')
    expect(read(root, RULE_FOUNDATION)).toContain("fallbackChrome: '#202a38'")
  })

  it('refuse un Thème de référence absent du modifier club, et un contexte sans Thème', async () => {
    const root = trial()
    corrupt(root, 'webisport.resolver.json', (j) => {
      delete j.modifiers.club.contexts.webivolley
      j.modifiers.club.contexts.inconnu = [{ $ref: './club-inconnu.tokens.json' }]
    })
    const { fautes: faults, ecrits: writtenFiles } = await designTokens(root)
    expect(faults.join('\n')).toMatch(/webivolley : Thème de référence absent du modifier club/)
    expect(faults.join('\n')).toMatch(/inconnu : contexte du modifier club sans Thème de référence/)
    expect(writtenFiles).toEqual([])
  })

  it('refuse une couleur saisie illisible, sans rien écrire', async () => {
    const root = trial()
    corrupt(root, 'themes-de-reference.json', (j) => {
      j.themes['vert-blanc'].color2 = 'blanc'
    })
    const { fautes: faults, ecrits: writtenFiles } = await designTokens(root)
    expect(faults.join('\n')).toMatch(/vert-blanc : Couleur secondaire illisible : « blanc »/)
    expect(writtenFiles).toEqual([])
    expect(existsSync(join(root, VECTORS))).toBe(false)
  })
})

describe('pnpm design:tokens : les vecteurs pour le contrôle serveur du plugin', () => {
  it('donnent la version de la règle, les paires déclarées et le Thème résolu de chaque Thème', async () => {
    const root = trial()
    await designTokens(root)
    const vectors = readJson(root, VECTORS)
    expect(vectors.ruleVersion).toBe(3)
    expect(vectors.knownVersions).toEqual([1, 2, 3])
    expect(vectors.pairs).toContainEqual({
      foreground: 'onChrome',
      background: 'chrome',
      min: 4.5,
    })
    expect(vectors.pairs).toContainEqual({
      foreground: 'coloredText',
      background: '#eef1f4',
      min: 4.5,
    })
    // Le lavis d'erreur, où se pose le Lien d'un Avis (#55).
    expect(vectors.pairs).toContainEqual({
      foreground: 'coloredText',
      background: '#f2e1ea',
      min: 4.5,
    })
    const ids = vectors.themes.map((t: { id: string }) => t.id)
    expect(ids).toEqual(Object.keys(readJson(root, 'tokens/themes-de-reference.json').themes))
    expect(vectors.themes[0]).toMatchObject({
      id: 'webisport',
      input: { color1: '#004aad', color2: '#da1212' },
      theme: { version: 3, chrome: '#004aad', onChrome: '#ffffff', chromeIsFallback: false },
    })
  })

  it('chaque paire tient l’AA sur chaque vecteur, comme le plugin la recalcule', async () => {
    const root = trial()
    await designTokens(root)
    const { pairs, themes } = readJson(root, VECTORS)
    for (const { id, theme } of themes)
      for (const { foreground, background, min } of pairs) {
        const backdrop = background.startsWith('#') ? background : theme[background]
        expect(
          contrast(theme[foreground], backdrop),
          `${id} : ${foreground} sur ${background}`,
        ).toBeGreaterThanOrEqual(min)
      }
  })
})
