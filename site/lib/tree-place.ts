// L'arbre défile seul : à l'ouverture, il se place sur l'entrée de la page (récit 2).

/** Amène l'entrée courante au milieu de ce qui défile, sans faire défiler la page. */
export function showCurrent(scroller: Element | null) {
  const entry = scroller?.querySelector('.site-tree [aria-current="page"]')
  if (!scroller || !entry) return
  const [frame, place] = [scroller.getBoundingClientRect(), entry.getBoundingClientRect()]
  // Sous la barre de tête, l'arbre descend plus bas que la fenêtre : seul compte ce qui s'en voit.
  const height = Math.min(frame.bottom, window.innerHeight) - frame.top
  if (place.top >= frame.top && place.bottom <= frame.top + height) return
  scroller.scrollTop += place.top - frame.top - (height - place.height) / 2
}
