export function Card({ children }: { children: string }) {
  return <div className="rounded-card bg-surface shadow-soft">{children}</div>
}

export function Menu({ children }: { children: string }) {
  return <div className="border border-line shadow-[var(--ws-shadow-soft)]">{children}</div>
}
