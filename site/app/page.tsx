// L'Accueil (récit 51) : ce qu'est le design system, ses chiffres clés, par où commencer selon ce qu'on
// vient faire, un même écran sous chaque Club, l'index complet des trois parties et la dernière version.

import { frameOf, PageThemePicker } from '../components/example.tsx'
import { Frame } from '../components/example-frame.tsx'
import { Icon, type IconName } from '../components/icon.tsx'
import { KIND_NAMES, PART_NAMES } from '../components/labels.ts'
import { dateOf, ReleasesFallback } from '../components/releases.tsx'
import { Shell } from '../components/shell.tsx'
import { ENTRIES, RELEASES, TASKS, term } from '../lib/data.ts'
import { KINDS, type Kind, PARTS, type Part, VERSION } from '../lib/sheet.ts'

const ICONS: Record<Kind, IconName> = {
  fondation: 'palette',
  composant: 'widgets',
  modele: 'view_quilt',
}

const UNDERSTAND: [string, string, string][] = [
  ['Les Principes', '/principes/', 'Lisible, fiable, fier : l’intention, avant les règles.'],
  [
    'Les Thèmes de Club',
    '/themes-de-club/',
    'Deux couleurs entrent, un Thème lisible sort. Essayez les vôtres.',
  ],
  [
    'Ce qui bloque',
    '/socle/toutes-les-regles/#floor',
    'Les règles Floor valent pour tout Support, sans exception.',
  ],
  [
    'Le Glossaire',
    '/glossaire/',
    'Gamme, Lavis, Thème résolu : chaque mot a une seule définition.',
  ],
  ['Contribuer', '/contribuer/', 'Quand un besoin devient un Composant, et comment le proposer.'],
]

/** L'écran que l'Accueil montre sous chaque Club. */
const SCREEN = { component: 'accueil', example: 'tableau-de-bord' }

const written = (part: Part | undefined, kind: Kind) =>
  ENTRIES.filter((e) => e.address && e.kind === kind && (!part || e.part === part))

function PartIndex({ part }: { part: Part }) {
  const name = PART_NAMES[part]
  return (
    <section className="home-part" aria-labelledby={`partie-${part}`}>
      <div className="home-part__intro">
        <h3 id={`partie-${part}`}>
          <a href={`/${part}/`}>{name}</a>
        </h3>
        <p dangerouslySetInnerHTML={{ __html: term(name)?.definition ?? '' }} />
      </div>
      <div className="home-part__kinds">
        {KINDS.map((kind) => {
          const entries = ENTRIES.filter((e) => e.part === part && e.kind === kind)
          if (entries.length === 0) return null
          return (
            <div key={kind} className="home-kind" data-kind={kind}>
              <h4>{KIND_NAMES[kind].many}</h4>
              <ul>
                {entries.map((e) => (
                  <li key={e.slug}>
                    {e.address ? (
                      <a href={e.address}>{e.name}</a>
                    ) : (
                      <span className="home-upcoming">{e.name}, à venir</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default function Home() {
  const [latest] = RELEASES.releases
  return (
    <Shell current="/">
      <main id="contenu" className="home">
        <div className="home-hero">
          <h1 className="site-title">Le design system de Webisport</h1>
          <p className="site-summary">
            Ce qui fait qu’un écran, une page ou un e-mail se reconnaît comme Webisport, ou comme le
            Club qui le porte. Un Socle commun, et deux Gammes : les Outils, dont on se sert, et la
            Publication, qu’on lit.
          </p>
          <p className="home-actions">
            <a className="site-button" data-variant="primary" href="/bien-demarrer/">
              Bien démarrer
            </a>
            <a className="site-button" href="/principes/">
              Lire les Principes
            </a>
          </p>
        </div>

        <ul className="home-figures" aria-label="Le design system en chiffres">
          {KINDS.map((kind) => (
            <li key={kind}>
              <span className="home-figures__disc">
                <Icon name={ICONS[kind]} size={24} />
              </span>
              <strong>{written(undefined, kind).length}</strong>{' '}
              <span className="home-figures__label">{KIND_NAMES[kind].many}</span>
            </li>
          ))}
        </ul>

        <div className="home-ways">
          <section className="site-card" aria-labelledby="bien-demarrer">
            <h2 id="bien-demarrer" className="site-section__title">
              <span className="site-section__name">Ce que vous venez faire</span>
            </h2>
            <ul className="site-links">
              {TASKS.map(({ slug, address, name, when }) => (
                <li key={slug}>
                  <a href={address}>{name}</a>
                  <p>{when}</p>
                </li>
              ))}
            </ul>
          </section>
          <section className="site-card" aria-labelledby="comprendre">
            <h2 id="comprendre" className="site-section__title">
              <span className="site-section__name">Comprendre</span>
            </h2>
            <ul className="site-links">
              {UNDERSTAND.map(([title, address, text]) => (
                <li key={address}>
                  <a href={address}>{title}</a>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="home-section" aria-labelledby="un-meme-ecran">
          <h2 id="un-meme-ecran" className="site-section__title">
            <span className="site-section__name">Un même écran, sous chaque Club</span>
          </h2>
          <p className="site-text">
            Un Club donne deux couleurs et son Écusson. La structure, les polices et la lisibilité
            ne changent pas : choisissez un Thème, et regardez l’Accueil d’un tableau de bord le
            prendre.
          </p>
          <PageThemePicker />
          <div className="site-preview home-screen">
            <Frame {...frameOf('outils', SCREEN)} />
          </div>
        </section>

        <section className="home-section" aria-labelledby="toutes-les-fiches">
          <h2 id="toutes-les-fiches" className="site-section__title">
            <span className="site-section__name">Toutes les Fiches</span>
          </h2>
          {PARTS.map((part) => (
            <PartIndex key={part} part={part} />
          ))}
        </section>

        <section className="home-section" aria-labelledby="nouveautes">
          <h2 id="nouveautes" className="site-section__title">
            <span className="site-section__name">Nouveautés</span>
          </h2>
          <div className="home-news">
            {latest ? (
              <p>
                La version {latest.version} est parue le {dateOf(latest)}.
              </p>
            ) : (
              <ReleasesFallback />
            )}
            <p>
              <a href="/nouveautes/">Ce qui a changé jusqu’à la version {VERSION}</a>
            </p>
          </div>
        </section>
      </main>
    </Shell>
  )
}
