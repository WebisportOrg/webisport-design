// Une icône Material Symbols Rounded, au contour (Apache 2.0), copiée de Google Fonts dans
// `site/icons/` et posée en SVG dans la page : rien ne se charge d'un tiers. Toujours décorative :
// le texte à côté nomme ce qu'elle montre.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export type IconName =
  | 'add'
  | 'arrow_back'
  | 'arrow_forward'
  | 'check'
  | 'check_circle'
  | 'chevron_right'
  | 'circle'
  | 'close'
  | 'edit'
  | 'error'
  | 'event'
  | 'expand_more'
  | 'info'
  | 'lock'
  | 'menu'
  | 'open_in_new'
  | 'palette'
  | 'play_arrow'
  | 'search'
  | 'smartphone'
  | 'view_quilt'
  | 'warning'
  | 'widgets'

const paths = new Map<IconName, string>()

function pathOf(name: IconName): string {
  const known = paths.get(name)
  if (known) return known
  const svg = readFileSync(join(process.cwd(), 'icons', `${name}.svg`), 'utf8')
  const path = /<path d="([^"]+)"/.exec(svg)?.[1]
  if (!path) throw new Error(`site/icons/${name}.svg : tracé introuvable`)
  paths.set(name, path)
  return path
}

export function Icon({ name, size = 20 }: { name: IconName; size?: 16 | 20 | 24 }) {
  return (
    <svg
      aria-hidden="true"
      className="site-icon"
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill="currentColor"
    >
      <path d={pathOf(name)} />
    </svg>
  )
}
