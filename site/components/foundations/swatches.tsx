// Une couleur et ce qu'on en dit : son nom, sa valeur, son emploi (récit 45). Le même nuancier sert aux
// Fondations et à l'outil à deux couleurs, dans la page comme au build.
import type { ReactNode } from 'react'

export interface Swatch {
  token: string
  value: string
  /** Du HTML tiré de la doc ou de la source. */
  use: string
  /** L'encre à poser dessus, si c'est un aplat qui en porte une. */
  ink?: string
}

/** Le nuancier des rôles d'un Thème, avec ce que la source en dit. */
export function roleSwatches(
  roles: { role: string; description: string }[],
  values: [string, string][],
): Swatch[] {
  const byRole = new Map(values)
  return roles.map(({ role, description }) => {
    // L'encre d'un aplat est le rôle `on-…` du même nom.
    const ink = byRole.get(`on-${role}`)
    return { token: role, value: byRole.get(role) ?? '', use: description, ...(ink ? { ink } : {}) }
  })
}

/** Un calque translucide se juge sur ce qu'il couvre : le chrome, puis la surface, sans lui et avec. */
const Layer = ({ value }: { value: string }) => (
  <span className="fd-swatch__layer">
    {['chrome', 'surface'].map((ground) => (
      <span key={ground} data-ground={ground}>
        <span style={{ backgroundColor: value }} />
      </span>
    ))}
  </span>
)

export function Swatches({ swatches, label }: { swatches: Swatch[]; label?: string | undefined }) {
  return (
    <ul className="fd-swatches" aria-label={label}>
      {swatches.map(({ token, value, use, ink }) => (
        <li key={token}>
          <span
            className="fd-swatch"
            aria-hidden="true"
            style={{ backgroundColor: value.startsWith('rgba') ? undefined : value, color: ink }}
          >
            {value.startsWith('rgba') ? <Layer value={value} /> : ink && 'Aa'}
          </span>
          <code>{token}</code> <span className="fd-value">{value}</span>
          <p dangerouslySetInnerHTML={{ __html: use }} />
        </li>
      ))}
    </ul>
  )
}

/**
 * Une paire rendue telle quelle : « Aa » pour un texte, un aplat pour un élément qui n'en porte pas.
 * `on` empile ses fonds, du plus bas au plus haut.
 */
export function PairSample({
  color,
  on,
  isText,
}: {
  color: string
  on: string[]
  isText: boolean
}) {
  const content: ReactNode = isText ? (
    <span style={{ color }}>Aa</span>
  ) : (
    <span className="fd-pair__shape" style={{ backgroundColor: color }} />
  )
  return (
    <span className="fd-pair" aria-hidden="true">
      {on.reduceRight(
        (inside, backgroundColor) => (
          <span style={{ backgroundColor }}>{inside}</span>
        ),
        content,
      )}
    </span>
  )
}
