// Le tri d'une Table, et le compte des lignes cochées. Un Support trie chez l'appelant, et garde le tri
// dans l'URL ; ici, les lignes montrées suffisent. La colonne triée porte `aria-sort`, le focus reste sur
// le bouton pressé, et une zone `role="status"` dit le résultat.
const collator = new Intl.Collator('fr', { numeric: true })

/** La valeur d'une cellule : sa date, son nombre, ou son texte. */
function valueOf(cell) {
  const date = cell.querySelector('time')?.dateTime
  if (date) return date
  const text = (cell.querySelector('a') ?? cell).textContent.trim()
  return cell.matches('.ws-table__cell--numeric') ? text.replace(/\D/g, '') : text
}

export default function (root) {
  for (const table of root.querySelectorAll('.ws-table__table:has(.ws-table__sort)')) {
    const body = table.querySelector('.ws-table__body')
    const status = root.querySelector('[data-sorted]')
    for (const button of table.querySelectorAll('.ws-table__sort'))
      button.addEventListener('click', () => {
        const header = button.closest('th')
        const up = header.ariaSort !== 'ascending'
        for (const other of table.querySelectorAll('th:has(.ws-table__sort)')) {
          const icon = other.querySelector('.ws-icon')
          icon.className = 'ws-icon ws-icon--unfold_more'
          other.removeAttribute('aria-sort')
          if (other !== header) continue
          other.ariaSort = up ? 'ascending' : 'descending'
          icon.className = `ws-icon ws-icon--arrow_${up ? 'upward' : 'downward'}`
        }
        const at = header.cellIndex
        const rows = [...body.rows].sort((a, b) =>
          collator.compare(valueOf(a.cells[at]), valueOf(b.cells[at])),
        )
        body.append(...(up ? rows : rows.reverse()))
        const column = button.textContent.trim().toLowerCase()
        status.textContent = `${status.dataset.sorted} ${column}${up ? '' : ', ordre inversé'}`
      })
  }

  for (const selection of root.querySelectorAll('.ws-table-selection')) {
    const count = selection.querySelector('[role="status"]')
    const zone = selection.parentElement
    zone.addEventListener('change', () => {
      const checked = zone.querySelectorAll('.ws-table__cell--select :checked').length
      selection.hidden = checked === 0
      count.textContent = checked > 1 ? `${checked} licenciés cochés` : `${checked} licencié coché`
    })
  }
}
