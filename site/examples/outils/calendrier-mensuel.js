// Le Calendrier d'un mois : la grille ARIA, à un seul arrêt de tabulation, et l'agenda, qui prend sa
// place sous 768 px. Ses éléments sont ceux que l'agenda porte déjà dans la page. Un Support reflète le
// mois dans son adresse (`?mois=2027-01`).
const SHORT = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.']
const LONG = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
const MONTHS =
  'Janvier Février Mars Avril Mai Juin Juillet Août Septembre Octobre Novembre Décembre'.split(' ')
const WEEKDAYS = 'Lundi Mardi Mercredi Jeudi Vendredi Samedi Dimanche'.split(' ')
const VISIBLE = 3

const at = (year, month, day) => new Date(Date.UTC(year, month, day))
const iso = (date) => date.toISOString().slice(0, 10)
const plus = (date, days) => at(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + days)
/** Le rang d'un jour dans sa semaine, du lundi au dimanche. */
const rank = (date) => (date.getUTCDay() + 6) % 7
const say = (date, options) => date.toLocaleDateString('fr', { ...options, timeZone: 'UTC' })
const ordinal = (text) => text.replace(/\b1 (?=\p{L})/u, '1er ')

export const monthName = (date) => `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`
const fullDate = (date) =>
  ordinal(
    `${WEEKDAYS[rank(date)]} ${say(date, { day: 'numeric', month: 'long', year: 'numeric' })}`,
  )

/** Les semaines du mois, jours voisins compris, puis ses éléments en grille et en agenda. */
export function monthHtml(first, itemsOf, today, id) {
  const month = first.getUTCMonth()
  const last = at(first.getUTCFullYear(), month + 1, 0)
  const weeks = []
  for (let day = plus(first, -rank(first)); day <= last; day = plus(day, 7))
    weeks.push(Array.from({ length: 7 }, (_, i) => plus(day, i)))
  const number = (day) =>
    `<span class="ws-calendar__number${iso(day) === today ? ' ws-calendar__number--today' : ''}">${day.getUTCDate()}</span>`

  const cell = (day) => {
    if (day.getUTCMonth() !== month)
      return `      <div class="ws-calendar__cell ws-calendar__cell--outside" role="gridcell" aria-disabled="true">
        <div class="ws-calendar__day">${number(day)}</div>
      </div>\n`
    const items = itemsOf(iso(day))
    const count = items.length === 1 ? '1 élément' : items.length > 1 && `${items.length} éléments`
    const name = [fullDate(day), iso(day) === today && 'aujourd’hui', count].filter(Boolean)
    const shown = items.length > VISIBLE ? items.slice(0, VISIBLE - 1) : items
    const rest = items.length - shown.length
    const more = rest
      ? `          <li>
            <button type="button" class="ws-button ws-button--quiet ws-button--compact ws-calendar__more" tabindex="-1">+&nbsp;${rest} autres</button>
          </li>\n`
      : ''
    const list = items.length
      ? `
        <ul class="ws-calendar__items">
${shown.map((item) => `          <li>${item.replace('<button ', '<button tabindex="-1" ')}</li>\n`).join('')}${more}        </ul>
      `
      : ''
    // Le nom est celui d'un groupe dans la cellule, qui le reprend pour le sien.
    return `      <div class="ws-calendar__cell" role="gridcell">
        <div class="ws-calendar__day" role="group" tabindex="-1" data-date="${iso(day)}" aria-label="${name.join(', ')}">${number(day)}${list}</div>
      </div>\n`
  }
  const grid = `<div class="ws-calendar__grid" role="grid" aria-labelledby="${id}">
    <div class="ws-calendar__week" role="row">
${SHORT.map((day, i) => `      <div class="ws-calendar__weekday" role="columnheader" aria-label="${LONG[i]}">${day}</div>\n`).join('')}    </div>
${weeks.map((week) => `    <div class="ws-calendar__week" role="row">\n${week.map(cell).join('')}    </div>\n`).join('')}  </div>`

  const agendaWeek = (week, i) => {
    const days = week.filter((day) => day.getUTCMonth() === month)
    const end = say(days.at(-1), { day: 'numeric', month: 'long' })
    const title = days.length === 1 ? `Le ${ordinal(end)}` : `Du ${days[0].getUTCDate()} au ${end}`
    const busy = days.filter((day) => itemsOf(iso(day)).length > 0)
    const list = busy.map(
      (day) => `      <div class="ws-calendar__agenda-day">
        <p class="ws-calendar__agenda-date">${SHORT[rank(day)]}${number(day)}</p>
        <ul class="ws-calendar__items" data-date="${iso(day)}" aria-label="${fullDate(day)}">
${itemsOf(iso(day))
  .map((item) => `          <li>${item}</li>\n`)
  .join('')}        </ul>
      </div>\n`,
    )
    return `    <section class="ws-calendar__agenda-week" aria-labelledby="${id}-semaine-${i}">
      <h3 class="ws-calendar__agenda-title" id="${id}-semaine-${i}">${title.replace('Du 1 ', 'Du 1er ')}</h3>
${list.join('') || '      <p class="ws-calendar__nothing">Rien cette semaine.</p>\n'}    </section>\n`
  }
  const agenda = `<div class="ws-calendar__agenda">\n${weeks.map(agendaWeek).join('')}  </div>`
  return { grid, agenda }
}

export default function (root) {
  for (const calendar of root.querySelectorAll('.ws-calendar[data-month]')) {
    const { month, today } = calendar.dataset
    const title = calendar.querySelector('.ws-calendar__month')
    const empty = calendar.querySelector('.ws-calendar__empty')
    const status = calendar.querySelector('[role="status"]')
    const dialog = calendar.querySelector('.ws-dialog')
    const items = new Map()
    for (const list of calendar.querySelectorAll('.ws-calendar__agenda [data-date]'))
      items.set(
        list.dataset.date,
        [...list.children].map((li) => li.innerHTML),
      )
    const itemsOf = (date) => items.get(date) ?? []
    let first = new Date(`${month}-01T00:00:00Z`)
    let active

    const days = () => [...calendar.querySelectorAll('.ws-calendar__day[data-date]')]
    const cellOf = (date) => days().find((day) => day.dataset.date === date)
    /** Le seul jour que Tab atteint. */
    const point = (date) => {
      active = date
      for (const day of days()) day.tabIndex = day.dataset.date === date ? 0 : -1
    }
    const start = () => point(cellOf(today) ? today : iso(first))
    const show = (date) => {
      first = at(date.getUTCFullYear(), date.getUTCMonth(), 1)
      const { grid, agenda } = monthHtml(first, itemsOf, today, title.id)
      calendar.querySelector('.ws-calendar__grid').outerHTML = grid
      calendar.querySelector('.ws-calendar__agenda').outerHTML = agenda
      title.textContent = monthName(first)
      status.textContent = title.textContent
      const has = [...items.keys()].some((key) => key.startsWith(iso(first).slice(0, 7)))
      empty.hidden = has
      empty.textContent = `Rien de prévu en ${say(first, { month: 'long' })}.`
      start()
    }
    for (const arrow of calendar.querySelectorAll('[data-step]'))
      arrow.addEventListener('click', () =>
        show(at(first.getUTCFullYear(), first.getUTCMonth() + Number(arrow.dataset.step), 1)),
      )

    /** Pose le focus sur un jour, dans son mois : jamais sur un jour d'un mois voisin. */
    const go = (date) => {
      if (date.getUTCMonth() !== first.getUTCMonth()) show(date)
      point(iso(date))
      cellOf(iso(date)).focus()
    }
    /** Le même jour, un mois plus loin, ou le dernier du mois s'il manque. */
    const sameDay = (date, months) => {
      const [year, target] = [date.getUTCFullYear(), date.getUTCMonth() + months]
      const end = at(year, target + 1, 0).getUTCDate()
      return at(year, target, Math.min(date.getUTCDate(), end))
    }
    const contents = (day) => [...day.querySelectorAll('button')]
    const leave = (day) => {
      for (const button of contents(day)) button.tabIndex = -1
    }

    calendar.addEventListener('keydown', (e) => {
      const day = e.target.closest?.('.ws-calendar__day')
      if (!day) return
      if (e.target !== day) {
        if (e.key !== 'Escape') return
        leave(day)
        day.focus()
        return
      }
      const date = new Date(`${active}T00:00:00Z`)
      const moves = {
        ArrowLeft: () => plus(date, -1),
        ArrowRight: () => plus(date, 1),
        ArrowUp: () => plus(date, -7),
        ArrowDown: () => plus(date, 7),
        Home: () => plus(date, -rank(date)),
        End: () => plus(date, 6 - rank(date)),
        PageUp: () => sameDay(date, -1),
        PageDown: () => sameDay(date, 1),
      }
      if (moves[e.key]) {
        e.preventDefault()
        go(moves[e.key]())
      } else if (e.key === 'Enter' || e.key === 'F2') {
        e.preventDefault()
        for (const button of contents(day)) button.tabIndex = 0
        contents(day)[0]?.focus()
      }
    })
    calendar.addEventListener('focusout', (e) => {
      const day = e.target.closest?.('.ws-calendar__day')
      if (day && !day.contains(e.relatedTarget)) leave(day)
    })
    calendar.addEventListener('click', (e) => {
      const day = e.target.closest('.ws-calendar__day[data-date]')
      if (day) point(day.dataset.date)
      const item = e.target.closest('.ws-calendar__item')
      if (item) {
        // Le Support ouvre ici sa fiche ; l'élément qu'elle montre le dit dans les deux formes.
        const was = item.ariaCurrent === 'true'
        const name = item.getAttribute('aria-label')
        for (const each of calendar.querySelectorAll('.ws-calendar__item'))
          each.ariaCurrent = !was && each.getAttribute('aria-label') === name ? 'true' : null
      }
      if (e.target.closest('.ws-calendar__more')) {
        const date = new Date(`${day.dataset.date}T00:00:00Z`)
        dialog.querySelector('.ws-dialog__title').textContent = fullDate(date).replace(
          / \d{4}$/,
          '',
        )
        dialog.querySelector('.ws-calendar__items').innerHTML = itemsOf(day.dataset.date)
          .map((html) => `<li>${html}</li>`)
          .join('')
        dialog.showModal()
      }
    })
    start()
  }
}
