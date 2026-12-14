import { describe, expect, it } from 'vitest'
import { docDe, reglesMd } from './essai.ts'
import { RULES, verifierParite } from './parite.ts'

const REGLES = {
  'socle/regles.md': reglesMd({
    Floor: [
      ['hardcoded-color', 'Floor', 'lint'],
      ['focus-ring', 'Floor', 'relecture'],
    ],
  }),
}
const yml = (id: string, langages = ['dart', 'css'], prefixe = id) =>
  langages
    .map(
      (l) =>
        `id: ${id}/${l}\nlanguage: ${l}\nseverity: error\nmessage: '${prefixe} : couleur en dur'\nrule: { kind: string_literal }\n`,
    )
    .join('---\n')

describe('parite : chaque règle lint a sa règle ast-grep, et l’inverse', () => {
  it('passe quand chaque règle lint a son fichier, bien formé', () => {
    const doc = docDe(REGLES, { [`${RULES}/hardcoded-color.yml`]: yml('hardcoded-color') })
    expect(verifierParite(doc)).toEqual([])
  })

  it('refuse une règle lint sans règle ast-grep', () => {
    expect(verifierParite(docDe(REGLES, {}))).toEqual([
      `hardcoded-color : règle lint sans règle ast-grep (${RULES}/hardcoded-color.yml)`,
    ])
  })

  it('refuse une règle ast-grep sans règle, ou d’une règle qui n’est pas lint', () => {
    const doc = docDe(REGLES, {
      [`${RULES}/hardcoded-color.yml`]: yml('hardcoded-color'),
      [`${RULES}/colors.yml`]: yml('colors'),
      [`${RULES}/focus-ring.yml`]: yml('focus-ring'),
    })
    expect(verifierParite(doc)).toEqual([
      `${RULES}/colors.yml : règle ast-grep sans règle dans les regles.md`,
      `${RULES}/focus-ring.yml : règle ast-grep d’une règle vérifiée par relecture, pas par lint`,
    ])
  })

  it('refuse un id, un langage ou un message qui ne portent pas la règle', () => {
    const doc = docDe(REGLES, {
      [`${RULES}/hardcoded-color.yml`]: `${yml('hardcoded-colour', ['dart'], 'hardcoded-color')}---\n${yml('hardcoded-color', ['go'], 'couleur')}`,
    })
    expect(verifierParite(doc)).toEqual([
      `${RULES}/hardcoded-color.yml : id « hardcoded-colour/dart » au lieu de « hardcoded-color/<langage> »`,
      `${RULES}/hardcoded-color.yml : langage « go » hors de dart, php, css, tsx, html`,
      `${RULES}/hardcoded-color.yml : le message de hardcoded-color/go ne commence pas par « hardcoded-color : »`,
    ])
  })
})
