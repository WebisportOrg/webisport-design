// Bien démarrer (récits 53 à 56) : deux questions, puis les cinq tâches. Néo y guide, et n'apparaît comme
// guide nulle part ailleurs dans le site (ADR 0017) ; jamais en tête de la page (`neo-placement`).
import neo from '@webisport/design/identite/neo-membres-bleu-nuit.svg'
import type { Metadata } from 'next'
import { PageSection, PageTitle, ReadingPage } from '../../components/reading-page.tsx'
import { TASKS } from '../../lib/data.ts'
import { VERSION } from '../../lib/sheet.ts'

export const metadata: Metadata = { title: 'Bien démarrer' }

const SECTIONS = {
  know: { anchor: 'deux-choses-a-savoir', title: 'Deux choses à savoir' },
  task: { anchor: 'quelle-est-votre-tache', title: 'Quelle est votre tâche ?' },
}

export default function Start() {
  return (
    <ReadingPage
      current="/bien-demarrer/"
      toc={Object.values(SECTIONS).map((s) => [s.anchor, s.title])}
      head={
        <PageTitle
          title="Bien démarrer"
          summary={`Partez de ce que vous venez faire. Chaque tâche donne ses étapes et ses commandes, à la version ${VERSION} que ce site décrit.`}
        />
      }
    >
      <PageSection section={SECTIONS.know}>
        <dl className="site-facts">
          <div>
            <dt>La Gamme</dt>
            <dd>
              Ce que vous faites sert à travailler ? Il est des <a href="/outils/">Outils</a>. On le
              lit ou on le regarde ? Il est de la <a href="/publication/">Publication</a>. Le{' '}
              <a href="/socle/">Socle</a> vaut pour les deux.
            </dd>
          </div>
          <div>
            <dt>L’identité</dt>
            <dd>
              Un écran porte celle de Webisport ou celle d’un Club, jamais les deux. Un Club n’y met
              que deux couleurs et son Écusson : le <a href="/themes-de-club/">Thème résolu</a> fait
              le reste.
            </dd>
          </div>
        </dl>
      </PageSection>
      <PageSection section={SECTIONS.task}>
        <div className="start">
          <img src={neo.src} alt="Néo, le guide de Webisport" width={144} height={174} />
          <ul className="site-links">
            {TASKS.map(({ slug, address, name, when }) => (
              <li key={slug}>
                <a href={address}>{name}</a>
                <p>{when}</p>
              </li>
            ))}
          </ul>
        </div>
      </PageSection>
    </ReadingPage>
  )
}
