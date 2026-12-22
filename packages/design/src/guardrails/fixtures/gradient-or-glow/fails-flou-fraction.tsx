export function Veil({ children }: { children: string }) {
  return <div className="bg-surface blur-[0.5px]">{children}</div>
}
