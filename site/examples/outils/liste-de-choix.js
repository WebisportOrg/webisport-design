// La Liste de choix à recherche, selon le motif `combobox` de l'APG : la saisie filtre les options
// sans tenir compte des accents ni de la casse, les flèches parcourent, Entrée choisit, Échap referme.
// La saisie n'est jamais une valeur : quitter le champ sans choisir rend celle d'avant.
const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export default function (root) {
  for (const select of root.querySelectorAll('.ws-select--searchable')) {
    const input = select.querySelector('[role="combobox"]')
    const popup = select.querySelector('.ws-select__popup')
    const options = [...popup.querySelectorAll('[role="option"]')]
    const empty = select.querySelector('.ws-select__empty')
    const status = select.querySelector('[role="status"]')
    let value = input.value
    let pause

    const shown = () => options.filter((o) => !o.hidden)
    const activate = (option) => {
      for (const o of options) o.toggleAttribute('data-active', o === option)
      if (option) input.setAttribute('aria-activedescendant', option.id)
      else input.removeAttribute('aria-activedescendant')
      option?.scrollIntoView({ block: 'nearest' })
    }
    const filter = (query) => {
      for (const o of options) o.hidden = !plain(o.textContent).includes(plain(query))
      const count = shown().length
      empty.hidden = count > 0
      empty.textContent = `${empty.dataset.none} ne contient « ${query} »`
      clearTimeout(pause)
      pause = setTimeout(() => {
        status.textContent = count === 1 ? '1 option' : `${count} options`
      }, 500)
    }
    const open = () => {
      input.ariaExpanded = 'true'
      popup.hidden = false
    }
    const close = () => {
      input.ariaExpanded = 'false'
      popup.hidden = true
      input.value = value
      activate()
    }
    const choose = (option) => {
      value = option.textContent
      for (const o of options) o.ariaSelected = String(o === option)
      close()
    }

    input.addEventListener('click', () => {
      filter('')
      open()
      input.select()
    })
    input.addEventListener('input', () => {
      filter(input.value)
      open()
      activate(shown()[0])
    })
    input.addEventListener('keydown', (e) => {
      const visible = shown()
      const at = visible.findIndex((o) => o.hasAttribute('data-active'))
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        if (input.ariaExpanded !== 'true') {
          filter('')
          open()
          activate(options.find((o) => o.ariaSelected === 'true') ?? options[0])
        } else {
          const step = e.key === 'ArrowDown' ? 1 : -1
          const from = at < 0 && step < 0 ? 0 : at
          activate(visible[(from + step + visible.length) % visible.length])
        }
      } else if (e.key === 'Enter' && input.ariaExpanded === 'true') {
        e.preventDefault()
        if (visible[at]) choose(visible[at])
      } else if (e.key === 'Escape') close()
    })
    input.addEventListener('focusout', close)
    // Le champ garde le focus pendant qu'on choisit au pointeur.
    popup.addEventListener('mousedown', (e) => e.preventDefault())
    popup.addEventListener('click', (e) => {
      const option = e.target.closest('[role="option"]')
      if (option) choose(option)
    })
  }
}
