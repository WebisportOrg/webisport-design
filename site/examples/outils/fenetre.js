// Une Fenêtre, un Panneau modal ou le Menu de l'app s'ouvre et se ferme par le natif : `command="show-modal"` appelle
// `showModal()`, Échap et `command="close"` la ferment, et le navigateur rend le focus au déclencheur.
// Restent ici l'exemple déjà ouvert, et l'envoi, dont le serveur répond en 2 s : il refuse une fois,
// puis accepte.
export default function (root) {
  for (const dialog of root.querySelectorAll('.ws-dialog, .ws-sheet--modal, .ws-app-menu')) {
    // Déjà ouverte, elle devient modale sans prendre le focus à la page : inerte, elle n'en a pas.
    if (dialog.open && !dialog.matches(':modal')) {
      dialog.open = false
      dialog.inert = true
      dialog.showModal()
      dialog.inert = false
      dialog.addEventListener(
        'close',
        () => root.querySelector(`[commandfor="${dialog.id}"]`)?.focus(),
        {
          once: true,
        },
      )
    }

    const form = dialog.querySelector('form[data-sending]')
    if (!form) continue
    const send = form.querySelector('[type="submit"]')
    const status = form.querySelector('[role="status"]')
    const error = form.querySelector('.ws-notice--error')
    let refused = false
    let answer
    const wait = (waiting) => {
      send.ariaBusy = waiting ? 'true' : null
      send.ariaDisabled = waiting ? 'true' : null
      status.textContent = waiting ? form.dataset.sending : ''
    }
    form.addEventListener('submit', () => {
      if (send.ariaBusy === 'true') return
      error.hidden = true
      wait(true)
      answer = setTimeout(() => {
        wait(false)
        if (refused) return dialog.close()
        refused = true
        error.hidden = false
        error.focus()
      }, 2000)
    })
    // Annuler et Échap ferment toujours, même pendant l'envoi.
    dialog.addEventListener('close', () => {
      clearTimeout(answer)
      wait(false)
      error.hidden = true
      refused = false
    })
  }
}
