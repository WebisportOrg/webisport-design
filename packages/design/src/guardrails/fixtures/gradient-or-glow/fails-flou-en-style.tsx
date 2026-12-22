export function Veil({ children }: { children: string }) {
  return <div style={{ backdropFilter: 'blur(4px)' }}>{children}</div>
}
