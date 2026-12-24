// L'envoi d'un Formulaire en sections. Le Bouton n'est jamais désactivé : un envoi incomplet pose le
// résumé des erreurs en tête et y met le focus ; complet, il attend le serveur, puis l'Annonce confirme.
import { announce } from './annonce.js'
import { summarize } from './formulaire-en-etapes.js'

export default function (root) {
  for (const form of root.querySelectorAll('form.ws-form--sections')) {
    const send = form.querySelector('[type="submit"]')
    form.addEventListener('submit', () => {
      if (send.ariaBusy === 'true' || summarize(form)) return
      send.ariaBusy = 'true'
      send.ariaDisabled = 'true'
      setTimeout(() => {
        send.ariaBusy = null
        send.ariaDisabled = null
        announce(root, { text: form.dataset.done, tone: 'success', trigger: send })
      }, 1000)
    })
  }
}
