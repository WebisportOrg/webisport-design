// Les visuels de la Typographie (récit 47) : chaque famille, chaque graisse, chaque taille et chaque
// interligne se lit dans sa propre valeur. Une taille prend la police et l'interligne du rôle que sa
// Gamme lui donne.
import type { CSSProperties, ReactNode } from 'react'
import { pixelsOf, tokensOf, valueOf } from '../../lib/data.ts'
import type { Part } from '../../lib/sheet.ts'
import { rowsOf, type TokenRow, type VisualProps } from './rows.ts'

const TITLE = 'A.S. Port-Lavande reçoit'
const TEXT = 'Les convocations du samedi sont envoyées aux familles.'

/** Les rôles d'une Gamme qui prennent ce primitif. */
const rolesOf = (primitive: string, range: Part) =>
  [...tokensOf(range).values()].filter((t) => t.alias === primitive).map((t) => t.nom)
/** En `rem`, pour suivre la taille de texte du navigateur (WCAG 1.4.4). */
const rem = (pixels: number) => `${pixels / 16}rem`

/** Le texte qui suit : Fjalla One pour un titre, un nom ou un chiffre, DM Sans pour le reste. */
const isDisplay = (row: TokenRow) =>
  /font-size-display/.test(row.token) || /^(titre|Affiche)/i.test(row.plainUse)

function Specimens({
  rows,
  render,
  range,
}: {
  rows: TokenRow[]
  render: (row: TokenRow) => ReactNode
  range?: Part
}) {
  return (
    <ul className="fd-specimens">
      {rows.map((row) => {
        const roles = range ? rolesOf(row.token, range) : []
        return (
          <li key={row.token}>
            <div className="fd-specimen__token">
              <code>{row.token}</code> <span className="fd-value">{row.value}</span>
              <p dangerouslySetInnerHTML={{ __html: row.use }} />
              {roles.length > 0 && (
                <p className="fd-specimen__roles">
                  {roles.length > 1 ? 'Rôles' : 'Rôle'} :{' '}
                  {roles.map((role, i) => (
                    <span key={role}>
                      {i > 0 && ', '}
                      <code>{role}</code>
                    </span>
                  ))}
                </p>
              )}
            </div>
            <div className="fd-specimen__text">{render(row)}</div>
          </li>
        )
      })}
    </ul>
  )
}

export function Families({ table }: VisualProps) {
  const sample = ({ token, value }: TokenRow) => {
    if (token.startsWith('font-weight.')) return <p style={{ fontWeight: Number(value) }}>{TEXT}</p>
    const display = token === 'font.display'
    return (
      <p className="fd-family" data-display={display || undefined} style={{ fontFamily: value }}>
        Lisible, fiable, fier
        <span>0123456789</span>
      </p>
    )
  }
  return <Specimens rows={rowsOf(table)} render={sample} />
}

/** Une taille, dans la police et à l'interligne de son rôle. */
const sizes = (range: Part) =>
  function Sizes({ table }: VisualProps) {
    return (
      <Specimens
        rows={rowsOf(table)}
        range={range}
        render={(row) => {
          const display = isDisplay(row)
          const lines = rolesOf(row.token, range)
            .map((role) => role.replace('font-size', 'line-height'))
            .find((role) => tokensOf(range).has(role))
          const style: CSSProperties = {
            fontSize: rem(pixelsOf(row.token)),
            lineHeight: lines ? rem(pixelsOf(lines, range)) : 1.1,
          }
          return (
            <p className="fd-size" data-display={display || undefined} style={style}>
              {display ? TITLE : TEXT}
            </p>
          )
        }}
      />
    )
  }
export const ToolSizes = sizes('outils')
export const PublicationSizes = sizes('publication')

/** Un interligne : deux lignes d'un texte à la taille qui le prend, chacune dans sa hauteur. */
export function LineHeights({ table }: VisualProps) {
  return (
    <Specimens
      rows={rowsOf(table)}
      range="outils"
      render={(row) => {
        const role = rolesOf(row.token, 'outils')[0] ?? ''
        const size = role.replace('line-height', 'font-size')
        const height = pixelsOf(row.token)
        const display = tokensOf('outils').get(size)?.alias?.includes('display')
        return (
          <p
            className="fd-lines"
            data-display={display || undefined}
            style={{ fontSize: rem(pixelsOf(size)), lineHeight: rem(height) }}
          >
            {(display
              ? ['Port-Lavande', 'reçoit samedi']
              : ['Les convocations', 'sont envoyées.']
            ).map((line) => (
              <span key={line} style={{ minHeight: rem(height) }}>
                {line}
              </span>
            ))}
          </p>
        )
      }}
    />
  )
}
