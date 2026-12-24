// Une tâche de « Bien démarrer » (récits 53 à 55) : sa Gamme et son identité, ses étapes dans l'ordre avec
// leurs commandes à copier, puis quoi lire ensuite.
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderBlock } from '../../../components/blocks.tsx'
import { PageSection, PageTitle, ReadingPage } from '../../../components/reading-page.tsx'
import { Command } from '../../../components/writing.tsx'
import { TASKS } from '../../../lib/data.ts'

interface Props {
  params: Promise<{ task: string }>
}

export const dynamicParams = false

export const generateStaticParams = () => TASKS.map(({ slug }) => ({ task: slug }))

const taskOf = async (params: Props['params']) => {
  const { task } = await params
  return TASKS.find((t) => t.slug === task)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await taskOf(params))?.name }
}

export default async function TaskRoute({ params }: Props) {
  const task = await taskOf(params)
  if (!task) notFound()
  const steps = task.sections.length - 1
  return (
    <ReadingPage
      current={task.address}
      toc={task.sections.map((s) => [s.anchor, s.title])}
      head={
        <>
          <PageTitle
            kicker={<a href="/bien-demarrer/">Bien démarrer</a>}
            title={task.name}
            summary={task.summary}
          />
          {task.facts.length > 0 && (
            <dl className="site-identity">
              {task.facts.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </>
      }
    >
      {task.sections.map(({ anchor, title, blocks }, i) => (
        <PageSection
          key={anchor}
          section={{ anchor, title, ...(i < steps ? { number: `${i + 1}` } : {}) }}
        >
          {blocks.map((block, j) =>
            block.type === 'code' ? (
              <Command key={j} code={block.code} label={title} />
            ) : (
              <RenderBlock key={j} block={block} part="socle" title={title} />
            ),
          )}
        </PageSection>
      ))}
    </ReadingPage>
  )
}
