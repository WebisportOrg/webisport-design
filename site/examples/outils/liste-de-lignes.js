// Chaque geste vaut pour sa seule ligne, et attend la réponse du serveur, ici 600 ms. L'ajout se dit dans
// la région de la liste, le retrait par l'Annonce, jamais les deux.
import { announce } from './annonce.js'

const ANSWER = 600
let created = 0

export default function (root) {
  for (const list of root.querySelectorAll('.ws-line-list')) {
    const form = list.querySelector('.ws-line-list__add')
    if (!form) continue
    const lines = list.querySelector('.ws-line-list__lines')
    const empty = list.querySelector('.ws-line-list__empty')
    const pattern = root.querySelector('.ws-line-list__line:has(button)').cloneNode(true)
    const status = list.querySelector('[role="status"]')
    const input = form.querySelector('input')
    const error = form.querySelector('.ws-field__error')
    const button = form.querySelector('button')
    const refresh = () => {
      lines.hidden = lines.children.length === 0
      empty.hidden = !lines.hidden
    }

    const refuse = (refused) => {
      error.hidden = !refused
      input.ariaInvalid = refused ? 'true' : null
    }
    input.addEventListener('input', () => refuse(false))
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const text = input.value.trim()
      if (button.ariaBusy === 'true') return
      if (!text) {
        refuse(true)
        input.focus()
        return
      }
      status.textContent = ''
      button.ariaBusy = 'true'
      button.ariaDisabled = 'true'
      setTimeout(() => {
        const line = pattern.cloneNode(true)
        const id = `ligne-ajoutee-${++created}`
        const label = line.querySelector('.ws-line-list__text')
        label.textContent = text
        label.id = id
        for (const [i, action] of line.querySelectorAll('button').entries()) {
          action.id = `${id}-geste-${i}`
          action.setAttribute('aria-labelledby', `${action.id} ${id}`)
        }
        lines.append(line)
        refresh()
        button.ariaBusy = null
        button.ariaDisabled = null
        input.value = ''
        input.focus()
        status.textContent = 'Ligne ajoutée'
      }, ANSWER)
    })

    lines.addEventListener('click', (e) => {
      const action = e.target.closest('[data-removed]')
      if (!action) return
      const line = action.closest('li')
      setTimeout(() => {
        if (!line.isConnected) return
        status.textContent = ''
        const after = line.nextElementSibling
        const next = (after ?? line.previousElementSibling)?.querySelector('button') ?? input
        const held = line.contains(document.activeElement)
        line.remove()
        refresh()
        if (held) next.focus()
        const undo = () => {
          lines.insertBefore(line, after?.isConnected ? after : null)
          refresh()
          action.focus()
          announce(root, { text: 'Ligne rétablie', trigger: action })
        }
        announce(root, { text: action.dataset.removed, undo, trigger: next })
      }, ANSWER)
    })
  }
}
