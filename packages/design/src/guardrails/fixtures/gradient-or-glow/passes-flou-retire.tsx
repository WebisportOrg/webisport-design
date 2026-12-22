export function Veil({ children }: { children: string }) {
  return (
    <div className="bg-surface backdrop-blur-none">
      <p className="md:blur-none">{children}</p>
    </div>
  )
}
