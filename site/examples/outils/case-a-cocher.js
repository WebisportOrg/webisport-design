// L'état indéterminé n'a pas d'attribut HTML : il se pose par la propriété `indeterminate`. « Tout
// sélectionner » le prend quand une partie des lignes est cochée, et les coche toutes quand on l'active.
export default function (root) {
  for (const input of root.querySelectorAll('[data-indeterminate]')) input.indeterminate = true

  for (const all of root.querySelectorAll('[data-selects]')) {
    const rows = [...root.querySelectorAll(`input[name="${all.dataset.selects}"]`)]
    const follow = () => {
      const count = rows.filter((row) => row.checked).length
      all.checked = count === rows.length
      all.indeterminate = count > 0 && count < rows.length
    }
    for (const row of rows) row.addEventListener('change', follow)
    all.addEventListener('change', () => {
      for (const row of rows) row.checked = all.checked
    })
    follow()
  }
}
