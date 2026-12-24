// « Bien démarrer » (récits 53 à 56) : les cinq tâches pour lesquelles on vient, une par fichier de
// `site/content/bien-demarrer/`, dans l'ordre de leur `rang`. Un fichier se lit comme une Fiche : son
// en-tête, puis une rubrique par étape ; « Ensuite » est la dernière. `{{version}}` y est celle du paquet,
// `{{couleur-1}}` et `{{couleur-2}}` les couleurs d'un Thème de référence.
//
// Chaque commande a été jouée avec le paquet, dans un dossier vide : une commande qui change se rejoue.
// Les Supports sont des dépôts privés : rien ne s'en cite que ce que ce dépôt en dit déjà.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { frontMatter, text } from '../../coherence/doc.ts'
import { readSections, type Section, typeset, VERSION } from './sheet.ts'

export const TASKS_FOLDER = 'site/content/bien-demarrer'

export interface Task {
  slug: string
  address: string
  name: string
  /** À quoi elle se reconnaît, pour choisir sa tâche. */
  when: string
  /** Ce qu'on y gagne, en tête de sa page. */
  summary: string
  /** Sa Gamme, sa direction et son identité, quand le Support les fixe. */
  facts: [string, string][]
  /** Ses étapes, puis « Ensuite ». */
  sections: Section[]
}

const FACTS = [
  ['gamme', 'Gamme'],
  ['direction', 'Direction'],
  ['identite', 'Identité'],
] as const

/** Les tâches du dépôt `repo`, avec les couleurs d'exemple données. */
export function readTasks(repo: string, colors = { color1: '', color2: '' }): Task[] {
  const folder = join(repo, TASKS_FOLDER)
  return readdirSync(folder)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const slug = file.replace(/\.md$/, '')
      const source = readFileSync(join(folder, file), 'utf8')
        .replaceAll('{{version}}', VERSION)
        .replaceAll('{{couleur-1}}', colors.color1)
        .replaceAll('{{couleur-2}}', colors.color2)
      const { champs: fields = {}, corps: body = source } = frontMatter(source) ?? {}
      const field = (name: string) => typeset(text(fields, name) ?? '')
      return {
        rank: Number(text(fields, 'rang')),
        task: {
          slug,
          address: `/bien-demarrer/${slug}/`,
          name: field('nom'),
          when: field('quand'),
          summary: field('resume'),
          facts: FACTS.flatMap(([key, name]): [string, string][] =>
            field(key) ? [[name, field(key)]] : [],
          ),
          sections: readSections(body, `${TASKS_FOLDER}/${file}`),
        },
      }
    })
    .sort((a, b) => a.rank - b.rank)
    .map(({ task }) => task)
}
