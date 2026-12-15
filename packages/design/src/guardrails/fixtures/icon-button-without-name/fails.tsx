export function Close({ onClose }: { onClose: () => void }) {
  return (
    <button type="button" onClick={onClose}>
      <span className="material-symbols-rounded" aria-hidden="true">close</span>
    </button>
  )
}
