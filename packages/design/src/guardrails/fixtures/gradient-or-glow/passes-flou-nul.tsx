export function Veil({ children }: { children: string }) {
  return (
    <div className="bg-surface backdrop-blur-[0px] md:[backdrop-filter:blur(0px)]">
      <p className="blur-[0]" style={{ backdropFilter: 'blur(0px)' }}>{children}</p>
    </div>
  )
}
