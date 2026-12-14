import { describe, expect, it } from 'vitest'
import { RUBRIQUES } from './doc.ts'
import { docDe, ficheDe } from './essai.ts'
import { verifierInventaires } from './inventaires.ts'

const OUTILS = [
  '## P1',
  '',
  '| Rang | Couche | Nom | Identifiant | Plateformes | Priorité | Thème | Remplace |',
  '|---|---|---|---|---|---|---|---|',
  '| 1 | Composant | Bouton | `Button` | flutter, php, react | P1 | chrome | `WhiteButton` |',
  '| 1 | Composant | Case à cocher | `Checkbox` | flutter, php | P1 | dérivé | Les cases brutes. |',
  '| 7 | Modèle | Enveloppe | — | — | P1 | chrome | `WSScaffold` |',
  '',
  '## P2',
  '',
  '| Couche | Nom | Identifiant | Plateformes | Priorité | Thème | Remplace |',
  '|---|---|---|---|---|---|---|',
  '| Composant | Lien | `Link` | flutter, php, react | P2 | dérivé | Les liens. |',
].join('\n')

const PUBLICATION = [
  '| Rang | Couche | Nom | Identifiant | Plateformes | Priorité | Thème | Remplace |',
  '|---|---|---|---|---|---|---|---|',
  '| 1 | Composant | Bandes | `Bands` | php, remotion, html | P1 | chrome, accent | `.stripe` |',
].join('\n')

const bouton = (
  enTete = 'identifiant: [Button]\nplateformes: [flutter, php, react]\ntheme: chrome',
) => ficheDe(`nom: Bouton\nstatut: Brouillon\n${enTete}`, RUBRIQUES.outils.composant ?? [])

const vide = { outils: [], publication: [] }

describe('inventaires : chaque Fiche suit sa ligne d’inventaire (récit 35)', () => {
  it('passe sans inventaire ni Fiche', () => {
    expect(verifierInventaires(docDe({}), vide)).toEqual([])
  })

  it('accepte des Fiches qui suivent l’inventaire, et les P1 à venir', () => {
    const doc = docDe({
      'outils/inventaire.md': OUTILS,
      'outils/composants/bouton.md': bouton(),
      'publication/inventaire.md': PUBLICATION,
      'publication/composants/bandes.md': ficheDe(
        'nom: Bandes\nstatut: Brouillon\nidentifiant: [Bands]\nplateformes: [php, remotion, html]\ntheme: [chrome, accent]',
        RUBRIQUES.publication.composant ?? [],
      ),
    })
    expect(
      verifierInventaires(doc, { outils: ['Case à cocher', 'Enveloppe'], publication: [] }),
    ).toEqual([])
  })

  it('une P1 sans Fiche ni place dans FICHES_A_VENIR, et une entrée à venir déjà écrite', () => {
    const doc = docDe({ 'outils/inventaire.md': OUTILS, 'outils/composants/bouton.md': bouton() })
    expect(verifierInventaires(doc, { outils: ['Bouton'], publication: [] })).toEqual([
      'outils/inventaire.md:6 : « Case à cocher » est P1 mais outils/composants/case-a-cocher.md n’existe pas',
      'outils/inventaire.md:7 : « Enveloppe » est P1 mais outils/modeles/enveloppe.md n’existe pas',
      'outils/composants/bouton.md : la Fiche existe, retirer « Bouton » de FICHES_A_VENIR.outils (coherence/a-venir.ts)',
    ])
  })

  it('un en-tête qui ne suit pas sa ligne, une Fiche hors inventaire ou d’une P2', () => {
    const doc = docDe({
      'outils/inventaire.md': OUTILS,
      'outils/composants/bouton.md': bouton(
        'identifiant: [Btn]\nplateformes: [react]\ntheme: accent',
      ),
      'outils/composants/lien.md': ficheDe('nom: Lien\nstatut: Brouillon', []),
      'outils/composants/onglets.md': ficheDe('nom: Onglets\nstatut: Brouillon', []),
    })
    expect(
      verifierInventaires(doc, { outils: ['Case à cocher', 'Enveloppe'], publication: [] }),
    ).toEqual([
      'outils/composants/bouton.md : identifiant « Btn » au lieu de « Button » (outils/inventaire.md:5)',
      'outils/composants/bouton.md : plateformes « react » au lieu de « flutter, php, react » (outils/inventaire.md:5)',
      'outils/composants/bouton.md : thème « accent » au lieu de « chrome » (outils/inventaire.md:5)',
      'outils/composants/lien.md : « Lien » est P2 dans outils/inventaire.md (ligne 13) : pas de Fiche pour une P2 ou une P3',
      'outils/composants/onglets.md : « Onglets » absent de outils/inventaire.md',
    ])
  })

  it('refuse une plateforme ou un thème hors des listes de sa Gamme', () => {
    const doc = docDe({
      'publication/inventaire.md': PUBLICATION.replace(
        'php, remotion, html | P1 | chrome, accent',
        'flutter | P1 | orange',
      ),
    })
    expect(verifierInventaires(doc, { outils: [], publication: ['Bandes'] })).toEqual([
      'publication/inventaire.md:3 : plateforme « flutter » inconnue (php, remotion, html)',
      'publication/inventaire.md:3 : thème « orange » inconnu (chrome, accent, dérivé, —)',
    ])
  })
})
