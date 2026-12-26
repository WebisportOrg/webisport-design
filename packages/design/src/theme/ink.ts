// L'encre d'un aplat, calculée une seule fois ici : la règle de dérivation la pose sur le chrome et
// l'accent, `@webisport/design/tag-ink` sur une Étiquette à la couleur choisie par le Club.
import { contrast } from './contrast.ts'

/** Le niveau visé pour un texte courant : l'AA (WCAG 1.4.3). */
export const AA = 4.5

/** L'encre d'un aplat : celle du Socle qui contraste le plus, ou le noir ou le blanc purs. */
export function inkOn(background: string, inks: { inkLight: string; inkDark: string }): string {
  const best = (candidates: string[]) =>
    candidates.reduce((a, b) => (contrast(b, background) > contrast(a, background) ? b : a))
  const ink = best([inks.inkLight, inks.inkDark])
  return contrast(ink, background) >= AA ? ink : best(['#ffffff', '#000000'])
}
