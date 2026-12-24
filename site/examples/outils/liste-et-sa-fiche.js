// La liste suit ses filtres : une Carte de la Bande, la recherche et les Listes de choix la restreignent
// ensemble, tout filtre ramène à la première page, et une région `role="status"` dit le résultat. Les
// chiffres de la Bande suivent les autres filtres. Un Support garde aussi tout cela dans son adresse.
const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export default function (root) {
  for (const page of root.querySelectorAll('[data-page-size]')) {
    const size = Number(page.dataset.pageSize)
    const { one, many } = page.dataset
    const rows = () => [...page.querySelectorAll('.ws-table__row[data-status]')]
    const cards = [...page.querySelectorAll('.ws-number-card[data-status]')]
    const search = page.querySelector('[type="search"]')
    const selects = [...page.querySelectorAll('.ws-filter-bar select')]
    const pages = page.querySelector('.ws-pagination')
    const status = page.querySelector('[data-result]')
    const empty = page.querySelector('[data-empty]')
    const reset = page.querySelector('[data-reset]')
    let at = 1

    const isKept = (row) =>
      plain(row.querySelector('th').textContent).includes(plain(search.value.trim())) &&
      selects.every((s) => s.selectedIndex === 0 || row.dataset[s.name] === s.value)
    const count = (n) => `${n}\u00a0${n > 1 ? many : one}`

    const show = () => {
      const kept = rows().filter(isKept)
      const chosen = cards.find((c) => c.ariaPressed === 'true')?.dataset.status
      const listed = kept.filter((row) => !chosen || row.dataset.status === chosen)
      const last = Math.max(1, Math.ceil(listed.length / size))
      at = Math.min(at, last)
      const from = (at - 1) * size
      const shown = listed.slice(from, from + size)
      for (const row of rows()) row.hidden = !shown.includes(row)
      for (const card of cards) {
        const n = kept.filter((row) => row.dataset.status === card.dataset.status).length
        card.querySelector('.ws-number-card__value').textContent = n
        card.querySelector('.ws-visually-hidden').textContent = `${n} ${card.dataset.status}`
      }
      empty.hidden = listed.length > 0
      pages.hidden = last === 1
      pages.querySelector('.ws-pagination__range').textContent =
        `${from + 1} à ${from + shown.length} sur ${count(listed.length)}`
      pages.querySelector('.ws-pagination__short').textContent = `Page ${at} sur ${last}`
      for (const number of pages.querySelectorAll('[data-page]')) {
        const isCurrent = Number(number.dataset.page) === at
        number.parentElement.hidden = Number(number.dataset.page) > last
        if (isCurrent) number.setAttribute('aria-current', 'page')
        else number.removeAttribute('aria-current')
      }
      for (const step of pages.querySelectorAll('[data-step]')) {
        const isEnd = Number(step.dataset.step) < 0 ? at === 1 : at === last
        step.ariaDisabled = isEnd ? 'true' : null
      }
      return listed.length
    }
    const filter = () => {
      at = 1
      status.textContent = count(show())
    }

    for (const card of cards) card.addEventListener('click', () => queueMicrotask(filter))
    page.querySelector('.ws-filter-bar').addEventListener('input', filter)
    reset.addEventListener('click', () => queueMicrotask(filter))
    // Une recherche vidée par Échap, ou par son bouton, ne dit rien d'elle-même.
    search.addEventListener('keydown', (e) => e.key === 'Escape' && queueMicrotask(filter))
    search.parentElement
      .querySelector('.ws-text-field__action')
      .addEventListener('click', () => queueMicrotask(filter))
    // Sans résultat, l'État vide retire aussi le filtre de la Bande.
    empty.querySelector('button').addEventListener('click', () => {
      for (const card of cards) card.ariaPressed = 'false'
      reset.click()
    })
    for (const sort of page.querySelectorAll('.ws-table__sort'))
      sort.addEventListener('click', () => {
        at = 1
        show()
      })
    for (const link of pages.querySelectorAll('[data-page], [data-step]'))
      link.addEventListener('click', (e) => {
        e.preventDefault()
        if (link.ariaDisabled === 'true') return
        at = link.dataset.page ? Number(link.dataset.page) : at + Number(link.dataset.step)
        show()
        status.textContent = pages.querySelector('.ws-pagination__range').textContent
      })
  }
}
