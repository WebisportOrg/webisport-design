// Les visuels des mesures (récit 47) : un écart entre deux blocs, les quatre arrondis, et les cibles à
// leur taille réelle avec l'anneau de focus.
import type { CSSProperties } from 'react'
import { pixelsOf, token, tokensOf } from '../../lib/data.ts'
import { typeset } from '../../lib/sheet.ts'
import { Icon } from '../icon.tsx'
import { rowsOf, type VisualProps } from './rows.ts'

/** Un écart est un vide entre deux choses : il se montre entre deux blocs, à sa taille. */
export function Spaces({ table }: VisualProps) {
  return (
    <ul className="fd-specimens">
      {rowsOf(table).map(({ token: name, value, use }) => (
        <li key={name}>
          <div className="fd-specimen__token">
            <code>{name}</code> <span className="fd-value">{value}</span>
            <p dangerouslySetInnerHTML={{ __html: use }} />
          </div>
          <div className="fd-space" aria-hidden="true">
            <span />
            <span style={{ width: pixelsOf(name) }} />
            <span />
          </div>
        </li>
      ))}
    </ul>
  )
}

/** Les arrondis, tels que la source les décrit : leur rôle, leur valeur, leur emploi. */
export function Radii() {
  const radii = [...tokensOf('outils').values()].filter((t) => t.nom.startsWith('radius-'))
  return (
    <ul className="fd-radii" aria-label="Les arrondis">
      {radii.map(({ nom, ext }) => {
        const pixels = pixelsOf(nom)
        const isCorner = nom === 'radius-corner'
        const style: CSSProperties = isCorner
          ? { borderTopRightRadius: pixels }
          : { borderRadius: pixels }
        return (
          <li key={nom}>
            <span className="fd-radius" data-corner={isCorner || undefined} aria-hidden="true">
              <span style={style} />
            </span>
            <code>{nom}</code>{' '}
            <span className="fd-value">{pixels > 100 ? 'plein' : `${pixels} px`}</span>
            <p>{typeset(ext.usage ?? '')}</p>
          </li>
        )
      })}
    </ul>
  )
}

/** Les cibles et les hauteurs à leur taille, puis l'anneau de focus sur chaque sorte de fond. */
export function Targets({ table }: VisualProps) {
  const targets = rowsOf(table).filter((r) => /target|control-height/.test(r.token))
  return (
    <div className="fd-stage">
      <ul className="fd-targets" aria-label="Les cibles, à leur taille">
        {targets.map(({ token: name, value }) => (
          <li key={name}>
            <span style={{ width: pixelsOf(name), height: pixelsOf(name) }} aria-hidden="true">
              <Icon name="add" />
            </span>
            <code>{token(name).nom.replace('dimension.', '')}</code>
            <span className="fd-value">{value}</span>
          </li>
        ))}
      </ul>
      <ul className="fd-rings" aria-label="L’anneau de focus, sur chaque fond">
        {[
          ['surface', 'Sur la surface'],
          ['background', 'Sur le fond'],
          ['chrome', 'Sur le chrome'],
          ['accent', 'Sur l’accent'],
        ].map(([ground, name]) => (
          <li key={ground} data-ground={ground}>
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
