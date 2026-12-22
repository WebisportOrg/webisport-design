export function Veil({ children }: { children: string }) {
  return <div className="bg-surface md:[backdrop-filter:blur(4px)]">{children}</div>
}
