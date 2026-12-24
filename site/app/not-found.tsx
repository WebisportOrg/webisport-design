// La page d'une adresse inconnue : GitHub Pages sert `404.html`.
import type { Metadata } from 'next'
import { PageTitle, ReadingPage } from '../components/reading-page.tsx'

export const metadata: Metadata = { title: 'Page introuvable' }

export default function NotFound() {
  return (
    <ReadingPage
      current=""
      toc={[]}
      head={
        <PageTitle
          title="Cette page n’existe pas"
          summary="Elle a peut-être changé de nom. Toutes les Fiches sont rangées depuis l’Accueil, et la recherche les couvre toutes."
        />
      }
    >
      <p className="site-source">
        <a href="/">L’Accueil du design system</a>
      </p>
    </ReadingPage>
  )
}
