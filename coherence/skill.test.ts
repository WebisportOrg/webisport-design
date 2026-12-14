import { describe, expect, it } from 'vitest'
import { docDe, reglesMd } from './essai.ts'
import { SKILL_DESIGN_SYSTEM, verifierFloorRecopie } from './floor.ts'
import { verifierSkill } from './skill.ts'

const FLOOR_SOCLE = reglesMd({ Floor: [['hardcoded-color', 'Floor', 'lint']] }).replace(
  'Énoncé.',
  'Voir [Couleur](fondations/couleur.md).',
)
const REGLES = {
  'socle/regles.md': FLOOR_SOCLE,
  'outils/regles.md': reglesMd({ Floor: [['meets-guideline', 'Floor', 'test']] }),
  'publication/regles.md': reglesMd({ Floor: [['web-page-axe', 'Floor', 'test']] }),
}
const copie = (partie: string) =>
  (REGLES[`${partie}/regles.md` as keyof typeof REGLES] ?? '')
    .split('\n')
    .slice(2)
    .join('\n')
    .replace('](fondations/couleur.md)', '](doc/socle/fondations/couleur.md)')
const SKILL = (version = '0.0.0', corps = '') =>
  `---\nname: design-system\ndescription: Le design system.\nversion: ${version}\n---\n\n## Quoi charger\n\ndesign:check, puis [relecteur.md](relecteur.md). Sur un Support d’un Club, le Thème résolu.\n${corps}\n## Floor du Socle\n\n${copie('socle')}\n## Floor de la Gamme Outils\n\n${copie('outils')}\n## Floor de la Gamme Publication\n\n${copie('publication')}`
const HORS_DOC = (skill: string) => ({
  [SKILL_DESIGN_SYSTEM]: skill,
  'skills/design-system/relecteur.md': '# Relecteur',
  'packages/design/package.json': '{ "version": "0.0.0" }',
})

describe('floor : le Floor recopié dans le skill (récit 51)', () => {
  it('passe sur une copie exacte, liens écrits depuis le skill', () => {
    expect(verifierFloorRecopie(docDe(REGLES, HORS_DOC(SKILL())))).toEqual([])
  })

  it('refuse une copie qui diffère, ou une section absente', () => {
    const modifie = SKILL().replace(
      '| `meets-guideline` | Floor | test |',
      '| `meets-guideline` | Reflex | test |',
    )
    expect(verifierFloorRecopie(docDe(REGLES, HORS_DOC(modifie)))[0]).toMatch(
      /le Floor de la Gamme Outils diffère de outils\/regles\.md:5/,
    )
    const sans = SKILL().replace('## Floor de la Gamme Publication', '## Autre chose')
    expect(verifierFloorRecopie(docDe(REGLES, HORS_DOC(sans)))).toEqual([
      `${SKILL_DESIGN_SYSTEM} : section « ## Floor de la Gamme Publication » absente`,
    ])
  })
})

describe('skill : l’en-tête et ce que le skill doit dire (récits 49 à 53)', () => {
  it('passe sur un skill à la version du paquet', () => {
    expect(verifierSkill(docDe(REGLES, HORS_DOC(SKILL())))).toEqual([])
  })

  it('refuse une autre version que celle du paquet', () => {
    expect(verifierSkill(docDe(REGLES, HORS_DOC(SKILL('9.9.9'))))).toEqual([
      `${SKILL_DESIGN_SYSTEM} : version « 9.9.9 » au lieu de « 0.0.0 », celle de @webisport/design (pnpm release les aligne)`,
    ])
  })

  it('refuse un skill sans table « quoi charger » ni relecteur', () => {
    const sans = SKILL().replace('## Quoi charger', '## Autre')
    const doc = docDe(REGLES, {
      ...HORS_DOC(sans),
      'skills/design-system/relecteur.md': undefined as unknown as string,
    })
    expect(verifierSkill(doc)).toEqual([
      `${SKILL_DESIGN_SYSTEM} : la table « quoi charger » (récit 50) absente (« ## Quoi charger »)`,
      'skills/design-system/relecteur.md : relecteur sans contexte absent (récit 64)',
    ])
  })
})
