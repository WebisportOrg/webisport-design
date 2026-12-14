export function Shell({ chrome }: { chrome: string }) {
  return <div style={{ '--ws-chrome': chrome } as React.CSSProperties} />
}
