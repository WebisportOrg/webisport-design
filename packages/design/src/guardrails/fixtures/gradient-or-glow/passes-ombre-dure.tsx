export function NumberBox({ children }: { children: string }) {
  return (
    <div className="bg-error-tint text-error shadow-hard">
      <div className="shadow-[2px_3px_0_0_var(--ws-shadow-color)]">{children}</div>
      <div className="shadow-[inset_4px_0_0_var(--ws-error)]">{children}</div>
    </div>
  )
}
