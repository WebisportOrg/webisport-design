// Le statut d'une Fiche, en Statut (Fiche Statut) : toujours une icône et un mot. Le ton suit la
// Fiche : « Prête » est abouti, le reste est neutre et son icône dit où en est la Fiche.
import { Icon, type IconName } from './icon.tsx'

const ICONS: Record<string, IconName> = {
  Brouillon: 'edit',
  Spécifiée: 'play_arrow',
  Prête: 'check',
  Dépréciée: 'close',
}

export function Status({ status }: { status: string }) {
  return (
    <span className="site-status" data-tone={status === 'Prête' ? 'success' : 'neutral'}>
      <Icon name={ICONS[status] ?? 'circle'} size={16} />
      {status}
    </span>
  )
}
