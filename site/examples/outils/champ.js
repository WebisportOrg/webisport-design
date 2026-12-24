// Ce que le natif ne donne pas à un Champ : vider une recherche, montrer un mot de passe, suivre une
// couleur, remplir une date par un raccourci, et retirer l'erreur dès que la saisie est corrigée.
const HEX = /^#?([0-9a-f]{6})$/i

export default function (root) {
  for (const field of root.querySelectorAll('.ws-text-field')) {
    const input = field.querySelector('.ws-text-field__input')
    const action = field.querySelector('.ws-text-field__action')
    const error = field.querySelector('.ws-field__error')
    if (!input) continue

    if (field.matches('.ws-text-field--search')) {
      const empty = () => {
        input.value = ''
        action.hidden = true
        input.focus()
      }
      input.addEventListener('input', () => {
        action.hidden = input.value === ''
      })
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') empty()
      })
      action.addEventListener('click', empty)
    }

    if (action?.matches('[aria-pressed]'))
      action.addEventListener('click', () => {
        const shown = action.ariaPressed !== 'true'
        action.ariaPressed = String(shown)
        input.type = shown ? 'text' : 'password'
      })

    // L'erreur vient de l'appelant, ici à la sortie du champ, et part dès la saisie corrigée.
    const swatch = field.querySelector('.ws-text-field__swatch')
    const isValid = () => (swatch ? HEX.test(input.value) : input.validity.valid)
    if (error) {
      const show = (invalid) => {
        input.ariaInvalid = invalid ? 'true' : null
        error.hidden = !invalid
      }
      input.addEventListener('input', () => {
        if (isValid()) show(false)
      })
      input.addEventListener('change', () => show(!isValid()))
    }

    if (swatch) {
      swatch.addEventListener('input', () => {
        input.value = swatch.value
        input.dispatchEvent(new Event('input'))
      })
      input.addEventListener('input', () => {
        const [, hex] = HEX.exec(input.value) ?? []
        if (hex) swatch.value = `#${hex.toLowerCase()}`
      })
      input.addEventListener('change', () => {
        if (isValid()) input.value = swatch.value
      })
    }

    for (const shortcut of field.querySelectorAll('[data-days]'))
      shortcut.addEventListener('click', () => {
        const date = new Date()
        date.setDate(date.getDate() + Number(shortcut.dataset.days))
        input.value = date.toLocaleDateString('sv')
      })

    // Sans `field-sizing`, la hauteur du texte long se recalcule à la saisie.
    if (field.matches('.ws-text-field--multiline') && !CSS.supports('field-sizing', 'content'))
      input.addEventListener('input', () => {
        input.style.height = 'auto'
        input.style.height = `${input.scrollHeight + 2}px`
      })
  }
}
