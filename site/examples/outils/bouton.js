// Le chargement d'un Bouton : dès le clic, il attend la réponse du serveur, garde le focus et ignore
// un second clic ; sa zone `role="status"` le dit au lecteur d'écran. Ici, le serveur répond en 2 s.
export default function (root) {
  for (const button of root.querySelectorAll('.ws-button[data-loading]')) {
    const status = button.nextElementSibling
    button.addEventListener('click', () => {
      if (button.ariaBusy === 'true') return
      button.ariaBusy = 'true'
      button.ariaDisabled = 'true'
      status.textContent = button.dataset.loading
      setTimeout(() => {
        button.ariaBusy = null
        button.ariaDisabled = null
        status.textContent = ''
      }, 2000)
    })
  }
}
