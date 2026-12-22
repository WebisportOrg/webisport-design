export function Field({ children }: { children: string }) {
  return (
    <div className="hover:shadow-hard focus-visible:shadow-[0_0_0_2px] focus-visible:shadow-error">
      <p className="hover:shadow-[2px_3px_0] focus:shadow-[inset_4px_0_0] focus:shadow-warning-solid">{children}</p>
    </div>
  )
}
