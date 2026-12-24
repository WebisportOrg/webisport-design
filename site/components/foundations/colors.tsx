// Les visuels de la Couleur : le nuancier, les Couleurs de sujet en trois valeurs, et chaque paire de
// contraste déclarée, rendue avec son ratio et son seuil (récits 45 et 46). Les tableaux viennent des
// Fiches, les couleurs peintes de la source des jetons.
import type { CSSProperties } from 'react'
import { capitalized } from '../../../coherence/doc.ts'
import { THEME_ROLES, valueOf } from '../../lib/data.ts'
import { typeset } from '../../lib/typeset.ts'
import { Icon, type IconName } from '../icon.tsx'
import { rowsOf, type VisualProps } from './rows.ts'
import { PairSample, Swatches } from './swatches.tsx'

export const ColorSwatches = ({ table }: VisualProps) => <Swatches swatches={rowsOf(table)} />

/** Le nuancier des rôles d'un Thème, avec ce que la source en dit. */
export const roleSwatches = (values: [string, string][]) => {
  const byRole = new Map(values)
  return THEME_ROLES.map(({ role, description }) => {
    // L'encre d'un aplat est le rôle `on-…` du même nom.
    const ink = byRole.get(`on-${role}`)
    return { token: role, value: byRole.get(role) ?? '', use: description, ...(ink ? { ink } : {}) }
  })
}

const SUBJECT_ICONS: Record<string, IconName> = {
  success: 'check_circle',
  warning: 'warning',
  error: 'error',
  upcoming: 'event',
  online: 'smartphone',
}
/** Les trois valeurs d'un sujet, par la fin de leur nom. */
const SHAPES = [
  ['', 'Encre'],
  ['-tint', 'Lavis'],
  ['-solid', 'Aplat'],
] as const

/** Les Couleurs de sujet : l'encre et son icône sur leur Lavis, l'aplat en filet, puis les valeurs. */
export function Subjects({ table }: VisualProps) {
  const rows = rowsOf(table)
  const subjects = rows.filter((r) => !/-(tint|solid)$/.test(r.token))
  return (
    <ul className="fd-subjects">
      {subjects.map(({ token, plainUse }) => {
        const values = SHAPES.map(([end, name]) => ({
          name,
          token: `${token}${end}`,
          value: rows.find((r) => r.token === `${token}${end}`)?.value ?? '',
        }))
        const [ink, tint, solid] = values.map((v) => v.value)
        const sample: CSSProperties = { color: ink, backgroundColor: tint, borderColor: solid }
        return (
          <li key={token}>
            <p className="fd-subject" style={sample}>
              <Icon name={SUBJECT_ICONS[token.replace('color.', '')] ?? 'circle'} />
              {typeset(capitalized(plainUse.replace(/^l['’]encre\s*:\s*/, '')))}
            </p>
            <dl>
              {values.map((v) => (
                <div key={v.token}>
                  <dt>{v.name}</dt>
                  <dd>
                    <span
                      aria-hidden="true"
                      className="site-sample"
                      data-kind="color"
                      style={{ backgroundColor: v.value }}
                    />
                    <span>
                      <code>{v.token}</code> <span className="fd-value">{v.value}</span>
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        )
      })}
    </ul>
  )
}

/** Un tableau de paires : chaque ligne rend la paire avant d'en donner le ratio et le verdict. */
export function Contrasts({ table, part, label }: VisualProps) {
  const at = (header: string) => table.headers.indexOf(header)
  const [on, threshold, holds] = [at('Sur'), at('Seuil'), at('Tient')]
  const color = (name: string) => valueOf(name.trim(), part)
  return (
    <div className="site-table" role="group" aria-label={`Tableau, ${label}`} tabIndex={0}>
      <table>
        <thead>
          <tr>
            <th scope="col">Rendu</th>
            {table.headers.map((h, i) => (
              <th key={i} scope="col" dangerouslySetInnerHTML={{ __html: h }} />
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => {
            const raw = table.raw[i] ?? []
            return (
              <tr key={i}>
                <td>
                  <PairSample
                    color={color(raw[0] ?? '')}
                    on={(raw[on] ?? '').split('+').map(color)}
                    isText={!raw[threshold]?.startsWith('3:')}
                  />
                </td>
                {row.map((cell, j) =>
                  j === holds ? (
                    <td key={j}>
                      <Verdict holds={raw[j] === 'oui'} />
                    </td>
                  ) : (
                    <td key={j} dangerouslySetInnerHTML={{ __html: cell }} />
                  ),
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

const Verdict = ({ holds }: { holds: boolean }) => (
  <span className="fd-verdict" data-holds={holds}>
    <Icon name={holds ? 'check' : 'close'} size={16} />
    {holds ? 'Oui' : 'Non'}
  </span>
)
