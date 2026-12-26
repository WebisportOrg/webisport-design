import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { tagInk } from './index.ts'

const { tagInk: cases } = JSON.parse(
  readFileSync(join(import.meta.dirname, '../../etiquette/vecteurs.json'), 'utf8'),
) as { tagInk: { color: string; ink: string; why: string }[] }

describe('l’encre d’une Étiquette à la couleur du Club (Fiche Étiquette)', () => {
  for (const { color, ink, why } of cases)
    it(`${color} → ${ink} : ${why}`, () => expect(tagInk(color)).toBe(ink))

  it('est celle que montre l’exemple de la Fiche', () => {
    const sectors = JSON.parse(
      readFileSync(
        join(import.meta.dirname, '../../../../site/examples/outils/etiquette.json'),
        'utf8',
      ),
    ) as { color: string; ink: string }[]
    for (const { color, ink } of sectors) expect(tagInk(color)).toBe(ink)
  })

  it('refuse une couleur illisible : l’Étiquette reste alors neutre', () => {
    for (const color of ['', 'rouge', '#fff', '#12345g'])
      expect(() => tagInk(color)).toThrow(TypeError)
  })
})
