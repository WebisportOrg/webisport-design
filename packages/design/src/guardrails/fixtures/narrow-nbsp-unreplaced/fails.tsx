export function Amount({ value }: { value: number }) {
  return <span>{new Intl.NumberFormat('fr-FR').format(value)}</span>
}
