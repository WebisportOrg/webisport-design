// Les règles écrites dans les Fiches (récit 34) : jugées sur des docs d'essai. Repris de Katalyx
// (`coherence/regles-des-fiches.test.ts`, v0.2.1), aux vérificateurs de Webisport.
import { describe, expect, it } from 'vitest'
import { SECTIONS } from './doc.ts'
import { docOf, rulesMd, sheetOf } from './essai.ts'
import { checkSheetRules } from './regles-des-fiches.ts'

const FOUNDATION = SECTIONS.socle.fondation ?? []
const RULES_DOC = {
  'socle/regles.md': rulesMd({
    Floor: [
      ['french-typography', 'Floor', 'lint, relecture'],
      ['nothing-invented', 'Floor', 'relecture'],
    ],
    Reflex: [['hardcoded-radius', 'Reflex', 'lint']],
  }),
  'outils/regles.md': rulesMd({ Floor: [['accent-as-error', 'Floor', 'lint']] }),
}

const foundation = (rules: string, status = 'Brouillon') =>
  sheetOf(`nom: Rédaction\nstatut: ${status}`, FOUNDATION, { Règles: rules })

describe('regles-des-fiches : une règle de Fiche cite sa règle', () => {
  it('accepte une règle qui cite un identifiant de n’importe quel regles.md, au même niveau', () => {
    const doc = docOf({
      ...RULES_DOC,
      'socle/fondations/redaction.md': foundation(
        [
          '- **Règle** · Floor · lint, relecture `french-typography` : espace insécable avant « ; : ! ? ».',
          '- **Règle** · Reflex · relecture : un bouton dit un verbe et son objet.',
          '- **À éviter** · Floor · lint `accent-as-error` : l’accent sur une erreur.',
        ].join('\n'),
      ),
    })
    expect(checkSheetRules(doc)).toEqual([])
  })

  it('refuse une règle mal formée, un identifiant inconnu, un autre niveau ou d’autres vérificateurs', () => {
    const doc = docOf({
      ...RULES_DOC,
      'socle/fondations/redaction.md': foundation(
        [
          '- Une règle sans étiquette.',
          '- **Règle** · Floor · lint `unknown-rule` : texte.',
          '- **Règle** · Reflex · relecture `nothing-invented` : texte.',
          '- **Règle** · Floor · lint `french-typography` : texte.',
          '- **Règle** · Reflex · lint : texte.',
        ].join('\n'),
      ),
    })
    const here = (n: number) => `socle/fondations/redaction.md:${n}`
    expect(checkSheetRules(doc)).toEqual([
      `${here(14)} : règle mal formée (forme : « - **Règle** · Niveau · vérificateur \`identifiant\` : énoncé »)`,
      `${here(15)} : identifiant « unknown-rule » absent des regles.md`,
      `${here(16)} : « nothing-invented » est Floor dans socle/regles.md, pas Reflex`,
      `${here(17)} : « french-typography » est vérifiée par lint, relecture dans socle/regles.md, pas lint`,
      `${here(18)} : une règle vérifiée par lint cite son identifiant de regles.md`,
    ])
  })

  it('une Fiche Spécifiée a au moins deux paires À faire / À éviter', () => {
    const doc = docOf({
      ...RULES_DOC,
      'socle/fondations/redaction.md': sheetOf('nom: R\nstatut: Spécifiée', FOUNDATION, {
        'À faire / À éviter': '- **À faire** · Reflex · relecture : nommer le Club.',
      }),
    })
    expect(checkSheetRules(doc)).toEqual([
      'socle/fondations/redaction.md : 1 « À faire » et 0 « À éviter » : une Fiche Spécifiée en a au moins deux de chaque',
    ])
  })
})
