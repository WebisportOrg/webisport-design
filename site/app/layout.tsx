// La racine du site : un Support de la Gamme Outils, à l'identité Webisport (ADR 0017), en clair
// seulement. Une `0.x` n'est pas indexée (récit 68).
import './site.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { IS_PREVIEW } from '../lib/sheet.ts'
import { SkinHead, SkinSwitcher } from '../skins/skins.tsx'

export const metadata: Metadata = {
  title: { default: 'Design system Webisport', template: '%s – Design system Webisport' },
  description:
    'Le design system de Webisport, Fiche par Fiche : le Socle, la Gamme Outils et la Gamme Publication.',
  ...(IS_PREVIEW ? { robots: { index: false } } : {}),
}

export default function Root({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <SkinHead />
      </head>
      <body>
        {children}
        <SkinSwitcher />
      </body>
    </html>
  )
}
