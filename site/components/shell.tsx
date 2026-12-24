// L'habillage de chaque page (spec #78, « La structure des pages ») : la barre de tête avec
// l'Emblème, la navigation, la recherche et la version ; le pied de page. Sur écran étroit, la
// navigation et l'arbre passent dans un menu.

import emblem from '@webisport/design/identite/embleme.svg'
import logo from '@webisport/design/identite/logo.svg'
import type { ReactNode } from 'react'
import { IS_PREVIEW, REPOSITORY, VERSION } from '../lib/sheet.ts'
import { Icon } from './icon.tsx'
import { Search } from './search.tsx'
import { Tree } from './tree.tsx'

/**
 * « Thèmes de Club » et « Bien démarrer » mènent, en attendant leurs pages (#85), à ce que la doc en
 * dit déjà.
 */
const NAVIGATION: [string, string][] = [
  ['Socle', '/socle/'],
  ['Outils', '/outils/'],
  ['Publication', '/publication/'],
  ['Thèmes de Club', '/socle/couleur/#le-thème-de-club'],
  ['Bien démarrer', '/#bien-demarrer'],
]

const FOOTER: [string, string][] = [
  ['Nouveautés', '/nouveautes/'],
  ['Glossaire', '/glossaire/'],
]

function Navigation({ current, label }: { current: string | undefined; label: string }) {
  return (
    <nav className="site-nav" aria-label={label}>
      <ul>
        {NAVIGATION.map(([name, address]) => {
          const isPage = current === address
          const isPart = /^\/\w+\/$/.test(address) && current?.startsWith(address)
          return (
            <li key={address}>
              <a href={address} aria-current={isPage ? 'page' : isPart ? 'true' : undefined}>
                {name}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function Version() {
  return (
    <a className="site-version" href="/nouveautes/">
      v{VERSION}
      {IS_PREVIEW && ', préversion'}
    </a>
  )
}

export function Shell({
  current,
  children,
}: {
  /** L'adresse de la page, pour la navigation et l'arbre. */
  current?: string
  children: ReactNode
}) {
  return (
    <>
      <a className="site-skip" href="#contenu">
        Aller au contenu
      </a>
      <header className="site-header">
        <a className="site-brand" href="/">
          <span className="site-brand__emblem">
            <img src={emblem.src} alt="" width={32} height={30} />
          </span>
          <span className="site-brand__name">
            Webisport <span>Design system</span>
          </span>
        </a>
        <Navigation current={current} label="Parties du design system" />
        <Search icon={<Icon name="search" />} />
        <Version />
        <details className="site-menu">
          <summary>
            <Icon name="menu" size={24} />
            <span>Menu</span>
          </summary>
          <div className="site-menu__panel">
            <Navigation current={current} label="Parties du design system, menu" />
            <Tree current={current} />
          </div>
        </details>
      </header>
      {children}
      <footer className="site-footer">
        <img src={logo.src} alt="Webisport, Solutions digitales" width={96} height={96} />
        <div>
          <p>
            Le design system de Webisport, version {VERSION}. Le code est sous licence MIT ; le nom,
            le logo, l’Emblème et Néo restent réservés.
          </p>
          <nav aria-label="Pages du site">
            <ul>
              {FOOTER.map(([name, address]) => (
                <li key={address}>
                  <a href={address}>{name}</a>
                </li>
              ))}
              <li>
                <a href={REPOSITORY}>Le dépôt sur GitHub</a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    </>
  )
}
