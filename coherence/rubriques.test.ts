import { describe, expect, it } from 'vitest'
import { SECTIONS } from './doc.ts'
import { docOf, sheetOf } from './essai.ts'
import { checkSections } from './rubriques.ts'

const FOUNDATION = SECTIONS.socle.fondation ?? []
const TOOLS_COMPONENT = SECTIONS.outils.composant ?? []
const PUBLICATION_COMPONENT = SECTIONS.publication.composant ?? []
const ACCESSIBILITY = '**Critères RGAA** (4.1.2) : 3.2, 3.3.'
const COMPONENT_ACCESSIBILITY = `${ACCESSIBILITY}

<!-- jetons:debut bouton -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| \`on-chrome\` | repos | \`chrome\` | 4,5:1 | 8,13:1 | oui |
<!-- jetons:fin -->`

describe('rubriques : la forme et le statut des Fiches et des gabarits', () => {
  it('accepte une Fiche de chaque sorte, avec les rubriques de sa Gamme', () => {
    const doc = docOf({
      'socle/fondations/rayon.md': sheetOf('nom: Rayon\nstatut: Brouillon', FOUNDATION),
      'outils/composants/bouton.md': sheetOf('nom: Bouton\nstatut: Spécifiée', TOOLS_COMPONENT, {
        Accessibilité: COMPONENT_ACCESSIBILITY,
      }),
      'publication/composants/bandes.md': sheetOf(
        'nom: Bandes\nstatut: Brouillon',
        PUBLICATION_COMPONENT,
      ),
      'socle/_gabarits/fiche-fondation.md': sheetOf('nom: Nom\nstatut: Brouillon', FOUNDATION, {
        Rôle: '',
      }),
    })
    expect(checkSections(doc)).toEqual([])
  })

  it('l’onglet Accessibilité est une rubrique de chaque sorte de Fiche (récit 29)', () => {
    for (const part of Object.values(SECTIONS))
      for (const sheetSections of Object.values(part))
        expect(sheetSections).toContain('Accessibilité')
  })

  it('refuse une rubrique d’une autre Gamme : « Rendus » n’est pas dans une Fiche des Outils', () => {
    const doc = docOf({
      'outils/composants/bouton.md': sheetOf(
        'nom: Bouton\nstatut: Brouillon',
        PUBLICATION_COMPONENT,
      ),
    })
    expect(checkSections(doc)).toEqual([
      'outils/composants/bouton.md : rubrique n° 4 « Rendus » au lieu de « États »',
    ])
  })

  it('refuse un statut inconnu, une rubrique absente ou en trop', () => {
    const doc = docOf({
      'socle/fondations/a.md': sheetOf('nom: A\nstatut: Validée', FOUNDATION),
      'socle/fondations/b.md': sheetOf('nom: B\nstatut: Brouillon', FOUNDATION.slice(0, 5)),
      'socle/fondations/c.md': sheetOf('nom: C\nstatut: Brouillon', [...FOUNDATION, 'Notes']),
      'socle/fondations/d.md': '# Sans en-tête\n',
    })
    expect(checkSections(doc)).toEqual([
      'socle/fondations/a.md : statut « Validée » inconnu (Brouillon, Spécifiée, Prête ou Dépréciée)',
      'socle/fondations/b.md : rubrique « Jetons » absente',
      'socle/fondations/c.md : rubrique « Notes » en trop après « Jetons »',
      'socle/fondations/d.md : front-matter absent',
    ])
  })

  it('accepte une rubrique « Migration », facultative et en dernier (spec #78, récit 24)', () => {
    const doc = docOf({
      'socle/fondations/a.md': sheetOf('nom: A\nstatut: Spécifiée', [...FOUNDATION, 'Migration'], {
        Accessibilité: ACCESSIBILITY,
      }),
      'outils/composants/b.md': sheetOf('nom: B\nstatut: Brouillon', [
        ...TOOLS_COMPONENT,
        'Migration',
      ]),
    })
    expect(checkSections(doc)).toEqual([])
  })

  it('refuse une « Migration » ailleurs qu’en dernier, ou vide dans une Fiche Spécifiée', () => {
    const doc = docOf({
      'socle/fondations/a.md': sheetOf('nom: A\nstatut: Brouillon', ['Migration', ...FOUNDATION]),
      'socle/fondations/b.md': sheetOf('nom: B\nstatut: Brouillon', [
        ...FOUNDATION,
        'Migration',
        'Notes',
      ]),
      'socle/fondations/c.md': sheetOf('nom: C\nstatut: Spécifiée', [...FOUNDATION, 'Migration'], {
        Accessibilité: ACCESSIBILITY,
        Migration: '',
      }),
    })
    expect(checkSections(doc)).toEqual([
      'socle/fondations/a.md : rubrique n° 1 « Migration » au lieu de « Rôle »',
      'socle/fondations/b.md : rubrique « Notes » en trop après « Migration »',
      'socle/fondations/c.md : rubrique « Migration » vide alors que la Fiche est Spécifiée',
    ])
  })

  it('une Fiche Spécifiée ou Prête a toutes ses rubriques remplies, pas une Brouillon', () => {
    const doc = docOf({
      'socle/fondations/a.md': sheetOf('nom: A\nstatut: Brouillon', FOUNDATION, { Jetons: '' }),
      'socle/fondations/b.md': sheetOf('nom: B\nstatut: Prête', FOUNDATION, {
        Jetons: '<!-- rien -->',
        Accessibilité: ACCESSIBILITY,
      }),
    })
    expect(checkSections(doc)).toEqual([
      'socle/fondations/b.md : rubrique « Jetons » vide alors que la Fiche est Prête',
    ])
  })

  it('une Fiche Spécifiée ou Prête cite ses critères RGAA ; une Fiche de Composant mesure ses contrastes par état (récit 29)', () => {
    const doc = docOf({
      'socle/fondations/a.md': sheetOf('nom: A\nstatut: Brouillon', FOUNDATION),
      'socle/fondations/b.md': sheetOf('nom: B\nstatut: Spécifiée', FOUNDATION),
      'outils/composants/bouton.md': sheetOf('nom: Bouton\nstatut: Prête', TOOLS_COMPONENT, {
        Accessibilité: ACCESSIBILITY,
      }),
      'outils/composants/champ.md': sheetOf('nom: Champ\nstatut: Prête', TOOLS_COMPONENT, {
        Accessibilité: COMPONENT_ACCESSIBILITY,
      }),
    })
    expect(checkSections(doc)).toEqual([
      'outils/composants/bouton.md : Accessibilité sans tableau de contrastes par état (colonnes Jeton, État, Sur et Seuil, entre balises jetons)',
      'socle/fondations/b.md : Accessibilité sans ligne « **Critères RGAA** » qui cite au moins un critère (3.2)',
    ])
  })

  it('exige les gabarits de la doc', () => {
    expect(checkSections(docOf({}), { gabaritsExiges: true })).toEqual([
      'socle/_gabarits/fiche-fondation.md : gabarit absent',
      'outils/_gabarits/fiche-composant.md : gabarit absent',
      'outils/_gabarits/fiche-modele.md : gabarit absent',
      'publication/_gabarits/fiche-composant.md : gabarit absent',
      'publication/_gabarits/fiche-modele.md : gabarit absent',
    ])
  })
})
