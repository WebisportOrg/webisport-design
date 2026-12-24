// L'arbre défile seul : à l'ouverture, il se place sur l'entrée de la page (récit 2).

/** Amène l'entrée courante au milieu de ce qui défile, sans faire défiler la page. */
export function showCurrent(scroller: Element | null) {
  const entry = scroller?.querySelector('.site-tree [aria-current="page"]')
  if (!scroller || !entry) return
  const [frame, place] = [scroller.getBoundingClientRect(), entry.getBoundingClientRect()]
  if (place.top >= frame.top && place.bottom <= frame.bottom) return
  scroller.scrollTop += place.top - frame.top - (frame.height - place.height) / 2
}
