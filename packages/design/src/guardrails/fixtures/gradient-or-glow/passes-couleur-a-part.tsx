export function Field({ children }: { children: string }) {
  return (
    <div className="bg-surface shadow-[0_0_0_2px] shadow-error">
      <p className="shadow-[inset_4px_0_0] shadow-warning-solid">{children}</p>
      <p className="shadow-[4px_0_0_0_inset] shadow-success-solid">{children}</p>
      <p className="shadow-hard focus-visible:shadow-[0_0_0_2px] focus-visible:shadow-error">{children}</p>
      <p className="shadow-hard shadow-[0px_0px_0_2px] shadow-error">{children}</p>
      <p className="hover:shadow-error-solid">{children}</p>
    </div>
  )
}
