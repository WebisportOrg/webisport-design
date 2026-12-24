// Les tests de la doc, sur la doc du dépôt (point de test n° 4 de la spec #15). Chaque vérification
// est jugée sur des docs d'essai dans son propre fichier de test ; ici, la vraie doc doit les
// passer toutes.
import { describe, expect, it } from 'vitest'
import { UPCOMING_SHEETS } from './a-venir.ts'
import { PARTS, readDoc } from './doc.ts'
import { checkExamples } from './exemples.ts'
import { checkFloorCopy } from './floor.ts'
import { checkBoundary } from './frontiere.ts'
import { checkInventories } from './inventaires.ts'
import { checkParity } from './parite.ts'
import { checkRules } from './regles.ts'
import { checkSheetRules } from './regles-des-fiches.ts'
import { checkSections } from './rubriques.ts'
import { checkSkill } from './skill.ts'
import { checkValues } from './valeurs.ts'

const doc = readDoc()

/** Les Fiches du premier lot du Socle (récit 30, ADR 0011), écrites au ticket #18. */
const FIRST_BATCH = [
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
    for (const part of PARTS)
      expect(doc.fichiers.has(`${part}/regles.md`), `${part}/regles.md`).toBe(true)
  })
  it('les deux inventaires écrits à la main y sont rattachés', () => {
    expect(doc.fichiers.has('outils/inventaire.md')).toBe(true)
    expect(doc.fichiers.has('publication/inventaire.md')).toBe(true)
  })
  it('frontière Socle / Gamme, lue dans le chemin', () => {
    expect(checkBoundary(doc)).toEqual([])
  })
  it('Fiches et gabarits : rubriques et statuts', () => {
    expect(checkSections(doc, { gabaritsExiges: true })).toEqual([])
  })
  it('chaque Composant et chaque Modèle a ses exemples, ou attend les siens (docs/agents/exemples.md)', () => {
    expect(checkExamples(doc)).toEqual([])
  })
  it('identifiants uniques dans les trois regles.md, niveaux et vérificateurs connus', () => {
    expect(checkRules(doc)).toEqual([])
  })
  it('les sept Fiches du premier lot du Socle existent', () => {
    const missingOnes = FIRST_BATCH.filter((n) => !doc.fichiers.has(`socle/fondations/${n}.md`))
    expect(missingOnes).toEqual([])
  })
  it('les règles écrites dans les Fiches citent leur règle, au même niveau', () => {
    expect(checkSheetRules(doc)).toEqual([])
  })
  it('les tableaux de jetons vivent entre balises', () => {
    expect(checkValues(doc)).toEqual([])
  })
  it('inventaires et Fiches d’accord', () => {
    expect(checkInventories(doc, UPCOMING_SHEETS)).toEqual([])
  })
  it('chaque règle lint a sa règle ast-grep, et l’inverse (ADR 0008)', () => {
    expect(checkParity(doc)).toEqual([])
  })
  it('le Floor du Socle et des deux Gammes est recopié tel quel dans le skill', () => {
    expect(checkFloorCopy(doc)).toEqual([])
  })
  it('le skill design-system est à la version du paquet, et dit ce qu’il doit dire', () => {
    expect(checkSkill(doc)).toEqual([])
  })
})
