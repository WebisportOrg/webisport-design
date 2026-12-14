export function Close({ onClose }: { onClose: () => void }) {
  return (
    <button type="button" aria-label="Fermer la fiche" onClick={onClose}>
      <span className="material-symbols-rounded" aria-hidden="true">close</span>
    </button>
  )
}
