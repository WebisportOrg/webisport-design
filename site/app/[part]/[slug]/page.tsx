// La page d'une Fiche (spec #78) : son identité, l'aperçu, « Ce qui ne se négocie pas », puis les
// rubriques dans l'ordre de la Fiche, et « Migration » repliée en dernier. Une Fondation y gagne ses
// visuels (`components/foundations/`).
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Fragment } from 'react'
import { LEVELS_ADDRESS, LevelTag, Prose, RenderBlock } from '../../../components/blocks.tsx'
import { PageThemePicker, Preview, ThemeStyles } from '../../../components/example.tsx'
import { stageOf, visualsAfter } from '../../../components/foundations/index.tsx'
import { Icon } from '../../../components/icon.tsx'
import { KIND_NAMES, PART_NAMES, platformName } from '../../../components/labels.ts'
import { PageSection, PageTitle, ReadingPage } from '../../../components/reading-page.tsx'
import { Status } from '../../../components/status.tsx'
import { allPages, entryNamed, pageOf } from '../../../lib/data.ts'
import type { SheetPage } from '../../../lib/sheet.ts'

interface Props {
  params: Promise<{ part: string; slug: string }>
}

export const dynamicParams = false

export const generateStaticParams = () => allPages().map(({ part, slug }) => ({ part, slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { part, slug } = await params
  return { title: pageOf(part, slug)?.name }
}

const FLOOR = { anchor: 'ce-qui-ne-se-négocie-pas', title: 'Ce qui ne se négocie pas' }

export default async function SheetRoute({ params }: Props) {
  const { part, slug } = await params
  const page = pageOf(part, slug)
  if (!page) notFound()
  const { migration } = page
  const stage = stageOf(page.address)
  const visuals = visualsAfter(page)
  const hasFloor = page.floor.do.length + page.floor.avoid.length > 0
  const sections = [
    ...(hasFloor ? [FLOOR] : []),
    ...page.sections,
    ...(migration ? [migration] : []),
  ]
  return (
    <ReadingPage
      current={page.address}
      toc={sections.map((s) => [s.anchor, s.title])}
      head={
        <>
          <PageTitle
            kicker={`${PART_NAMES[page.part]}, ${KIND_NAMES[page.kind].one}`}
            title={page.name}
            summary={page.summary}
          />
          <Identity page={page} />
        </>
      }
    >
      <Notice page={page} />
      {page.preview && <Preview part={page.part} tag={page.preview} />}
      {page.kind === 'fondation' && <ThemeStyles />}
      {stage === 'picker' && <PageThemePicker />}
      {stage && stage !== 'picker' && <Preview part={stage.part} tag={stage} />}
      {hasFloor && <Floor page={page} />}
      {page.sections.map((s) => (
        <PageSection key={s.anchor} section={s}>
          {s.blocks.map((b, i) => {
            const Visual = visuals.get(b)
            return (
              <Fragment key={i}>
                <RenderBlock block={b} part={page.part} title={s.title} />
                {Visual && b.type === 'table' && <Visual table={b.table} />}
              </Fragment>
            )
          })}
        </PageSection>
      ))}
      {migration && (
        <details className="site-migration">
          <summary>
            <Icon name="chevron_right" />
            <h2 id={migration.anchor}>{migration.title}</h2>
            <span>Ce que cette Fiche remplace</span>
          </summary>
          <div>
            {migration.blocks.map((b, i) => (
              <RenderBlock key={i} block={b} part={page.part} title={migration.title} />
            ))}
          </div>
        </details>
      )}
    </ReadingPage>
  )
}

/** Statut, plateformes avec le nom du Composant sur chacune, et la Fiche source (récits 8, 9, 33). */
function Identity({ page }: { page: SheetPage }) {
  const named = new Map(page.platformNames.map((p) => [p.platform.toLowerCase(), p.name]))
  return (
    <dl className="site-identity">
      <div>
        <dt>Statut</dt>
        <dd>
          <Status status={page.status} />
        </dd>
      </div>
      {page.platforms.map((p) => (
        <div key={p}>
          <dt>{platformName(p)}</dt>
          <dd>{named.has(p) ? <code>{named.get(p)}</code> : 'Oui'}</dd>
        </div>
      ))}
      <div>
        <dt>Source</dt>
        <dd>
          <a href={page.source}>
            La Fiche sur GitHub
            <Icon name="open_in_new" size={16} />
          </a>
        </dd>
      </div>
    </dl>
  )
}

/** L'Avis d'une Fiche Brouillon ou Dépréciée (récit 10). */
function Notice({ page }: { page: SheetPage }) {
  if (page.status !== 'Brouillon' && page.status !== 'Dépréciée') return null
  const isDraft = page.status === 'Brouillon'
  const replacement = page.replacement && entryNamed(page.part, page.replacement)
  return (
    <div className="site-notice" data-tone={isDraft ? 'warning' : 'error'}>
      <Icon name={isDraft ? 'warning' : 'error'} />
      {isDraft ? (
        <p>
          <strong>Fiche Brouillon.</strong> Elle s’écrit encore : ses valeurs peuvent changer, ne
          bâtissez rien dessus.
        </p>
      ) : (
        <p>
          <strong>Fiche Dépréciée.</strong> Aucun nouvel emploi n’est accepté.
          {page.replacement && (
            <>
              {' '}
              Elle est remplacée par{' '}
              {replacement && replacement.address ? (
                <a href={replacement.address}>{replacement.name}</a>
              ) : (
                page.replacement
              )}
              .
            </>
          )}
        </p>
      )}
    </div>
  )
}

/**
 * Les énoncés Floor de la Fiche, résumés en tête (récit 20). Chaque règle entière, avec sa
 * vérification, reste à sa place dans sa rubrique.
 */
function Floor({ page }: { page: SheetPage }) {
  const columns = [
    ['À faire', 'check', page.floor.do],
    ['À éviter', 'close', page.floor.avoid],
  ] as const
  return (
    <section className="site-floor" aria-labelledby={FLOOR.anchor}>
      <h2 id={FLOOR.anchor} className="site-section__title">
        <span className="site-section__name">{FLOOR.title}</span>
      </h2>
      <p className="site-floor__level">
        <LevelTag level="Floor" /> Ces règles bloquent toujours.{' '}
        <a href={LEVELS_ADDRESS}>Les niveaux de règle</a>
      </p>
      <div className="site-floor__columns">
        {columns.map(
          ([title, icon, rules]) =>
            rules.length > 0 && (
              <div key={title}>
                <h3 className="site-floor__title">{title}</h3>
                <ul>
                  {rules.map((r) => (
                    <li key={r.html}>
                      <Icon name={icon} />
                      <Prose html={r.html} as="p" />
                    </li>
                  ))}
                </ul>
              </div>
            ),
        )}
      </div>
    </section>
  )
}
