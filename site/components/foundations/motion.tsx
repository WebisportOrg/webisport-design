// Le Mouvement (récits 47 et 48) : les durées et les courbes de la Fiche, à jouer à la demande.
import { token } from '../../lib/data.ts'
import { Icon } from '../icon.tsx'
import { MotionPlayer } from './motion-player.tsx'
import { rowsOf, type VisualProps } from './rows.ts'

/** Une courbe de Bézier, tracée : le temps va vers la droite, le chemin parcouru vers le haut. */
function Curve({ points: [x1 = 0, y1 = 0, x2 = 1, y2 = 1] }: { points: number[] }) {
  const y = (v: number) => 40 - 40 * v
  return (
    <svg className="fd-curve" viewBox="-2 -2 44 44" aria-hidden="true">
      <path d="M0 0V40H40" />
      <path d={`M0 40C${40 * x1} ${y(y1)} ${40 * x2} ${y(y2)} 40 0`} />
    </svg>
  )
}

export function Motion({ table }: VisualProps) {
  const rows = rowsOf(table).map((row) => {
    const { type, valeur } = token(row.token)
    return {
      ...row,
      kind: type === 'duration' ? ('duration' as const) : ('easing' as const),
      ...(type === 'cubicBezier' ? { curve: <Curve points={valeur} /> } : {}),
    }
  })
  return <MotionPlayer rows={rows} play={<Icon name="play_arrow" />} />
}
