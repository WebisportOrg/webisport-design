// Le chargement d'un Bouton : dès le clic, il attend la réponse du serveur, garde le focus et ignore
// un second clic ; sa zone `role="status"` le dit au lecteur d'écran. Ici, le serveur répond en 2 s.
// Une réponse « Présent » ou « Absent » attend de même, puis laisse la place à son Statut.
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

  for (const answer of root.querySelectorAll('.ws-answer[data-sending]')) {
    const answered = answer.nextElementSibling
    const status = answered.nextElementSibling
    const buttons = [...answer.querySelectorAll('.ws-button')]
    for (const button of buttons)
      button.addEventListener('click', () => {
        if (button.ariaBusy === 'true') return
        const other = buttons.find((b) => b !== button)
        button.ariaBusy = 'true'
        button.ariaDisabled = 'true'
        other.disabled = true
        status.textContent = answer.dataset.sending
        setTimeout(() => {
          button.ariaBusy = null
          button.ariaDisabled = null
          other.disabled = false
          const chosen = button.classList.contains('ws-button--present') ? 'present' : 'absent'
          for (const shown of answered.querySelectorAll('[data-answer]'))
            shown.hidden = shown.dataset.answer !== chosen
          answer.hidden = true
          answered.hidden = false
          status.textContent = 'Réponse enregistrée'
          answered.querySelector('.ws-button').focus()
        }, 2000)
      })
    answered.querySelector('.ws-button').addEventListener('click', () => {
      answered.hidden = true
      answer.hidden = false
      status.textContent = ''
      buttons[0].focus()
    })
  }
}
