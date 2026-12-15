export function Remove({ onAsk }: { onAsk: () => void }) {
  return <button type="button" onClick={onAsk}>Supprimer le match</button>
}
