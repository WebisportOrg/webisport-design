export function Card({ children }: { children: string }) {
  return <div className="bg-surface hover:shadow-hard hover:shadow-error">{children}</div>
}
