// Les versions publiées, telles que les Releases les donnent (récit 15). Sans Releases lues au build
// (hors ligne), le repli renvoie à GitHub.
import { RELEASES_ADDRESS, type Release } from '../lib/releases.ts'
import { Prose } from './blocks.tsx'

const DATE = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' })
export const dateOf = (r: Release) => DATE.format(new Date(`${r.date}T00:00:00Z`))
export const anchorOfRelease = (r: Release) => `v${r.version.replaceAll('.', '-')}`

export function Notes({ release }: { release: Release }) {
  return (
    <>
      {release.html && <Prose html={release.html} />}
      <p className="site-source">
        <a href={release.comparison ?? release.address}>
          {release.comparison
            ? `Tous les changements de la ${release.version} sur GitHub`
            : `La Release ${release.version} sur GitHub`}
        </a>
      </p>
    </>
  )
}

export const ReleasesFallback = () => (
  <p>
    Les notes de version n’ont pas pu être lues à la construction de ce site. Elles sont dans{' '}
    <a href={RELEASES_ADDRESS}>les Releases sur GitHub</a>.
  </p>
)
