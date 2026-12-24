// Le Panneau non modal : un Lien `[data-sheet]` de la liste, d'une Table ou du Graphe, l'ouvre ou remplace
// sa fiche, et le focus va à son titre. Fermer, ou Échap quand le focus y est, le rend au Lien de la fiche
// montrée. Un Support suit la même fiche dans son adresse (`?tache=<id>`). Le Panneau modal, lui, est ouvert
// et fermé par le natif.

/** Monte ou descend d'un niveau chaque titre d'une fiche, sans perdre le focus. */
function shiftHeadings(sheet, step) {
  for (const heading of sheet.querySelectorAll('h1, h2, h3, h4, h5')) {
    const next = document.createElement(`h${Number(heading.tagName[1]) + step}`)
    for (const { name, value } of heading.attributes) next.setAttribute(name, value)
    const held = heading === document.activeElement
    next.append(...heading.childNodes)
    heading.replaceWith(next)
    if (held) next.focus()
  }
}

export default function (root, signal) {
  for (const screen of root.querySelectorAll('.ws-sheet-screen')) {
    const sheets = [...screen.querySelectorAll(':scope > .ws-sheet')]
    const links = [...screen.querySelectorAll('[data-sheet]')]
    /** Ce que marque la fiche montrée : sa ligne dans une Table, son libellé dans le Graphe. */
    const markOf = (link) => link.closest('.ws-table__row') ?? link
    const show = (id) => {
      for (const sheet of sheets) sheet.hidden = sheet.id !== id
      for (const link of links) markOf(link).ariaCurrent = link.dataset.sheet === id ? 'true' : null
    }
    const close = () => {
      const shown = links.find((link) => markOf(link).ariaCurrent === 'true')
      show()
      shown.focus()
    }
    for (const link of links)
      link.addEventListener('click', () => {
        const { sheet } = link.dataset
        show(sheet)
        sheets
          .find((s) => s.id === sheet)
          .querySelector('.ws-sheet__title')
          .focus()
      })
    for (const sheet of sheets) {
      for (const button of sheet.querySelectorAll('.ws-sheet__close, .ws-sheet__back'))
        button.addEventListener('click', close)
      sheet.addEventListener('keydown', (e) => {
        // Un Menu ouvert se ferme d'abord, seul.
        if (e.key === 'Escape' && !sheet.querySelector(':popover-open')) close()
      })
    }

    // Sous 1280 px, la fiche est la page : son titre en est le `h1`, ses sections des `h2`.
    const beside = matchMedia('(min-width: 1280px)')
    const shift = (step) => {
      for (const sheet of sheets) shiftHeadings(sheet, step)
    }
    if (!beside.matches) shift(-1)
    beside.addEventListener('change', () => shift(beside.matches ? 1 : -1), { signal })
  }
}
