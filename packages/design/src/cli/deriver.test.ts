// `webisport-design deriver` (récits 70 et 71, point de test n° 3 de la spec #15) : lancée comme un
// membre de l'équipe la lance, sur un Club factice, elle calcule le Thème résolu par la règle et
// écrit le Thème de mise en service. On juge ses sorties : le fichier, stdout, stderr, le code.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const BIN = join(import.meta.dirname, 'bin.ts')

function webisportDesign(...args: string[]) {
  const folder = mkdtempSync(join(tmpdir(), 'webisport-deriver-'))
  const r = spawnSync(process.execPath, [BIN, ...args], { cwd: folder, encoding: 'utf8' })
  return { dossier: folder, code: r.status, stdout: r.stdout, stderr: r.stderr }
}
const readTheme = (path: string) => JSON.parse(readFileSync(path, 'utf8'))

describe('webisport-design deriver', () => {
  it('écrit le Thème de mise en service d’un Club factice', () => {
    const r = webisportDesign(
      'deriver',
      '--couleur-1',
      '#EEC21B',
      '--couleur-2',
      '#162657',
      '--sortie',
      'theme.json',
    )
    expect(r.code).toBe(0)
    expect(readTheme(join(r.dossier, 'theme.json'))).toMatchObject({
      version: 4,
      color1: '#eec21b',
      color2: '#162657',
      chrome: '#162657',
      onChrome: '#ffffff',
      accent: '#eec21b',
      onAccent: '#15191e',
      coloredText: '#162657',
      chromeIsFallback: false,
      accentNearWhite: false,
      warnings: [],
    })
    expect(r.stdout).toContain('theme.json : Thème résolu écrit (règle v4)')
  })

  it('montre les avertissements sur stderr, sans bloquer', () => {
    const r = webisportDesign(
      'deriver',
      '--couleur-1',
      '#0e7c3a',
      '--couleur-2',
      '#f4f4f4',
      '--sortie',
      'theme.json',
    )
    expect(r.code).toBe(0)
    expect(r.stderr).toMatch(/^avertissement : La couleur #f4f4f4 est presque grise ou blanche/m)
    expect(readTheme(join(r.dossier, 'theme.json')).accentNearWhite).toBe(true)
  })

  it('sans --sortie, écrit le Thème résolu sur stdout', () => {
    const r = webisportDesign('deriver', '--couleur-1', '#004aad', '--couleur-2', '#da1212')
    expect(r.code).toBe(0)
    expect(JSON.parse(r.stdout)).toMatchObject({ chrome: '#004aad', accent: '#da1212' })
  })

  it('recalcule un Thème résolu d’une autre version de la règle, et laisse un Thème à jour', () => {
    const folder = mkdtempSync(join(tmpdir(), 'webisport-deriver-'))
    const output = join(folder, 'theme.json')
    const args = ['deriver', '--couleur-1', '#1b32b5', '--couleur-2', '#dd3333', '--sortie', output]
    for (const version of [1, 2, 3]) {
      writeFileSync(output, JSON.stringify({ version, color1: '#1b32b5', color2: '#dd3333' }))
      expect(webisportDesign(...args).stdout).toContain(
        `Thème résolu recalculé (règle v${version} → v4)`,
      )
      expect(readTheme(output)).toMatchObject({ version: 4, themeTint: '#e6e6ff' })
    }
    const written = readFileSync(output, 'utf8')
    const r = webisportDesign(...args)
    expect(r.stdout).toContain('Thème résolu à jour (règle v4)')
    expect(readFileSync(output, 'utf8')).toBe(written)
  })

  it('refuse une couleur illisible, sans rien écrire', () => {
    const r = webisportDesign(
      'deriver',
      '--couleur-1',
      'bleu',
      '--couleur-2',
      '#da1212',
      '--sortie',
      'theme.json',
    )
    expect(r.code).toBe(1)
    expect(r.stderr).toContain('Couleur principale illisible : « bleu »')
    expect(existsSync(join(r.dossier, 'theme.json'))).toBe(false)
  })

  it('donne l’usage quand une couleur manque ou que la sous-commande est inconnue', () => {
    for (const args of [['deriver', '--couleur-1', '#004aad'], ['inconnue'], []]) {
      const r = webisportDesign(...args)
      expect(r.code).toBe(2)
      expect(r.stderr).toContain('webisport-design deriver --couleur-1 <#rrggbb>')
    }
  })
})
