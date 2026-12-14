// Le module de dérivation tourne dans le navigateur comme dans Node (récit 25) : le formulaire du
// Thème du tableau de bord et `webisport-design deriver` emploient le même code. On le charge dans
// un Node nu, en ESM natif, et on l'empaquette pour le navigateur : aucun module de Node, aucune
// importation laissée au-dehors.
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { rolldown } from 'rolldown'
import { describe, expect, it } from 'vitest'

const MODULE = join(import.meta.dirname, 'index.ts')

describe('le module de dérivation en ESM', () => {
  it('se charge dans Node, en ESM natif, et dérive', () => {
    const sortie = execFileSync(
      process.execPath,
      [
        '--input-type=module',
        '-e',
        `const { deriveTheme } = await import(${JSON.stringify(MODULE)}); console.log(deriveTheme('#da1212', '#004aad').chrome)`,
      ],
      { encoding: 'utf8' },
    )
    expect(sortie.trim()).toBe('#004aad')
  })

  it('s’empaquette pour le navigateur sans aucun module de Node', async () => {
    const paquet = await rolldown({ input: MODULE, platform: 'browser', logLevel: 'silent' })
    const { output } = await paquet.generate({ format: 'esm' })
    const [morceau] = output
    expect(morceau.imports).toEqual([])
    expect(morceau.code).not.toMatch(/node:/)
    expect(morceau.exports).toEqual(['deriveTheme'])
  })
})
