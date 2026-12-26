// Choisir un mois choisit son premier jour qui a un match, ou le premier ; choisir un jour montre sa
// liste. Ce que chaque jour contient se compte dans la liste de l'exemple, par ses `data-day`.
const WEEKDAYS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
const monthName = new Intl.DateTimeFormat('fr', { month: 'long', timeZone: 'UTC' })
const pad = (number) => String(number).padStart(2, '0')

export default function (root) {
  for (const picker of root.querySelectorAll('.ws-day-picker')) {
    const months = [...picker.querySelectorAll('[data-month]')]
    const row = picker.querySelector('.ws-day-picker__days')
    const items = [...root.querySelectorAll('[data-day]')]
    const empty = root.querySelector('[data-day-empty]')
    const pressed = (button, on) => button.setAttribute('aria-pressed', String(on))
    const itemsOf = (date) => items.filter((item) => item.dataset.day === date)

    const chosenMonth = () => months.find((m) => m.ariaPressed === 'true').dataset.month

    const choose = (month, day) => {
      const date = `${month}-${pad(day)}`
      for (const button of row.children) pressed(button, Number(button.textContent) === day)
      for (const item of items) item.hidden = item.dataset.day !== date
      empty.hidden = itemsOf(date).length > 0
    }

    const dayButton = (month, day) => {
      const count = itemsOf(`${month}-${pad(day)}`).length
      const date = new Date(`${month}-${pad(day)}`)
      const name = `${WEEKDAYS[date.getUTCDay()]} ${day}\u00a0${monthName.format(date)}`
      const button = document.createElement('button')
      button.type = 'button'
      button.className = `ws-day-picker__day${count > 0 ? ' ws-day-picker__day--filled' : ''}`
      button.ariaLabel = `${name}, ${count || 'aucun'}\u00a0match${count > 1 ? 's' : ''}`
      const number = document.createElement('span')
      number.textContent = day
      button.append(number)
      return button
    }

    for (const button of months)
      button.addEventListener('click', () => {
        const { month } = button.dataset
        for (const other of months) pressed(other, other === button)
        const [year, number] = month.split('-').map(Number)
        const last = new Date(Date.UTC(year, number, 0)).getUTCDate()
        row.replaceChildren(...Array.from({ length: last }, (_, i) => dayButton(month, i + 1)))
        row.setAttribute('aria-label', `Jours de ${monthName.format(new Date(`${month}-01`))}`)
        const filled = [...row.children].findIndex((day) => day.matches('[class*="--filled"]'))
        const day = Math.max(filled, 0) + 1
        choose(month, day)
        // La rangée revient au jour choisi, à la marge de l'écran.
        row.scrollLeft = row.children[day - 1].offsetLeft - row.children[0].offsetLeft
      })

    row.addEventListener('click', ({ target }) => {
      const button = target.closest('button')
      if (button) choose(chosenMonth(), Number(button.textContent))
    })
    choose(chosenMonth(), Number(row.querySelector('[aria-pressed="true"]').textContent))
  }
}
