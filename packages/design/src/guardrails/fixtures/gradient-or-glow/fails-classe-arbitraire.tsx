export function Card({ children }: { children: string }) {
  return <div className="bg-surface shadow-[0_3px_10px_var(--ws-shadow-color)]">{children}</div>
}
