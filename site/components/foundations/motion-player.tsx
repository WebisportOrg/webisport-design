'use client'
// Un mouvement qui ne se joue qu'à la demande, une fois par pression, et jamais au chargement
// (`fade-in-on-entry`, `auto-moving-content`). Les durées sont les variables du paquet : elles tombent
// à 0 quand la personne demande moins de mouvement, et la page le dit.
import { type ReactNode, useState, useSyncExternalStore } from 'react'

interface Row {
  token: string
  value: string
  /** Du HTML tiré de la Fiche. */
  use: string
  kind: 'duration' | 'easing'
  curve?: ReactNode
}

const REDUCED = '(prefers-reduced-motion: reduce)'
const useReducedMotion = () =>
  useSyncExternalStore(
    (listener) => {
      const query = matchMedia(REDUCED)
      query.addEventListener('change', listener)
      return () => query.removeEventListener('change', listener)
    },
    () => matchMedia(REDUCED).matches,
    () => false,
  )

/** Une ligne : la durée la plus brève change une couleur sur place, les autres font glisser. */
function Player({ row, play }: { row: Row; play: ReactNode }) {
  const [there, setThere] = useState(false)
  const variable = `var(--ws-${row.token.replace('.', '-')})`
  const inPlace = row.token === 'duration.fast'
  return (
    <li>
      <div className="fd-specimen__token">
        <code>{row.token}</code> <span className="fd-value">{row.value}</span>
        <p dangerouslySetInnerHTML={{ __html: row.use }} />
      </div>
      <div className="fd-motion">
        <button type="button" className="site-button" onClick={() => setThere((is) => !is)}>
          {play}
          Jouer <span className="sr-only">{row.token}</span>
        </button>
        {row.curve}
        <span className="fd-motion__track" aria-hidden="true">
          <span
            className="fd-motion__marker"
            data-there={there}
            data-in-place={inPlace || undefined}
            style={
              row.kind === 'duration'
                ? { transitionDuration: variable }
                : { transitionTimingFunction: variable }
            }
          />
        </span>
      </div>
    </li>
  )
}

export function MotionPlayer({ rows, play }: { rows: Row[]; play: ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <>
      <p className="fd-note" role="status">
        {reduced
          ? 'Votre système demande moins de mouvement : les durées valent 0, et chaque changement est instantané.'
          : 'Rien ne bouge avant votre geste : chaque pression joue le mouvement une fois.'}
      </p>
      <ul className="fd-specimens fd-specimens--motion">
        {rows.map((row) => (
          <Player key={row.token} row={row} play={play} />
        ))}
      </ul>
    </>
  )
}
