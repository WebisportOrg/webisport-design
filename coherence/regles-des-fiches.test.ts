// Les règles écrites dans les Fiches (récit 34) : jugées sur des docs d'essai. Repris de Katalyx
// (`coherence/regles-des-fiches.test.ts`, v0.2.1), aux vérificateurs de Webisport.
import { describe, expect, it } from 'vitest'
import { RUBRIQUES } from './doc.ts'
import { docDe, ficheDe, reglesMd } from './essai.ts'
import { verifierReglesDesFiches } from './regles-des-fiches.ts'

const FONDATION = RUBRIQUES.socle.fondation ?? []
const REGLES = {
  'socle/regles.md': reglesMd({
    Floor: [
      ['french-typography', 'Floor', 'lint, relecture'],
      ['nothing-invented', 'Floor', 'relecture'],
    ],
    Reflex: [['hardcoded-radius', 'Reflex', 'lint']],
  }),
  'outils/regles.md': reglesMd({ Floor: [['accent-as-error', 'Floor', 'lint']] }),
}

const fondation = (regles: string, statut = 'Brouillon') =>
  ficheDe(`nom: Rédaction\nstatut: ${statut}`, FONDATION, { Règles: regles })

describe('regles-des-fiches : une règle de Fiche cite sa règle', () => {
  it('accepte une règle qui cite un identifiant de n’importe quel regles.md, au même niveau', () => {
    const doc = docDe({
      ...REGLES,
      'socle/fondations/redaction.md': fondation(
        [
          '- **Règle** · Floor · lint, relecture `french-typography` : espace insécable avant « ; : ! ? ».',
          '- **Règle** · Reflex · relecture : un bouton dit un verbe et son objet.',
          '- **À éviter** · Floor · lint `accent-as-error` : l’accent sur une erreur.',
        ].join('\n'),
      ),
    })
    expect(verifierReglesDesFiches(doc)).toEqual([])
  })

  it('refuse une règle mal formée, un identifiant inconnu, un autre niveau ou d’autres vérificateurs', () => {
    const doc = docDe({
      ...REGLES,
      'socle/fondations/redaction.md': fondation(
        [
          '- Une règle sans étiquette.',
          '- **Règle** · Floor · lint `unknown-rule` : texte.',
          '- **Règle** · Reflex · relecture `nothing-invented` : texte.',
          '- **Règle** · Floor · lint `french-typography` : texte.',
          '- **Règle** · Reflex · lint : texte.',
        ].join('\n'),
      ),
    })
    const ici = (n: number) => `socle/fondations/redaction.md:${n}`
    expect(verifierReglesDesFiches(doc)).toEqual([
      `${ici(14)} : règle mal formée (forme : « - **Règle** · Niveau · vérificateur \`identifiant\` : énoncé »)`,
      `${ici(15)} : identifiant « unknown-rule » absent des regles.md`,
      `${ici(16)} : « nothing-invented » est Floor dans socle/regles.md, pas Reflex`,
      `${ici(17)} : « french-typography » est vérifiée par lint, relecture dans socle/regles.md, pas lint`,
      `${ici(18)} : une règle vérifiée par lint cite son identifiant de regles.md`,
    ])
  })

  it('une Fiche Spécifiée a au moins deux paires À faire / À éviter', () => {
    const doc = docDe({
      ...REGLES,
      'socle/fondations/redaction.md': ficheDe('nom: R\nstatut: Spécifiée', FONDATION, {
        'À faire / À éviter': '- **À faire** · Reflex · relecture : nommer le Club.',
      }),
    })
    expect(verifierReglesDesFiches(doc)).toEqual([
      'socle/fondations/redaction.md : 1 « À faire » et 0 « À éviter » : une Fiche Spécifiée en a au moins deux de chaque',
    ])
  })
})
