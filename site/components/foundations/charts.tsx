// Les visuels des Graphiques : les parts d'une même chose aux séries du Club, et des sujets à leur
// couleur. L'anneau est celui des Planches ; chaque nom et chaque valeur s'écrit à côté.
import { ring } from '../../../planches/rendus.ts'
import { Themed } from '../example-frame.tsx'
import { rowsOf, type VisualProps } from './rows.ts'

/** Un exemple fictif : les licenciés d'un Club par catégorie, trois séries puis « Autres ». */
const PARTS = [
  ['Seniors', 84],
  ['U13', 41],
  ['U11', 36],
  ['Autres', 58],
] as const
const TOTAL = PARTS.reduce((sum, [, n]) => sum + n, 0)

export function Series({ table }: VisualProps) {
  const roles = rowsOf(table).map((r) => r.token)
  const parts = PARTS.map(([name, count], i) => ({
    name,
    count,
    value: count / TOTAL,
    color: `var(--ws-${roles[i]})`,
  }))
  return (
    <Themed>
      <figure className="fd-chart">
        <figcaption>Licenciés par catégorie, données fictives</figcaption>
        <span dangerouslySetInnerHTML={{ __html: ring(parts, 144) }} />
        <ul>
          {parts.map(({ name, count, color }) => (
            <li key={name}>
              <span aria-hidden="true" style={{ backgroundColor: color }} />
              {name} <strong>{count}</strong>
            </li>
          ))}
        </ul>
      </figure>
    </Themed>
  )
}

/** Un montant fictif par sujet, en barres : la longueur dit le montant, la couleur le sujet. */
const AMOUNTS = [12400, 3100, 1850, 2600, 7300]
const euros = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

export function SubjectBars({ table }: VisualProps) {
  const highest = Math.max(...AMOUNTS)
  return (
    <figure className="fd-chart fd-chart--bars">
      <figcaption>Cotisations de la saison par sujet, données fictives</figcaption>
      <ul>
        {rowsOf(table).map(({ token, use }, i) => {
          const amount = AMOUNTS[i] ?? 0
          return (
            <li key={token}>
              <span dangerouslySetInnerHTML={{ __html: use }} />
              <span className="fd-chart__bar" aria-hidden="true">
                <span
                  style={{
                    width: `${(100 * amount) / highest}%`,
                    backgroundColor: `var(--ws-${token})`,
                  }}
                />
              </span>
              {/* DM Sans n'a pas l'espace fine insécable (`narrow-nbsp-unreplaced`). */}
              <strong>{euros.format(amount).replaceAll('\u202f', '\u00a0')}</strong>
            </li>
          )
        })}
      </ul>
    </figure>
  )
}
