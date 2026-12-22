export function Card({ children }: { children: string }) {
  return <div className="bg-surface shadow-hard hover:shadow-error-solid">{children}</div>
}
