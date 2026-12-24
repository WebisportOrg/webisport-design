// Les Principes (récit 52), écrits pour une personne d'après les ADR 0001, 0010 et 0016 : la
// personnalité, les principes, les Signatures, les deux directions, et ce qui n'est qu'à Webisport.
import type { Metadata } from 'next'
import { Identity } from '../../components/foundations/identity.tsx'
import { PageSection, PageTitle, ReadingPage } from '../../components/reading-page.tsx'
import { GITHUB } from '../../lib/sheet.ts'

export const metadata: Metadata = { title: 'Principes' }

const adr = (file: string) => `${GITHUB}docs/adr/${file}.md`

const SECTIONS = {
  personality: { anchor: 'lisible-fiable-fier', title: 'Lisible, fiable, fier' },
  principles: { anchor: 'les-quatre-principes', title: 'Les quatre principes' },
  signatures: { anchor: 'les-signatures', title: 'Les Signatures' },
  directions: { anchor: 'club-house-et-programme', title: 'Club-house et Programme' },
  identity: { anchor: 'le-logo-l-embleme-et-neo', title: 'Le logo, l’Emblème et Néo' },
}

export default function Principles() {
  return (
    <ReadingPage
      current="/principes/"
      toc={Object.values(SECTIONS).map((s) => [s.anchor, s.title])}
      head={
        <PageTitle
          title="Principes"
          summary="Ce que le design system cherche avant toute règle : une personnalité, quatre principes, et des formes qui font reconnaître Webisport sous les couleurs de n’importe quel Club."
        />
      }
    >
      <PageSection section={SECTIONS.personality}>
        <p className="site-text">
          Webisport tient en trois adjectifs, les mêmes pour un écran de match, un formulaire
          d’inscription et une vidéo.
        </p>
        <dl className="site-facts">
          <div>
            <dt>Lisible</dt>
            <dd>On lit l’écran en deux secondes, d’une main, au bord du terrain.</dd>
          </div>
          <div>
            <dt>Fiable</dt>
            <dd>
              L’information est juste. Un chiffre, une fonction ou un avis inventé n’y entre pas.
            </dd>
          </div>
          <div>
            <dt>Fier</dt>
            <dd>L’écran met le Club à l’honneur, comme un programme de match.</dd>
          </div>
        </dl>
      </PageSection>

      <PageSection section={SECTIONS.principles}>
        <dl className="site-facts">
          <div>
            <dt>Le Club d’abord</dt>
            <dd>
              La couleur du Club se voit partout, et Webisport s’efface sur ses Supports : ni logo,
              ni Emblème, seulement « Propulsé par Webisport » à ses places. Toute autre couleur
              désigne un sujet, le même sur chaque écran. Le vert dit l’argent reçu, jamais autre
              chose. Voir <a href="/themes-de-club/">Thèmes de Club</a> et{' '}
              <a href="/socle/couleur/">Couleur</a>.
            </dd>
          </div>
          <div>
            <dt>Lisible au bord du terrain</dt>
            <dd>
              Le contraste AA est un minimum, et ce qui compte vient en tête. Voir{' '}
              <a href="/socle/accessibilite/">Accessibilité</a> et{' '}
              <a href="/socle/hierarchie/">Hiérarchie</a>.
            </dd>
          </div>
          <div>
            <dt>Clair et vivant</dt>
            <dd>
              De l’air, de la couleur et du relief, tant qu’ils aident à lire. Ce qui ne dit rien
              s’enlève. Voir <a href="/socle/espacement/">Espacement</a> et{' '}
              <a href="/socle/mouvement/">Mouvement</a>.
            </dd>
          </div>
          <div>
            <dt>Rien d’inventé</dt>
            <dd>
              Aucune promesse sans preuve, aucune image générée. Un fait qui manque s’écrit « à
              compléter », jamais une valeur plausible. Voir{' '}
              <a href="/socle/redaction/">Rédaction</a>.
            </dd>
          </div>
        </dl>
      </PageSection>

      <PageSection section={SECTIONS.signatures}>
        <p className="site-text">
          Sous les couleurs d’un Club, le bleu et l’Emblème de Webisport disparaissent. L’identité
          tient donc à des formes, nées des écrans de match. Trois sont constantes, trois ont leurs
          lieux.
        </p>
        <ul className="fd-cases">
          <li>
            <p className="fd-title fd-title--capitals" aria-hidden="true">
              Prochain match
            </p>
            <p>
              <strong>Les capitales condensées</strong>, pour les titres, les noms et les chiffres.
            </p>
          </li>
          <li>
            <div className="fd-corner" aria-hidden="true">
              <span>Matchs</span>
              <span />
            </div>
            <p>
              <strong>Le chrome foncé et le contenu clair</strong>.
            </p>
          </li>
          <li>
            <p className="fd-title fd-title--marked" aria-hidden="true">
              Classement
            </p>
            <p>
              <strong>Le trait oblique</strong>, debout devant un titre.
            </p>
          </li>
        </ul>
        <p className="site-text">
          Le coin arrondi, les bandes diagonales et l’ombre dure ne vivent qu’à leurs places. La
          Fiche <a href="/socle/signatures/">Signatures</a> les montre toutes, sous chaque Thème. En
          changer une demande{' '}
          <a href={adr('0001-personnalite-et-signatures')}>une décision écrite</a>.
        </p>
      </PageSection>

      <PageSection section={SECTIONS.directions}>
        <p className="site-text">
          On ne lit pas un tableau de bord comme une affiche. Chaque Gamme a donc sa direction, et
          une page n’en mêle jamais deux.
        </p>
        <dl className="site-facts">
          <div>
            <dt>Club-house, pour les Outils</dt>
            <dd>
              L’endroit où l’on fait tourner le club : clair, coloré, aéré. Les chiffres clés
              viennent en Cartes, un relief doux détache les blocs, et rien ne bouge avant un geste.
              Ce site l’applique. Voir <a href="/outils/accueil/">l’Accueil d’un tableau de bord</a>{' '}
              et <a href={adr('0016-direction-club-house')}>la décision</a>.
            </dd>
          </div>
          <div>
            <dt>Programme, pour la Publication</dt>
            <dd>
              Celle des écrans de match d’origine : un chrome en haut, un seul grand bloc en
              affiche, des pages de lecture sobres. Elle passera à Club-house par un chantier à
              part. Voir <a href="/publication/toutes-les-regles/">ses règles</a> et{' '}
              <a href={adr('0010-direction-visuelle-de-la-publication')}>la décision</a>.
            </dd>
          </div>
        </dl>
      </PageSection>

      <PageSection section={SECTIONS.identity}>
        <p className="site-text">
          Ils ne sont qu’aux Supports à l’identité Webisport : sur ceux d’un Club, son{' '}
          <a href="/socle/ecusson/">Écusson</a> tient leur place. Ils se posent tels que le paquet
          les livre, sans les recolorer ni les redessiner.
        </p>
        <Identity />
        <p className="site-text">
          Néo est un guide : il explique dans un tutoriel, une aide ou un carton de fin. Il ne se
          pose ni en tête d’une page, ni dans un état vide. Les règles{' '}
          <a href="/socle/toutes-les-regles/#emblem-altered">
            <code>emblem-altered</code>
          </a>{' '}
          et{' '}
          <a href="/socle/toutes-les-regles/#neo-placement">
            <code>neo-placement</code>
          </a>{' '}
          le tiennent.
        </p>
      </PageSection>
    </ReadingPage>
  )
}
