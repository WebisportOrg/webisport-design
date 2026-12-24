// La Barre suit ses contrôles : les Filtres actifs disent chaque valeur d'un Choix multiple, « Effacer les
// filtres » paraît dès qu'un filtre diffère de sa valeur par défaut, et le résumé d'une Barre repliée les
// compte. La liste filtrée et l'URL sont à l'appelant.
export default function (root) {
  for (const bar of root.querySelectorAll('.ws-filter-bar')) {
    const search = bar.querySelector('[type="search"]')
    const selects = [...bar.querySelectorAll('select')]
    const pickers = [...bar.querySelectorAll('.ws-choice-picker')]
    const chips = [...bar.querySelectorAll('[aria-pressed].ws-filter-chip')]
    const isSingle = (chip) => chip.closest('.ws-filter-chips--single')
    const row = bar.querySelector('.ws-filter-bar__active')
    const list = row?.querySelector('.ws-filter-chips__list')
    const reset = bar.querySelector('[data-reset]')
    const summary = bar.querySelector('.ws-disclosure__detail')
    const checkedIn = (picker) => [...picker.querySelectorAll(':checked')]
    const all = () => pickers.flatMap(checkedIn)

    const update = () => {
      const pressed = chips.filter((c) => c.ariaPressed === 'true')
      const count =
        selects.filter((s) => s.selectedIndex > 0).length +
        pickers.filter((p) => checkedIn(p).length > 0).length +
        (pressed.some((c) => !isSingle(c) || c.previousElementSibling) ? 1 : 0)
      reset.hidden = count === 0 && search.value === ''
      if (summary)
        summary.textContent =
          count === 0 ? 'Aucun filtre' : `${count} filtre${count > 1 ? 's actifs' : ' actif'}`
      if (!row) return
      row.hidden = all().length === 0
      const model = list.firstElementChild
      list.replaceChildren(
        ...all().map((box) => {
          const chip = model.cloneNode(true)
          const name = box.parentElement.textContent.trim()
          chip.firstChild.textContent = name
          chip.querySelector('button').ariaLabel = `Retirer le filtre ${name}`
          return chip
        }),
      )
      // Une rangée vide garde son modèle, masqué avec elle.
      if (row.hidden) list.append(model)
    }

    const uncheck = (box) => {
      box.checked = false
      box.dispatchEvent(new Event('change', { bubbles: true }))
    }
    bar.addEventListener('input', update)
    bar.addEventListener('change', update)
    bar.addEventListener('click', () => queueMicrotask(update))
    row?.addEventListener(
      'click',
      (e) => {
        const remove = e.target.closest('.ws-filter-chip__remove')
        if (!remove) return
        e.stopPropagation()
        const at = [...list.children].indexOf(remove.parentElement)
        const box = all()[at]
        uncheck(box)
        const next = row.hidden ? undefined : (list.children[at] ?? list.lastElementChild)
        const from = box.closest('.ws-choice-picker').querySelector('summary')
        ;(next?.querySelector('button') ?? from).focus()
      },
      true,
    )
    reset.addEventListener('click', () => {
      search.value = ''
      search.dispatchEvent(new Event('input', { bubbles: true }))
      for (const select of selects) select.selectedIndex = 0
      for (const box of all()) uncheck(box)
      for (const chip of chips)
        chip.ariaPressed = String(Boolean(isSingle(chip) && !chip.previousElementSibling))
      search.focus()
    })
  }
}
