'use client'
// Le menu des écrans étroits. `<details>` l'ouvre et le ferme sans script ; ici, ce que fait un tiroir de
// navigation (Fiche Barre latérale) : Échap le ferme et rend le focus à « Menu », le quitter le ferme.
import type { ReactNode } from 'react'
import { showCurrent } from '../lib/tree-place.ts'

export function Menu({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <details
      className="site-menu"
      onToggle={(e) => showCurrent(e.currentTarget.querySelector('.site-menu__panel'))}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !e.currentTarget.open) return
        e.currentTarget.open = false
        e.currentTarget.querySelector('summary')?.focus()
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          e.currentTarget.open = false
      }}
    >
      <summary>
        {icon}
        <span>Menu</span>
      </summary>
      <div className="site-menu__panel">{children}</div>
    </details>
  )
}
