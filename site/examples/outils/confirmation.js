// L'action d'une Confirmation : elle attend la réponse du serveur, ici 2 s, avant de se fermer. Le
// serveur refuse une fois, puis accepte. Annuler et Échap ferment sans l'arrêter : son résultat arrive
// alors par une Annonce, et le déclencheur reste désactivé jusque-là.
import { announce } from './annonce.js'

export default function (root) {
  for (const dialog of root.querySelectorAll('.ws-confirm-dialog[data-done]')) {
    const { done, failed } = dialog.dataset
    const trigger = root.querySelector(`[commandfor="${dialog.id}"][command="show-modal"]`)
    const action = dialog.querySelector('.ws-button:has(.ws-button__spinner)')
    const status = dialog.querySelector('[role="status"]')
    const error = dialog.querySelector('.ws-notice--error')
    let refused = false
    const wait = (waiting) => {
      action.ariaBusy = waiting ? 'true' : null
      action.ariaDisabled = waiting ? 'true' : null
      status.textContent = waiting ? dialog.dataset.running : ''
    }
    action.addEventListener('click', () => {
      if (action.ariaBusy === 'true') return
      error.hidden = true
      wait(true)
      setTimeout(() => {
        wait(false)
        trigger.disabled = false
        // Désactivé, il avait perdu le focus que la fermeture lui rendait.
        if (document.activeElement === document.body) trigger.focus()
        const succeeds = refused
        refused = !refused
        if (succeeds) {
          dialog.close()
          announce(root, { text: done, tone: 'success', trigger })
        } else if (dialog.open) {
          error.hidden = false
          error.focus()
        } else announce(root, { text: failed, tone: 'error', trigger })
      }, 2000)
    })
    dialog.addEventListener('close', () => {
      trigger.disabled = action.ariaBusy === 'true'
      error.hidden = true
    })
  }
}
