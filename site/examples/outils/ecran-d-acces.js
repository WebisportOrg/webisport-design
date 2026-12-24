// L'envoi d'un Écran d'accès : le Bouton principal attend la réponse du serveur, ici 1 s, et ne part pas
// deux fois. Le code de l'exemple est toujours refusé : l'Avis d'erreur arrive après la réponse, et le
// focus reste au Champ. « Renvoyer le code » dit la même chose pour toute adresse.
const ANSWER = 1000

export default function (root) {
  for (const form of root.querySelectorAll('.ws-access__form')) {
    const send = form.querySelector('[type="submit"]')
    const refused = root.querySelector('.ws-access__content > .ws-notice--error')
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      if (send.ariaBusy === 'true') return
      send.ariaBusy = 'true'
      send.ariaDisabled = 'true'
      if (refused) refused.hidden = true
      setTimeout(() => {
        send.ariaBusy = null
        send.ariaDisabled = null
        if (!refused) return
        refused.hidden = false
        form.querySelector('input').focus()
      }, ANSWER)
    })
  }

  for (const again of root.querySelectorAll('[data-again]')) {
    const status = again.parentElement.querySelector('[role="status"]')
    again.addEventListener('click', () => {
      again.disabled = true
      status.textContent = 'Envoi du code'
      setTimeout(() => {
        again.disabled = false
        status.textContent = again.dataset.again
        again.focus()
      }, ANSWER)
    })
  }
}
