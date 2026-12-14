// Les tests de la doc, sur la doc du dépôt (point de test n° 4 de la spec #15). Chaque vérification
// est jugée sur des docs d'essai dans son propre fichier de test ; ici, la vraie doc doit les
// passer toutes.
import { describe, expect, it } from 'vitest'
import { FICHES_A_VENIR } from './a-venir.ts'
import { lireDoc, PARTIES } from './doc.ts'
import { verifierFloorRecopie } from './floor.ts'
import { verifierFrontiere } from './frontiere.ts'
import { verifierInventaires } from './inventaires.ts'
import { verifierParite } from './parite.ts'
import { verifierRegles } from './regles.ts'
import { verifierReglesDesFiches } from './regles-des-fiches.ts'
import { verifierRubriques } from './rubriques.ts'
import { verifierSkill } from './skill.ts'
import { verifierValeurs } from './valeurs.ts'

const doc = lireDoc()

/** Les Fiches du premier lot du Socle (récit 30, ADR 0011), écrites au ticket #18. */
const PREMIER_LOT = [
  'couleur',
  'typographie',
  'ecusson',
  'regles',
  'accessibilite',
  'redaction',
  'signatures',
]

describe('la doc du dépôt', () => {
  it('existe, rangée en socle/, outils/ et publication/, chacun avec son regles.md', () => {
    for (const partie of PARTIES)
      expect(doc.fichiers.has(`${partie}/regles.md`), `${partie}/regles.md`).toBe(true)
  })
  it('les deux inventaires écrits à la main y sont rattachés', () => {
    expect(doc.fichiers.has('outils/inventaire.md')).toBe(true)
    expect(doc.fichiers.has('publication/inventaire.md')).toBe(true)
  })
  it('frontière Socle / Gamme, lue dans le chemin', () => {
    expect(verifierFrontiere(doc)).toEqual([])
  })
  it('Fiches et gabarits : rubriques et statuts', () => {
    expect(verifierRubriques(doc, { gabaritsExiges: true })).toEqual([])
  })
  it('identifiants uniques dans les trois regles.md, niveaux et vérificateurs connus', () => {
    expect(verifierRegles(doc)).toEqual([])
  })
  it('les sept Fiches du premier lot du Socle existent', () => {
    const absentes = PREMIER_LOT.filter((n) => !doc.fichiers.has(`socle/fondations/${n}.md`))
    expect(absentes).toEqual([])
  })
  it('les règles écrites dans les Fiches citent leur règle, au même niveau', () => {
    expect(verifierReglesDesFiches(doc)).toEqual([])
  })
  it('les tableaux de jetons vivent entre balises', () => {
    expect(verifierValeurs(doc)).toEqual([])
  })
  it('inventaires et Fiches d’accord', () => {
    expect(verifierInventaires(doc, FICHES_A_VENIR)).toEqual([])
  })
  it('chaque règle lint a sa règle ast-grep, et l’inverse (ADR 0008)', () => {
    expect(verifierParite(doc)).toEqual([])
  })
  it('le Floor du Socle et des deux Gammes est recopié tel quel dans le skill', () => {
    expect(verifierFloorRecopie(doc)).toEqual([])
  })
  it('le skill design-system est à la version du paquet, et dit ce qu’il doit dire', () => {
    expect(verifierSkill(doc)).toEqual([])
  })
})
