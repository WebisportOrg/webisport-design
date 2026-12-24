'use client'
// La recherche plein texte (récits 4 et 5) : Pagefind, indexé au build et lu dans le navigateur, sans
// service extérieur. L'index n'existe que sur le site construit : sous `next dev`, le champ le dit.
// Repris de Katalyx (`site/app/composants/recherche.tsx`).
import { type ReactNode, useId, useRef, useState } from 'react'

interface Result {
  url: string
  title: string
  excerpt: string
}

interface Pagefind {
  search: (query: string) => Promise<{
    results: { data: () => Promise<{ url: string; meta: { title?: string }; excerpt: string }> }[]
  }>
}

const INDEX = '/pagefind/pagefind.js'
const MAXIMUM = 8

type State =
  | { kind: 'empty' }
  | { kind: 'searching' }
  | { kind: 'done'; count: number; results: Result[] }
  | { kind: 'unavailable' }

const countOf = (n: number) =>
  n === 0 ? 'Aucune page trouvée.' : `${n} page${n > 1 ? 's trouvées' : ' trouvée'}.`

export function Search({ icon }: { icon: ReactNode }) {
  const id = useId()
  const pagefind = useRef<Promise<Pagefind | undefined> | undefined>(undefined)
  /** Le numéro de la dernière frappe : une recherche plus ancienne qui finit après elle se tait. */
  const latest = useRef(0)
  const [query, setQuery] = useState('')
  const [state, setState] = useState<State>({ kind: 'empty' })

  const load = () => {
    pagefind.current ??= import(/* webpackIgnore: true */ /* turbopackIgnore: true */ INDEX).then(
      (m: Pagefind) => m,
      () => undefined,
    )
    return pagefind.current
  }

  const search = async (text: string) => {
    const number = ++latest.current
    setQuery(text)
    if (text.trim() === '') return setState({ kind: 'empty' })
    setState({ kind: 'searching' })
    const index = await load()
    if (number !== latest.current) return
    if (!index) return setState({ kind: 'unavailable' })
    const { results } = await index.search(text)
    const data = await Promise.all(results.slice(0, MAXIMUM).map((r) => r.data()))
    if (number !== latest.current) return
    setState({
      kind: 'done',
      count: results.length,
      results: data.map((d) => ({ url: d.url, title: d.meta.title ?? d.url, excerpt: d.excerpt })),
    })
  }

  // Le seul message annoncé, une fois la recherche finie.
  const message =
    state.kind === 'done'
      ? countOf(state.count)
      : state.kind === 'unavailable'
        ? 'La recherche n’existe que sur le site construit.'
        : ''

  return (
    <search className="site-search">
      <label htmlFor={id} className="sr-only">
        Rechercher dans le design system
      </label>
      {icon}
      <input
        id={id}
        type="search"
        placeholder="Rechercher"
        autoComplete="off"
        value={query}
        onFocus={() => void load()}
        onChange={(e) => void search(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') void search('')
        }}
      />
      <p role="status" className="sr-only">
        {message}
      </p>
      {state.kind !== 'empty' && (
        <div className="site-search__panel">
          {/* Ce que le statut annonce déjà ne se répète pas aux lecteurs d'écran. */}
          <p className="site-search__message" aria-hidden={state.kind !== 'searching'}>
            {state.kind === 'searching' ? 'Recherche en cours…' : message}
          </p>
          {state.kind === 'done' && state.results.length > 0 && (
            <ul>
              {state.results.map((r) => (
                <li key={r.url}>
                  <a href={r.url}>{r.title}</a>
                  {/* L'extrait vient de l'index de Pagefind, qui marque les mots trouvés. */}
                  <p dangerouslySetInnerHTML={{ __html: r.excerpt }} />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </search>
  )
}
