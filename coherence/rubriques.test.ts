import { describe, expect, it } from 'vitest'
import { RUBRIQUES } from './doc.ts'
import { docDe, ficheDe } from './essai.ts'
import { verifierRubriques } from './rubriques.ts'

const FONDATION = RUBRIQUES.socle.fondation ?? []
const COMPOSANT_OUTILS = RUBRIQUES.outils.composant ?? []
const COMPOSANT_PUBLICATION = RUBRIQUES.publication.composant ?? []

describe('rubriques : la forme et le statut des Fiches et des gabarits', () => {
  it('accepte une Fiche de chaque sorte, avec les rubriques de sa Gamme', () => {
    const doc = docDe({
      'socle/fondations/rayon.md': ficheDe('nom: Rayon\nstatut: Brouillon', FONDATION),
      'outils/composants/bouton.md': ficheDe('nom: Bouton\nstatut: Spécifiée', COMPOSANT_OUTILS),
      'publication/composants/bandes.md': ficheDe(
        'nom: Bandes\nstatut: Brouillon',
        COMPOSANT_PUBLICATION,
      ),
      'socle/_gabarits/fiche-fondation.md': ficheDe('nom: Nom\nstatut: Brouillon', FONDATION, {
        Rôle: '',
      }),
    })
    expect(verifierRubriques(doc)).toEqual([])
  })

  it('l’onglet Accessibilité est une rubrique de chaque sorte de Fiche (récit 29)', () => {
    for (const partie of Object.values(RUBRIQUES))
      for (const rubriques of Object.values(partie)) expect(rubriques).toContain('Accessibilité')
  })

  it('refuse une rubrique d’une autre Gamme : « Rendus » n’est pas dans une Fiche des Outils', () => {
    const doc = docDe({
      'outils/composants/bouton.md': ficheDe(
        'nom: Bouton\nstatut: Brouillon',
        COMPOSANT_PUBLICATION,
      ),
    })
    expect(verifierRubriques(doc)).toEqual([
      'outils/composants/bouton.md : rubrique n° 4 « Rendus » au lieu de « États »',
    ])
  })

  it('refuse un statut inconnu, une rubrique absente ou en trop', () => {
    const doc = docDe({
      'socle/fondations/a.md': ficheDe('nom: A\nstatut: Validée', FONDATION),
      'socle/fondations/b.md': ficheDe('nom: B\nstatut: Brouillon', FONDATION.slice(0, 5)),
      'socle/fondations/c.md': ficheDe('nom: C\nstatut: Brouillon', [...FONDATION, 'Notes']),
      'socle/fondations/d.md': '# Sans en-tête\n',
    })
    expect(verifierRubriques(doc)).toEqual([
      'socle/fondations/a.md : statut « Validée » inconnu (Brouillon, Spécifiée, Prête ou Dépréciée)',
      'socle/fondations/b.md : rubrique « Jetons » absente',
      'socle/fondations/c.md : rubrique « Notes » en trop après « Jetons »',
      'socle/fondations/d.md : front-matter absent',
    ])
  })

  it('une Fiche Spécifiée ou Prête a toutes ses rubriques remplies, pas une Brouillon', () => {
    const doc = docDe({
      'socle/fondations/a.md': ficheDe('nom: A\nstatut: Brouillon', FONDATION, { Jetons: '' }),
      'socle/fondations/b.md': ficheDe('nom: B\nstatut: Prête', FONDATION, {
        Jetons: '<!-- rien -->',
      }),
    })
    expect(verifierRubriques(doc)).toEqual([
      'socle/fondations/b.md : rubrique « Jetons » vide alors que la Fiche est Prête',
    ])
  })

  it('exige les gabarits de la doc', () => {
    expect(verifierRubriques(docDe({}), { gabaritsExiges: true })).toEqual([
      'socle/_gabarits/fiche-fondation.md : gabarit absent',
      'outils/_gabarits/fiche-composant.md : gabarit absent',
      'outils/_gabarits/fiche-modele.md : gabarit absent',
      'publication/_gabarits/fiche-composant.md : gabarit absent',
      'publication/_gabarits/fiche-modele.md : gabarit absent',
    ])
  })
})
