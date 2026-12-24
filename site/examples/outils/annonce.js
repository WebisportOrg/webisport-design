// L'Annonce : une à la fois, dans la zone vivante de l'écran, sans prendre le focus. Celle de passage
// s'efface après 6 s, décompte arrêté au survol et au focus ; celle d'erreur, ou qui porte une action,
// reste jusqu'à ce qu'on la ferme.
const DELAY = 6000
const ICONS = { success: 'check_circle', error: 'error' }

/** Montre une Annonce. `trigger` est l'élément qui a lancé l'action : le focus y revient. */
export function announce(root, { text, tone, undo, trigger }) {
  const region = root.querySelector('.ws-toast-region')
  const toast = document.createElement('div')
  toast.className = 'ws-toast'
  if (ICONS[tone]) {
    const icon = document.createElement('span')
    icon.className = `ws-icon ws-icon--${ICONS[tone]}`
    icon.ariaHidden = 'true'
    toast.append(icon)
  }
  const message = document.createElement('p')
  message.className = 'ws-toast__text'
  message.textContent = text
  toast.append(message)

  let timer
  const leave = async () => {
    clearTimeout(timer)
    if (toast.contains(document.activeElement)) trigger?.focus()
    toast.dataset.leaving = ''
    await Promise.allSettled(toast.getAnimations().map((a) => a.finished))
    toast.remove()
  }
  if (undo) {
    const action = document.createElement('button')
    action.type = 'button'
    action.className = 'ws-toast__action'
    action.textContent = 'Annuler'
    action.addEventListener('click', () => {
      clearTimeout(timer)
      undo()
    })
    toast.append(action)
  }
  const close = document.createElement('button')
  close.type = 'button'
  close.className = 'ws-toast__close'
  close.ariaLabel = 'Fermer l’annonce'
  close.innerHTML = '<span class="ws-icon ws-icon--close" aria-hidden="true"></span>'
  close.addEventListener('click', leave)
  toast.append(close)
  toast.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') leave()
  })

  if (!undo && tone !== 'error') {
    const hold = () => clearTimeout(timer)
    const resume = () => {
      hold()
      if (!toast.matches(':hover, :focus-within')) timer = setTimeout(leave, DELAY)
    }
    toast.addEventListener('pointerenter', hold)
    toast.addEventListener('focusin', hold)
    toast.addEventListener('pointerleave', resume)
    toast.addEventListener('focusout', () => setTimeout(resume))
    timer = setTimeout(leave, DELAY)
  }
  region.replaceChildren(toast)
}

export default function (root) {
  for (const trigger of root.querySelectorAll('[data-toast]'))
    trigger.addEventListener('click', () => {
      const { toast: text, tone, undone } = trigger.dataset
      const undo =
        undone &&
        (() => {
          trigger.focus()
          announce(root, { text: undone, trigger })
        })
      announce(root, { text, tone, undo, trigger })
    })
}
