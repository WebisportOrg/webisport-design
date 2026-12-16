// La règle des deux lettres (#24, #31) : chaque cas de `initiales/vecteurs.json`, et chaque exemple
// des Fiches Portrait et Écusson présent dans ces vecteurs, pour que la doc et le code ne divergent pas.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { clubInitials, personInitials } from './index.ts'

const PACKAGE = join(import.meta.dirname, '..', '..')
const REPO = join(PACKAGE, '..', '..')

interface Vector {
  name: string
  initials: string
}
const vectors = JSON.parse(readFileSync(join(PACKAGE, 'initiales/vecteurs.json'), 'utf8')) as {
  person: Vector[]
  club: Vector[]
}

/** Les exemples « nom » → « initiales » d'une section de Fiche. */
function examples(path: string, from: string, to: string): Vector[] {
  const text = readFileSync(join(REPO, path), 'utf8')
  const section = text.slice(text.indexOf(from), text.indexOf(to, text.indexOf(from)))
  return [...section.matchAll(/« ([^»]+) » → « ([^»]+) »/g)].map(
    ([, name = '', initials = '']) => ({
      name,
      initials,
    }),
  )
}

describe('les deux lettres d’une personne (Fiche Portrait)', () => {
  it.each(vectors.person)('« $name » → « $initials »', ({ name, initials }) => {
    expect(personInitials(name)).toBe(initials)
  })

  it('reprend chaque exemple de la Fiche dans ses vecteurs', () => {
    const fiche = examples(
      'docs/design-system/outils/composants/portrait.md',
      '### Les deux lettres',
      '## Variantes',
    )
    expect(fiche.length).toBeGreaterThan(5)
    expect(vectors.person).toEqual(expect.arrayContaining(fiche))
  })
})

describe('les deux lettres d’un Club (Fondation Écusson)', () => {
  it.each(vectors.club)('« $name » → « $initials »', ({ name, initials }) => {
    expect(clubInitials(name)).toBe(initials)
  })

  it('reprend chaque exemple de la Fondation dans ses vecteurs', () => {
    const fondation = examples(
      'docs/design-system/socle/fondations/ecusson.md',
      '| initiales |',
      '\n',
    )
    expect(fondation.length).toBe(2)
    expect(vectors.club).toEqual(expect.arrayContaining(fondation))
  })
})
