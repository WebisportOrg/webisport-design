export function Remove({ onRemove }: { onRemove: () => void }) {
  return <button type="button" onClick={() => confirm('Supprimer ce match ?') && onRemove()}>Supprimer le match</button>
}
