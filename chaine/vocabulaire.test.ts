// La liste des termes « _Avoid_ » (récit 60) : tirée de `webisport-context/CONTEXT.md`, jamais
// recopiée. La règle qui la juge est sous le test de dérive ; ici, l'extraction, et l'accord de
// `vocabulaire/avoid.json` avec CONTEXT.md au commit qu'il épingle, quand le dépôt voisin est là.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  AVOID_LIST,
  avoidJson,
  CONTEXT_CHECKOUT,
  extractAvoid,
  readContext,
} from './vocabulaire.ts'

const DEPOT = join(import.meta.dirname, '..')

const CONTEXTE = `# Contexte fictif

### Guardian (Parent)

Un adulte.
_Avoid_: tuteur, responsable légal (in product copy)

### Standings (Classement)

Le classement.
_Avoid_: ranking, tableau

### Plateau Game (Rencontre)

Une rencontre.
_Avoid_: match (for a Plateau Game), tuteur
`

describe('vocabulaire : la liste tirée de CONTEXT.md', () => {
  const liste = extractAvoid(CONTEXTE, 'abc1234')

  it('garde chaque terme, le terme à dire et sa précision', () => {
    expect(liste.terms.map((t) => [t.avoid, t.use, t.qualifier])).toEqual([
      ['tuteur', 'Parent', undefined],
      ['responsable légal', 'Parent', 'in product copy'],
      ['ranking', 'Classement', undefined],
      ['tableau', 'Classement', undefined],
      ['match', 'Rencontre', 'for a Plateau Game'],
    ])
  })

  it('laisse à la relecture un terme borné à un contexte', () => {
    expect(liste.terms.filter((t) => !t.lint).map((t) => t.avoid)).toEqual(['match'])
  })

  it('ne signale pas une expression du vocabulaire qui contient le terme', () => {
    expect(liste.terms.find((t) => t.avoid === 'tableau')?.except).toEqual(['tableau de bord'])
  })

  it('porte sa provenance : dépôt, commit et empreinte du fichier lu', () => {
    expect(liste.source).toEqual({
      repository: 'WebisportOrg/webisport-context',
      path: 'CONTEXT.md',
      commit: 'abc1234',
      sha256: expect.stringMatching(/^[0-9a-f]{64}$/),
    })
  })
})

const voisin = join(DEPOT, CONTEXT_CHECKOUT)
const epinglee = JSON.parse(readFileSync(join(DEPOT, AVOID_LIST), 'utf8')) as {
  source: { commit: string }
}
const lu = existsSync(voisin) ? readContext(voisin, epinglee.source.commit) : undefined

describe('vocabulaire : la copie épinglée', () => {
  // En CI, le dépôt voisin (privé) n'est pas là : la règle reste tenue par le test de dérive, depuis
  // la liste épinglée. Sur un poste qui a l'espace de travail, la liste est régénérée et comparée.
  it.skipIf(lu === undefined)(
    'est exactement la liste tirée de CONTEXT.md au commit épinglé (lancer pnpm vocabulaire)',
    () => {
      const attendue = avoidJson(extractAvoid(lu?.texte ?? '', lu?.commit ?? ''))
      expect(readFileSync(join(DEPOT, AVOID_LIST), 'utf8')).toBe(attendue)
    },
  )
})
