// Les tests de la doc, sur la doc du dépôt (point de test n° 4 de la spec #15). Chaque vérification
// est jugée sur des docs d'essai dans son propre fichier de test ; ici, la vraie doc doit les
// passer toutes.
import { describe, expect, it } from 'vitest'
import { FICHES_A_VENIR } from './a-venir.ts'
import { lireDoc, PARTIES } from './doc.ts'
import { verifierFrontiere } from './frontiere.ts'
import { verifierInventaires } from './inventaires.ts'
import { verifierRegles } from './regles.ts'
import { verifierRubriques } from './rubriques.ts'

const doc = lireDoc()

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
  it('inventaires et Fiches d’accord', () => {
    expect(verifierInventaires(doc, FICHES_A_VENIR)).toEqual([])
  })
})
