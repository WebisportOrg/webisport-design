import { describe, expect, it } from 'vitest'
import { docOf, rulesMd } from './essai.ts'
import { checkFloorCopy, SKILL_DESIGN_SYSTEM } from './floor.ts'
import { checkSkill } from './skill.ts'

const FOUNDATION_FLOOR = rulesMd({ Floor: [['hardcoded-color', 'Floor', 'lint']] }).replace(
  'Énoncé.',
  'Voir [Couleur](fondations/couleur.md).',
)
const RULES_DOC = {
  'socle/regles.md': FOUNDATION_FLOOR,
  'outils/regles.md': rulesMd({ Floor: [['meets-guideline', 'Floor', 'test']] }),
  'publication/regles.md': rulesMd({ Floor: [['web-page-axe', 'Floor', 'test']] }),
}
const copy = (part: string) =>
  (RULES_DOC[`${part}/regles.md` as keyof typeof RULES_DOC] ?? '')
    .split('\n')
    .slice(2)
    .join('\n')
    .replace('](fondations/couleur.md)', '](doc/socle/fondations/couleur.md)')
const SKILL = (version = '0.0.0', body = '') =>
  `---\nname: design-system\ndescription: Le design system.\nversion: ${version}\n---\n\n## Quoi charger\n\ndesign:check, puis [relecteur.md](relecteur.md). Sur un Support d’un Club, le Thème résolu.\n${body}\n## Floor du Socle\n\n${copy('socle')}\n## Floor de la Gamme Outils\n\n${copy('outils')}\n## Floor de la Gamme Publication\n\n${copy('publication')}`
const OUTSIDE_DOC = (skill: string) => ({
  [SKILL_DESIGN_SYSTEM]: skill,
  'skills/design-system/relecteur.md': '# Relecteur',
  'packages/design/package.json': '{ "version": "0.0.0" }',
})

describe('floor : le Floor recopié dans le skill (récit 51)', () => {
  it('passe sur une copie exacte, liens écrits depuis le skill', () => {
    expect(checkFloorCopy(docOf(RULES_DOC, OUTSIDE_DOC(SKILL())))).toEqual([])
  })

  it('refuse une copie qui diffère, ou une section absente', () => {
    const modified = SKILL().replace(
      '| `meets-guideline` | Floor | test |',
      '| `meets-guideline` | Reflex | test |',
    )
    expect(checkFloorCopy(docOf(RULES_DOC, OUTSIDE_DOC(modified)))[0]).toMatch(
      /le Floor de la Gamme Outils diffère de outils\/regles\.md:5/,
    )
    const without = SKILL().replace('## Floor de la Gamme Publication', '## Autre chose')
    expect(checkFloorCopy(docOf(RULES_DOC, OUTSIDE_DOC(without)))).toEqual([
      `${SKILL_DESIGN_SYSTEM} : section « ## Floor de la Gamme Publication » absente`,
    ])
  })
})

describe('skill : l’en-tête et ce que le skill doit dire (récits 49 à 53)', () => {
  it('passe sur un skill à la version du paquet', () => {
    expect(checkSkill(docOf(RULES_DOC, OUTSIDE_DOC(SKILL())))).toEqual([])
  })

  it('refuse une autre version que celle du paquet', () => {
    expect(checkSkill(docOf(RULES_DOC, OUTSIDE_DOC(SKILL('9.9.9'))))).toEqual([
      `${SKILL_DESIGN_SYSTEM} : version « 9.9.9 » au lieu de « 0.0.0 », celle de @webisport/design (pnpm release les aligne)`,
    ])
  })

  it('refuse un skill sans table « quoi charger » ni relecteur', () => {
    const without = SKILL().replace('## Quoi charger', '## Autre')
    const doc = docOf(RULES_DOC, {
      ...OUTSIDE_DOC(without),
      'skills/design-system/relecteur.md': undefined as unknown as string,
    })
    expect(checkSkill(doc)).toEqual([
      `${SKILL_DESIGN_SYSTEM} : la table « quoi charger » (récit 50) absente (« ## Quoi charger »)`,
      'skills/design-system/relecteur.md : relecteur sans contexte absent (récit 64)',
    ])
  })
})
