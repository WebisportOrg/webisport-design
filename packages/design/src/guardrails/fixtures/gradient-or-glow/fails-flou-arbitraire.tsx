export function Veil({ children }: { children: string }) {
  return <div className="bg-surface backdrop-blur-[4px]">{children}</div>
}
