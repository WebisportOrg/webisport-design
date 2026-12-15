import { describe, expect, it } from 'vitest'
import { docOf } from './essai.ts'
import { checkBoundary } from './frontiere.ts'

const table = (family: string, header: string, lines: string[]) =>
  `<!-- jetons:debut ${family} -->\n| ${header} |\n|---|---|\n${lines.join('\n')}\n<!-- jetons:fin -->\n`

describe('frontiere : le Socle et les Gammes, lus dans le chemin', () => {
  it('accepte une doc bien rangée', () => {
    const doc = docOf({
      'README.md': '# Le design system\n\n[Socle](socle/README.md)\n',
      'socle/README.md': '# Socle\n',
      'socle/regles.md': '# Règles\n',
      'socle/fondations/couleur.md': table('neutres', 'Jeton | Valeur', [
        '| `color.neutral.0` | x |',
      ]),
      'outils/inventaire.md': '# Inventaire\n',
      'outils/composants/bouton.md': 'Voir [Couleur](../../socle/fondations/couleur.md).\n',
      'publication/fondations/couleur.md': table('roles', 'Jeton | Valeur', ['| `chrome` | x |']),
    })
    expect(checkBoundary(doc)).toEqual([])
  })

  it('le Socle n’a ni Composant, ni Modèle, ni inventaire', () => {
    const doc = docOf({
      'socle/composants/bouton.md': '# Bouton\n',
      'socle/modeles/liste.md': '# Liste\n',
      'socle/inventaire.md': '# Inventaire\n',
    })
    expect(checkBoundary(doc)).toEqual([
      'socle/composants/bouton.md : le Socle n’a aucun Composant : la Fiche va dans outils/ ou publication/ (une Fiche par Gamme)',
      'socle/inventaire.md : le Socle n’a pas d’inventaire : chaque Gamme a le sien',
      'socle/modeles/liste.md : le Socle n’a aucun Modèle : la Fiche va dans outils/ ou publication/ (une Fiche par Gamme)',
    ])
  })

  it('tout fichier vit dans socle/, outils/ ou publication/, sauf le README', () => {
    const doc = docOf({
      'fondations/couleur.md': '# Couleur\n',
      'outils/divers/note.md': '# Note\n',
    })
    expect(checkBoundary(doc)).toEqual([
      'fondations/couleur.md : hors de socle/, outils/ et publication/ : la frontière se lit dans le chemin',
      'outils/divers/note.md : dossier « divers » inconnu (fondations, composants, modeles, _gabarits)',
    ])
  })

  it('une valeur brute ne vit que dans le Socle', () => {
    const doc = docOf({
      'outils/fondations/couleur.md': table('roles', 'Jeton | Valeur', [
        '| `color.webisport.red` | x |',
      ]),
    })
    expect(checkBoundary(doc)).toEqual([
      'outils/fondations/couleur.md:4 : `color.webisport.red` est une valeur brute : elle vit dans le Socle, une Gamme ne nomme que ses rôles',
    ])
  })

  it('les liens ne franchissent pas la frontière : le Socle ne lie aucune Gamme, ni une Gamme l’autre', () => {
    const doc = docOf({
      'socle/fondations/couleur.md': '[Bouton](../../outils/composants/bouton.md)\n',
      'publication/regles.md': 'Voir [Statut](../outils/composants/statut.md#usage).\n',
    })
    expect(checkBoundary(doc)).toEqual([
      'publication/regles.md:1 : lien vers outils/ : la Gamme Publication ne lie que le Socle et elle-même',
      'socle/fondations/couleur.md:1 : lien vers outils/ : le Socle ne lie aucune Gamme',
    ])
  })
})
