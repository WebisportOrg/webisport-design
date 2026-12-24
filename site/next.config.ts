// Le site de documentation du design system (spec #78, ADR 0017) : un export statique, servi par
// GitHub Pages sur design.webisport.com. Il lit les Fiches, le Glossaire et le paquet du même commit
// au build : la racine de Turbopack est celle du dépôt.
import { join } from 'node:path'
import type { NextConfig } from 'next'

const config: NextConfig = {
  output: 'export',
  // `/socle/couleur/` s'écrit `socle/couleur/index.html` : GitHub Pages le sert sans réécriture.
  trailingSlash: true,
  turbopack: { root: join(import.meta.dirname, '..') },
  devIndicators: false,
  // Le typage est une étape à part de `pnpm verifier`.
  typescript: { ignoreBuildErrors: true },
  // Chaque page est légère : quatre ouvriers suffisent, et laissent la machine aux autres étapes.
  experimental: { cpus: 4 },
}

export default config
