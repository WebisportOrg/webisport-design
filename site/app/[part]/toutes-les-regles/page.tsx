// Les règles d'une partie en page entière (récit 22), lues dans son `regles.md` : chaque règle a pour
// ancre son identifiant, celui que cite `design:check`.
import type { Metadata } from 'next'
import { RenderBlock } from '../../../components/blocks.tsx'
import { Icon } from '../../../components/icon.tsx'
import { PART_NAMES } from '../../../components/labels.ts'
import { PageSection, PageTitle, ReadingPage } from '../../../components/reading-page.tsx'
import { RULES } from '../../../lib/data.ts'
import { PARTS, type Part } from '../../../lib/sheet.ts'

interface Props {
  params: Promise<{ part: Part }>
}

export const dynamicParams = false

export const generateStaticParams = () => PARTS.map((part) => ({ part }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: RULES[(await params).part].title }
}

export default async function RulesRoute({ params }: Props) {
  const page = RULES[(await params).part]
  return (
    <ReadingPage
      current={page.address}
      toc={page.sections.map((s) => [s.anchor, s.title])}
      head={
        <>
          <PageTitle kicker={PART_NAMES[page.part]} title={page.title} />
          <p className="site-source">
            <a href={page.source}>
              Le fichier des règles sur GitHub
              <Icon name="open_in_new" size={16} />
            </a>
          </p>
        </>
      }
    >
      <div className="site-introduction">
        {page.introduction.map((b, i) => (
          <RenderBlock key={i} block={b} part={page.part} title={page.title} subtitleLevel="h2" />
        ))}
      </div>
      {page.sections.map((s) => (
        <PageSection key={s.anchor} section={{ anchor: s.anchor, title: s.title }}>
          {s.blocks.map((b, i) => (
            <RenderBlock key={i} block={b} part={page.part} title={s.title} anchored />
          ))}
        </PageSection>
      ))}
    </ReadingPage>
  )
}
