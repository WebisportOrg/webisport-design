export function Card({ children }: { children: string }) {
  return <div className="bg-surface max-md:shadow-[0_0_0_2px] md:shadow-[2px_3px_0] md:shadow-(color:--ws-error)">{children}</div>
}
