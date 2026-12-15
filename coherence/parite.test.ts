import { describe, expect, it } from 'vitest'
import { docOf, rulesMd } from './essai.ts'
import { checkParity, RULES } from './parite.ts'

const RULES_DOC = {
  'socle/regles.md': rulesMd({
    Floor: [
      ['hardcoded-color', 'Floor', 'lint'],
      ['focus-ring', 'Floor', 'relecture'],
    ],
  }),
}
const yml = (id: string, languages = ['dart', 'css'], prefix = id) =>
  languages
    .map(
      (l) =>
        `id: ${id}/${l}\nlanguage: ${l}\nseverity: error\nmessage: '${prefix} : couleur en dur'\nrule: { kind: string_literal }\n`,
    )
    .join('---\n')

describe('parite : chaque règle lint a sa règle ast-grep, et l’inverse', () => {
  it('passe quand chaque règle lint a son fichier, bien formé', () => {
    const doc = docOf(RULES_DOC, { [`${RULES}/hardcoded-color.yml`]: yml('hardcoded-color') })
    expect(checkParity(doc)).toEqual([])
  })

  it('refuse une règle lint sans règle ast-grep', () => {
    expect(checkParity(docOf(RULES_DOC, {}))).toEqual([
      `hardcoded-color : règle lint sans règle ast-grep (${RULES}/hardcoded-color.yml)`,
    ])
  })

  it('refuse une règle ast-grep sans règle, ou d’une règle qui n’est pas lint', () => {
    const doc = docOf(RULES_DOC, {
      [`${RULES}/hardcoded-color.yml`]: yml('hardcoded-color'),
      [`${RULES}/colors.yml`]: yml('colors'),
      [`${RULES}/focus-ring.yml`]: yml('focus-ring'),
    })
    expect(checkParity(doc)).toEqual([
      `${RULES}/colors.yml : règle ast-grep sans règle dans les regles.md`,
      `${RULES}/focus-ring.yml : règle ast-grep d’une règle vérifiée par relecture, pas par lint`,
    ])
  })

  it('refuse un id, un langage ou un message qui ne portent pas la règle', () => {
    const doc = docOf(RULES_DOC, {
      [`${RULES}/hardcoded-color.yml`]: `${yml('hardcoded-colour', ['dart'], 'hardcoded-color')}---\n${yml('hardcoded-color', ['go'], 'couleur')}`,
    })
    expect(checkParity(doc)).toEqual([
      `${RULES}/hardcoded-color.yml : id « hardcoded-colour/dart » au lieu de « hardcoded-color/<langage> »`,
      `${RULES}/hardcoded-color.yml : langage « go » hors de dart, php, css, tsx, html`,
      `${RULES}/hardcoded-color.yml : le message de hardcoded-color/go ne commence pas par « hardcoded-color : »`,
    ])
  })
})
