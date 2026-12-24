// La structure d'une page de lecture (spec #78) : l'arbre à gauche, « Sur cette page » à droite, et au
// centre le titre puis les rubriques, numérotées et toutes ouvertes, dans une seule colonne. Les
// Fiches, les règles, le Glossaire et les Nouveautés la partagent.
import type { ReactNode } from 'react'
import type { Section } from '../lib/sheet.ts'
import { showCurrent } from '../lib/tree-place.ts'
import { Icon } from './icon.tsx'
import { Shell } from './shell.tsx'
import { Tree } from './tree.tsx'

const PLACE_TREE = `(${showCurrent})(document.querySelector('.site-page__tree > .site-tree'))`

export function ReadingPage({
  current,
  head,
  toc,
  children,
}: {
  current: string
  /** Le titre de la page et ce qui la situe. */
  head: ReactNode
  /** « Sur cette page » : l'ancre et le titre de chaque rubrique. */
  toc: [string, string][]
  children: ReactNode
}) {
  return (
    <Shell current={current}>
      <div className="site-page">
        <div className="site-page__tree">
          <Tree current={current} />
          {/* Joué dès que l'arbre est lu, avant le premier affichage. */}
          <script dangerouslySetInnerHTML={{ __html: PLACE_TREE }} />
        </div>
        <main id="contenu" className="site-page__main">
          <article className="site-sheet" data-pagefind-body>
            <header className="site-sheet__head">{head}</header>
            <div className="site-sheet__body">{children}</div>
          </article>
        </main>
        <div className="site-page__toc">
          {toc.length > 0 && (
            <nav className="site-toc" aria-label="Sur cette page">
              <p className="site-toc__title">Sur cette page</p>
              <ul>
                {toc.map(([anchor, title]) => (
                  <li key={anchor}>
                    <a href={`#${anchor}`}>{title}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </Shell>
  )
}

/** Le Lien de retour d'une page sous une autre (Fiche En-tête de page). */
export const BackLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <p className="site-back">
    <a href={href}>
      <Icon name="arrow_back" />
      {children}
    </a>
  </p>
)

/** Le titre de la page, son surtitre et son résumé. */
export function PageTitle({
  kicker,
  title,
  summary,
}: {
  kicker?: ReactNode
  title: string
  /** Du HTML tiré de la doc. */
  summary?: string
}) {
  return (
    <>
      {kicker && <p className="site-kicker">{kicker}</p>}
      <h1 className="site-title" data-pagefind-meta="title">
        {title}
      </h1>
      {summary && <p className="site-summary" dangerouslySetInnerHTML={{ __html: summary }} />}
    </>
  )
}

/** Une rubrique : son titre, avec son numéro s'il y en a un, et son contenu. */
export function PageSection({
  section: { number, anchor, title },
  children,
}: {
  section: Pick<Section, 'anchor' | 'title'> & { number?: string }
  children: ReactNode
}) {
  return (
    <section className="site-section" aria-labelledby={anchor}>
      <h2 id={anchor} className="site-section__title">
        {number && (
          <span className="site-section__number" aria-hidden="true" data-pagefind-ignore>
            {number}
          </span>
        )}
        <span className="site-section__name">{title}</span>
      </h2>
      <div className="site-section__body">{children}</div>
    </section>
  )
}
