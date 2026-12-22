export function Card({ children }: { children: string }) {
  return <div className="bg-surface shadow-hard shadow-[color:var(--ws-error-solid)]">{children}</div>
}
