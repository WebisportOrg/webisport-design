// L'index d'une partie : sa définition du Glossaire, ses règles, puis toutes ses Fiches par sorte,
// avec leur résumé, et ses entrées à venir (récits 1, 11 et 58).
import type { Metadata } from 'next'
import { KIND_NAMES, PART_NAMES } from '../../components/labels.ts'
import { PageSection, PageTitle, ReadingPage } from '../../components/reading-page.tsx'
import { Status } from '../../components/status.tsx'
import { ENTRIES, term } from '../../lib/data.ts'
import { KINDS, PARTS, type Part, rulesAddress } from '../../lib/sheet.ts'

interface Props {
  params: Promise<{ part: Part }>
}

export const dynamicParams = false

export const generateStaticParams = () => PARTS.map((part) => ({ part }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: PART_NAMES[(await params).part] }
}

export default async function PartRoute({ params }: Props) {
  const { part } = await params
  const name = PART_NAMES[part]
  const kinds = KINDS.map((kind) => ({
    kind,
    entries: ENTRIES.filter((e) => e.part === part && e.kind === kind),
  })).filter((k) => k.entries.length > 0)
  return (
    <ReadingPage
      current={`/${part}/`}
      toc={kinds.map(({ kind }) => [kind, KIND_NAMES[kind].many])}
      head={
        <>
          <PageTitle title={name} summary={term(name)?.definition ?? ''} />
          <p className="site-source">
            <a href={rulesAddress(part)}>Toutes les règles : {name}</a>
          </p>
        </>
      }
    >
      {kinds.map(({ kind, entries }) => (
        <PageSection key={kind} section={{ anchor: kind, title: KIND_NAMES[kind].many }}>
          <ul className="site-entries">
            {entries.map((e) => (
              <li key={e.slug}>
                {e.address ? (
                  <a href={e.address}>{e.name}</a>
                ) : (
                  <span className="site-entries__upcoming">{e.name}</span>
                )}{' '}
                <Status status={e.status} />{' '}
                {e.summary && <p dangerouslySetInnerHTML={{ __html: e.summary }} />}
              </li>
            ))}
          </ul>
        </PageSection>
      ))}
    </ReadingPage>
  )
}
