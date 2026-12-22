export function Field({ children }: { children: string }) {
  return (
    <div>
      <p className="hover:shadow-hard focus-visible:shadow-[0_0_0_2px] focus-visible:shadow-error">{children}</p>
      <p className="hover:shadow-[2px_3px_0] focus:shadow-[inset_4px_0_0] focus:shadow-warning-solid">{children}</p>
      <p className="md:shadow-hard max-md:shadow-error">{children}</p>
      <p className="md:shadow-soft max-md:shadow-[currentColor_0_0_0_2px] max-md:shadow-error">{children}</p>
      <p className="hover:shadow-hard focus:shadow-error">{children}</p>
      <p className="shadow-hard hover:shadow-error-solid">{children}</p>
      <p className="shadow-error hover:shadow-hard">{children}</p>
      <p className="md:shadow-hard md:shadow-[currentColor_0_0_0_2px] md:shadow-error">{children}</p>
      <p className="hover:shadow-hard dark:hover:shadow-error">{children}</p>
    </div>
  )
}
