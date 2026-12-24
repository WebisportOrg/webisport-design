// L'Interrupteur enregistre dès qu'on le bascule : le rail change tout de suite, un second changement
// attend la réponse, et un refus du serveur rend l'état d'avant, avec sa raison. Ici, le serveur répond
// en 1 s ; celui d'un Interrupteur marqué `data-refused` refuse.
export default function (root) {
  for (const rail of root.querySelectorAll('.ws-switch__rail')) {
    const status = rail.closest('.ws-switch').querySelector('[role="status"]')
    // Espace bascule une case ; le motif `switch` veut aussi Entrée.
    rail.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return
      e.preventDefault()
      rail.click()
    })
    rail.addEventListener('click', (e) => {
      if (rail.ariaBusy === 'true') e.preventDefault()
    })
    rail.addEventListener('change', () => {
      const error = status?.querySelector('template')
      status?.querySelector('.ws-field__error')?.remove()
      rail.ariaBusy = 'true'
      setTimeout(() => {
        rail.ariaBusy = null
        if (!('refused' in rail.dataset)) return
        rail.checked = !rail.checked
        status.append(error.content.cloneNode(true))
      }, 1000)
    })
  }
}
