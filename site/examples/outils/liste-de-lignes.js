// Chaque geste vaut pour sa seule ligne, et attend la réponse du serveur, ici 600 ms. L'ajout se dit dans
// la région de la liste, le retrait par l'Annonce, jamais les deux. Un refus se dit à la même place : par
// l'erreur du Champ pour un ajout, par une Annonce pour un retrait, et la ligne reste.
import { announce } from './annonce.js'

const ANSWER = 600
let created = 0

/** Ce que dit un refus du serveur, une seule fois : l'essai suivant réussit. */
function refusalOf(element) {
  const { failed } = element.dataset
  delete element.dataset.failed
  return failed
}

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
    const missing = error.lastChild.textContent
    const refresh = () => {
      lines.hidden = lines.children.length === 0
      empty.hidden = !lines.hidden
    }

    /** L'erreur du Champ, qui garde sa saisie et reprend le focus. */
    const refuse = (reason) => {
      error.lastChild.textContent = reason
      error.hidden = false
      input.ariaInvalid = 'true'
      input.focus()
    }
    const clear = () => {
      error.hidden = true
      input.ariaInvalid = null
    }
    input.addEventListener('input', clear)
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const text = input.value.trim()
      if (button.ariaBusy === 'true') return
      if (!text) return refuse(missing)
      status.textContent = ''
      button.ariaBusy = 'true'
      button.ariaDisabled = 'true'
      setTimeout(() => {
        button.ariaBusy = null
        button.ariaDisabled = null
        const failed = refusalOf(form)
        if (failed) return refuse(failed)
        const line = pattern.cloneNode(true)
        const id = `ligne-ajoutee-${++created}`
        const label = line.querySelector('.ws-line-list__text')
        label.textContent = text
        label.id = id
        for (const [i, action] of line.querySelectorAll('button').entries()) {
          delete action.dataset.failed
          action.id = `${id}-geste-${i}`
          action.setAttribute('aria-labelledby', `${action.id} ${id}`)
        }
        lines.append(line)
        refresh()
        input.value = ''
        clear()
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
        const failed = refusalOf(action)
        if (failed) return announce(root, { text: failed, tone: 'error', trigger: action })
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
