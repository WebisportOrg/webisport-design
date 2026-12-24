// Le Panneau non modal : le Lien d'une ligne l'ouvre ou remplace sa fiche, et le focus va à son titre.
// Fermer, ou Échap quand le focus y est, le rend au Lien de la fiche montrée. Un Support suit la même
// fiche dans son adresse (`?tache=<id>`). Le Panneau modal, lui, est ouvert et fermé par le natif.
export default function (root) {
  for (const screen of root.querySelectorAll('.ws-sheet-screen')) {
    const sheets = [...screen.querySelectorAll(':scope > .ws-sheet')]
    const rows = [...screen.querySelectorAll('.ws-table__row:has([data-sheet])')]
    const linkOf = (row) => row.querySelector('[data-sheet]')
    const show = (id) => {
      for (const sheet of sheets) sheet.hidden = sheet.id !== id
      for (const row of rows) row.ariaCurrent = linkOf(row).dataset.sheet === id ? 'true' : null
    }
    const close = () => {
      const shown = rows.find((row) => row.ariaCurrent === 'true')
      show()
      linkOf(shown).focus()
    }
    for (const row of rows)
      linkOf(row).addEventListener('click', () => {
        const { sheet } = linkOf(row).dataset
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
  }
}
