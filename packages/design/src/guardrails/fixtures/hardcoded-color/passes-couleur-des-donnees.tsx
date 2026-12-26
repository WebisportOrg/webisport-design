import { inkOn } from '@webisport/design/ink'

/** La couleur vient des données du Club : elle se lit, elle ne s'écrit pas. */
export function SectorTag({ label, color }: { label: string; color?: string }) {
  const style = color ? { backgroundColor: color, color: inkOn(color) } : undefined
  return (
    <span className="bg-background text-text" style={style}>
      {label}
    </span>
  )
}
