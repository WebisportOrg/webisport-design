// L'arbre de toutes les Fiches (récit 2) : par partie, puis par Fondations, Composants et Modèles.
// Les entrées des inventaires sans Fiche y figurent « À venir », sans lien (récit 11). Seul le groupe
// de la page courante est ouvert ; un `<details>` natif suffit au clavier et au lecteur d'écran.
import { ENTRIES } from '../lib/data.ts'
import { type Entry, KINDS, PARTS, rulesAddress } from '../lib/sheet.ts'
import { Icon } from './icon.tsx'
import { KIND_NAMES, PART_NAMES } from './labels.ts'

function TreeEntry({ entry, current }: { entry: Entry; current: string | undefined }) {
  if (!entry.address)
    return (
      <span className="site-tree__entry site-tree__entry--upcoming">
        {entry.name} <span className="site-tree__note">À venir</span>
      </span>
    )
  return (
    <a
      className="site-tree__entry"
      href={entry.address}
      aria-current={entry.address === current ? 'page' : undefined}
    >
      {entry.name}
    </a>
  )
}

export function Tree({ current }: { current?: string | undefined }) {
  const active = ENTRIES.find((e) => e.address && e.address === current)
  return (
    <nav className="site-tree" aria-label="Toutes les Fiches">
      {PARTS.map((part) => (
        <div key={part} className="site-tree__part">
          <p className="site-tree__title">
            <a href={`/${part}/`} aria-current={current === `/${part}/` ? 'page' : undefined}>
              {PART_NAMES[part]}
            </a>
          </p>
          {KINDS.map((kind) => {
            const entries = ENTRIES.filter((e) => e.part === part && e.kind === kind)
            if (entries.length === 0) return null
            return (
              <details key={kind} open={active?.part === part && active.kind === kind}>
                <summary>
                  <Icon name="chevron_right" />
                  {KIND_NAMES[kind].many}{' '}
                  <span className="site-tree__count">
                    {entries.filter((e) => e.address).length}
                  </span>
                </summary>
                <ul>
                  {entries.map((e) => (
                    <li key={e.slug}>
                      <TreeEntry entry={e} current={current} />
                    </li>
                  ))}
                </ul>
              </details>
            )
          })}
          <a
            className="site-tree__entry site-tree__entry--rules"
            href={rulesAddress(part)}
            aria-current={current === rulesAddress(part) ? 'page' : undefined}
          >
            Toutes les règles
          </a>
        </div>
      ))}
    </nav>
  )
}
