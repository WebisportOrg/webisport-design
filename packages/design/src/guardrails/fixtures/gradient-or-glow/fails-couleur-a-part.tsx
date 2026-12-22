export function Card({ children }: { children: string }) {
  return <div className="bg-surface shadow-[2px_3px_0] shadow-error">{children}</div>
}
