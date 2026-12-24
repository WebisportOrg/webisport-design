// Une Puce bascule au clic. En choix unique, une valeur remplace la précédente et la Puce choisie le reste ;
// en choix multiple, chacune bascule pour elle. Retirer une valeur donne le focus à la Puce suivante.
export default function (root) {
  for (const group of root.querySelectorAll('.ws-filter-chips')) {
    group.addEventListener('click', (e) => {
      const chip = e.target.closest('.ws-filter-chip[aria-pressed]')
      const remove = e.target.closest('.ws-filter-chip__remove')
      if (chip && group.matches('.ws-filter-chips--single'))
        for (const other of group.querySelectorAll('[aria-pressed]'))
          other.ariaPressed = String(other === chip)
      else if (chip) chip.ariaPressed = String(chip.ariaPressed !== 'true')
      else if (remove) {
        const removed = remove.closest('.ws-filter-chip')
        const next = removed.nextElementSibling ?? removed.previousElementSibling
        next?.querySelector('.ws-filter-chip__remove').focus()
        removed.remove()
      }
    })
  }
}
