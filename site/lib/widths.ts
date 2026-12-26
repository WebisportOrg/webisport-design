// Les largeurs où un exemple se montre. La page, ses planches (`pnpm site:exemples`) et la vérification du
// site les partagent : une planche plus large que la colonne cacherait la forme que la page donne vraiment.
// La vérification compare les deux premières à la page construite.
import type { Fragment } from '../../coherence/exemples.ts'

/** Le cadre d'un exemple dans la colonne de lecture, sur un écran de 1440 px. */
export const COLUMN = 806
/** Le même cadre, sur un téléphone de 390 px. */
export const PHONE_COLUMN = 324
/** Un exemple `app` ou `telephone`, sauf la forme de l'app sur grand écran (`app` et `large`). */
export const PHONE = 390
/** Un exemple `large` : un écran de bureau, réduit à la colonne. */
export const DESKTOP = 1280
/** Sous cette largeur, un exemple plus large que la colonne ne se réduit plus : il en prend la largeur. */
export const NARROW = 640

type Shown = Pick<Fragment, 'options' | 'width'>

/** La largeur propre d'un exemple plus large que la colonne ; aucune pour les autres. */
export const reducedFrom = ({ options, width }: Shown) =>
  width ?? (options.includes('large') ? DESKTOP : undefined)

export const isPhone = ({ options }: Shown) =>
  !options.includes('large') && (options.includes('app') || options.includes('telephone'))

/** La largeur où un exemple se met en page dans le site, sur un écran de bureau. */
export const widthOf = (example: Shown) =>
  isPhone(example) ? PHONE : (reducedFrom(example) ?? COLUMN)
