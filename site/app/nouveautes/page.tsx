// Les Nouveautés (récit 15) : chaque version publiée, jusqu'à celle que le site décrit.
import type { Metadata } from 'next'
import { PageSection, PageTitle, ReadingPage } from '../../components/reading-page.tsx'
import { anchorOfRelease, dateOf, Notes, ReleasesFallback } from '../../components/releases.tsx'
import { RELEASES } from '../../lib/data.ts'
import { IS_PREVIEW, VERSION } from '../../lib/sheet.ts'

export const metadata: Metadata = { title: 'Nouveautés' }

export default function News() {
  const { available, releases } = RELEASES
  return (
    <ReadingPage
      current="/nouveautes/"
      toc={releases.map((r) => [anchorOfRelease(r), `Version ${r.version}`])}
      head={
        <PageTitle
          title="Nouveautés"
          summary={`Ce qui a changé à chaque version publiée. Ce site décrit la version ${VERSION}${
            IS_PREVIEW ? ', une préversion : la première version stable sera la 1.0.0' : ''
          }.`}
        />
      }
    >
      {available ? (
        releases.map((r) => (
          <PageSection
            key={r.version}
            section={{ anchor: anchorOfRelease(r), title: `Version ${r.version}` }}
          >
            <p className="site-date">Publiée le {dateOf(r)}</p>
            <Notes release={r} />
          </PageSection>
        ))
      ) : (
        <div className="site-introduction">
          <ReleasesFallback />
        </div>
      )}
    </ReadingPage>
  )
}
