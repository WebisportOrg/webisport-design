// La liste des termes « _Avoid_ » (récit 60) : tirée de `webisport-context/GLOSSARY.md`, jamais
// recopiée. La règle qui la juge est sous le test de dérive ; ici, l'extraction, et l'accord de
// `vocabulaire/avoid.json` avec GLOSSARY.md au commit qu'il épingle, quand le dépôt voisin est là.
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

const REPO = join(import.meta.dirname, '..')

const CONTEXT = `# Contexte fictif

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

describe('vocabulaire : la liste tirée de GLOSSARY.md', () => {
  const list = extractAvoid(CONTEXT, 'abc1234')

  it('garde chaque terme, le terme à dire et sa précision', () => {
    expect(list.terms.map((t) => [t.avoid, t.use, t.qualifier])).toEqual([
      ['tuteur', 'Parent', undefined],
      ['responsable légal', 'Parent', 'in product copy'],
      ['ranking', 'Classement', undefined],
      ['tableau', 'Classement', undefined],
      ['match', 'Rencontre', 'for a Plateau Game'],
    ])
  })

  it('laisse à la relecture un terme borné à un contexte', () => {
    expect(list.terms.filter((t) => !t.lint).map((t) => t.avoid)).toEqual(['match'])
  })

  it('ne signale pas une expression du vocabulaire qui contient le terme', () => {
    expect(list.terms.find((t) => t.avoid === 'tableau')?.except).toEqual(['tableau de bord'])
  })

  it('laisse le site web d’un Club : « site » n’est borné qu’au rassemblement (#27, #31)', () => {
    const site = extractAvoid(
      "### Plateau (Plateau)\n\nUn rassemblement.\n_Avoid_: site (for the gathering; a Club's website stays « site »)\n",
      'abc',
    )
    expect(site.terms[0]?.lint).toBe(false)
  })

  it('ne signale pas la politique de confidentialité, un document légal (#31)', () => {
    const portee = extractAvoid(
      '### Article Scope (Portée)\n\nQui lit.\n_Avoid_: confidentialité\n',
      'abc',
    )
    expect(portee.terms[0]?.lint).toBe(true)
    expect(portee.terms[0]?.except).toEqual([
      'politique de confidentialité',
      'politiques de confidentialité',
    ])
  })

  it('porte sa provenance : dépôt, commit et empreinte du fichier lu', () => {
    expect(list.source).toEqual({
      repository: 'WebisportOrg/webisport-context',
      path: 'GLOSSARY.md',
      commit: 'abc1234',
      sha256: expect.stringMatching(/^[0-9a-f]{64}$/),
    })
  })
})

const neighbor = join(REPO, CONTEXT_CHECKOUT)
const pinned = JSON.parse(readFileSync(join(REPO, AVOID_LIST), 'utf8')) as {
  source: { commit: string }
}
const readValue = existsSync(neighbor) ? readContext(neighbor, pinned.source.commit) : undefined

describe('vocabulaire : la copie épinglée', () => {
  // En CI, le dépôt voisin (privé) n'est pas là : la règle reste tenue par le test de dérive, depuis
  // la liste épinglée. Sur un poste qui a l'espace de travail, la liste est régénérée et comparée.
  it.skipIf(readValue === undefined)(
    'est exactement la liste tirée de GLOSSARY.md au commit épinglé (lancer pnpm vocabulaire)',
    () => {
      const expectedValue = avoidJson(extractAvoid(readValue?.texte ?? '', readValue?.commit ?? ''))
      expect(readFileSync(join(REPO, AVOID_LIST), 'utf8')).toBe(expectedValue)
    },
  )
})
