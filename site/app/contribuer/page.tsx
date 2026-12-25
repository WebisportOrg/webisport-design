// Contribuer (récit 57), écrit pour une personne d'après l'ADR 0003 et la Fiche Règles : quand un besoin
// devient un Composant, comment une Fiche avance, ce que les règles bloquent, et comment lancer le dépôt.
import type { Metadata } from 'next'
import { LEVELS_ADDRESS, LevelTag } from '../../components/blocks.tsx'
import { PageSection, PageTitle, ReadingPage } from '../../components/reading-page.tsx'
import { Status } from '../../components/status.tsx'
import { Command } from '../../components/writing.tsx'
import { term } from '../../lib/data.ts'
import { GITHUB, type Level, REPOSITORY } from '../../lib/sheet.ts'

export const metadata: Metadata = { title: 'Contribuer' }

const SECTIONS = {
  second: { anchor: 'la-regle-du-deuxieme-support', title: 'La règle du deuxième Support' },
  statuses: { anchor: 'les-statuts-d-une-fiche', title: 'Les statuts d’une Fiche' },
  cycle: { anchor: 'proposer-un-composant', title: 'Proposer un Composant' },
  levels: { anchor: 'ce-que-les-regles-bloquent', title: 'Ce que les règles bloquent' },
  waiver: { anchor: 'la-levee', title: 'La Levée' },
  repository: { anchor: 'dans-le-depot', title: 'Dans le dépôt' },
}

const STATUSES: [string, string][] = [
  [
    'Brouillon',
    'La Fiche s’écrit encore, et ses valeurs peuvent changer. Ne bâtissez rien dessus.',
  ],
  [
    'Spécifiée',
    'La Fiche est complète : ses rubriques sont remplies et ses valeurs tranchées. Le code peut commencer, ou manquer encore.',
  ],
  [
    'Prête',
    'Le Composant est éprouvé dans un Support, lecteur d’écran compris. Il s’emploie tel quel.',
  ],
  ['Dépréciée', 'La Fiche nomme sa remplaçante, et tout nouvel emploi est refusé.'],
]

const LEVELS: Level[] = ['Floor', 'Reflex', 'Finish']

export default function Contribute() {
  return (
    <ReadingPage
      current="/contribuer/"
      toc={Object.values(SECTIONS).map((s) => [s.anchor, s.title])}
      head={
        <PageTitle
          title="Contribuer"
          summary="Le design system grandit à partir de ce que les Supports demandent vraiment. Voici quand proposer un Composant, comment une Fiche avance, et comment faire une exception."
        />
      }
    >
      <PageSection section={SECTIONS.second}>
        <p className="site-text">
          Un besoin que le design system ne couvre pas se code d’abord dans le Support qui l’a, avec
          les rôles existants. Il devient un Composant quand <strong>un deuxième Support</strong> de
          la même Gamme en a besoin : pas un deuxième écran du même.
        </p>
        <ul className="site-bullets">
          <li>
            Les apps Flutter partagent un code : elles comptent ensemble pour un seul Support.
            Chaque forme de contenu du Studio, vidéo ou présentation, en compte un.
          </li>
          <li>
            Le code partagé suit la même règle, plateforme par plateforme. Le paquet ne livre donc
            aucun Composant React ni widget Flutter aujourd’hui.
          </li>
          <li>
            Une seule exception : un Composant propre à Webigestion a sa Fiche dès le premier écran,
            parce que Webigestion ne code rien sans Fiche Spécifiée.
          </li>
        </ul>
      </PageSection>

      <PageSection section={SECTIONS.statuses}>
        <dl className="site-facts">
          {STATUSES.map(([status, text]) => (
            <div key={status}>
              <dt>
                <Status status={status} />
              </dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </PageSection>

      <PageSection section={SECTIONS.cycle}>
        <ol className="site-bullets">
          <li>
            <strong>Ouvrez une issue</strong> sur <a href={`${REPOSITORY}/issues`}>le dépôt</a> : le
            besoin, les deux Supports qui l’ont, et une capture à données fictives. Le dépôt est
            public : ni donnée, ni couleur, ni écran d’un vrai Club.
          </li>
          <li>
            <strong>Écrivez la Fiche</strong> au statut Brouillon, depuis le gabarit de sa Gamme (
            <a href={`${GITHUB}docs/design-system/outils/_gabarits/fiche-composant.md`}>
              celui d’un Composant des Outils
            </a>
            ), et ajoutez sa ligne à l’inventaire.
          </li>
          <li>
            <strong>Illustrez-la</strong> : chaque variante et chaque état ont leur exemple, dans la
            même PR. <a href={`${GITHUB}docs/agents/exemples.md`}>La recette des exemples</a> dit
            comment.
          </li>
          <li>
            <strong>Faites trancher les valeurs</strong>. Quand rien ne reste ouvert, la Fiche passe
            Spécifiée, et les Supports peuvent coder.
          </li>
          <li>
            <strong>Éprouvez-la</strong> dans un Support, au clavier et au lecteur d’écran. Elle
            passe Prête.
          </li>
        </ol>
        <p className="site-text">
          Une correction suit le même chemin, en plus court : la Fiche, son exemple et ses jetons
          changent ensemble. Changer une Signature demande en plus{' '}
          <a href={`${GITHUB}docs/adr/0001-personnalite-et-signatures.md`}>une décision écrite</a>.
        </p>
      </PageSection>

      <PageSection section={SECTIONS.levels}>
        <p className="site-text">Chaque règle porte un niveau, qui dit jusqu’où elle va.</p>
        <dl className="site-facts">
          {LEVELS.map((level) => (
            <div key={level}>
              <dt>
                <LevelTag level={level} />
              </dt>
              <dd dangerouslySetInnerHTML={{ __html: term(level)?.definition ?? '' }} />
            </div>
          ))}
        </dl>
        <p className="site-text">
          La Fiche <a href={LEVELS_ADDRESS}>Règles</a> dit comment un niveau se choisit et qui
          vérifie quoi. Les infractions d’avant la règle sont comptées par{' '}
          <strong>le Cliquet</strong>, qui ne peut que baisser.
        </p>
      </PageSection>

      <PageSection section={SECTIONS.waiver}>
        <p className="site-text">
          Une règle Reflex a de vraies exceptions. La Levée les écrit à côté du code, avec sa
          raison : au moins 24 caractères, propres à cet endroit. Une règle Floor n’en admet
          jamais : si elle bloque, arrêtez-vous et signalez-le. Seul le tutoiement de{' '}
          <a href="/outils/assistant/">l’Assistant</a> a son exception, dite dans sa Fiche.
        </p>
        <Command
          code={`/* ast-grep-ignore: hardcoded-spacing — l’image du plan est calée au pixel sur sa légende */
.plan { padding-top: 13px; }`}
          label="une Levée dans une feuille CSS"
        />
      </PageSection>

      <PageSection section={SECTIONS.repository}>
        <p className="site-text">
          Le guide du dépôt dit quels outils installer. Ensuite, la première commande installe le
          reste, la deuxième ouvre ce site en développement, la troisième réécrit les sorties après
          un changement de jeton ou de Fiche, et la dernière dit si la PR est prête.
        </p>
        <Command
          code={`pnpm install
pnpm site
pnpm design:tokens
pnpm verifier`}
          label="travailler dans le dépôt"
        />
        <p className="site-text">
          Le reste est dans <a href={`${GITHUB}AGENTS.md`}>le guide du dépôt</a>, et les mots justes
          dans <a href="/glossaire/">le Glossaire</a>.
        </p>
      </PageSection>
    </ReadingPage>
  )
}
