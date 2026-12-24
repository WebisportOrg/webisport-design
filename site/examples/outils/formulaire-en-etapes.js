// Ce que partagent les deux formulaires longs : l'enregistrement au fil de la saisie, et le résumé des
// erreurs. Le serveur de l'exemple répond en une demi-seconde, et refuse un enregistrement sur trois,
// pour montrer l'échec et « Réessayer ».
const ANSWER = 500

/** La phrase de l'erreur d'un Champ : la sienne, ou celle de sa colonne et le nom de sa ligne. */
const messageOf = (field) => {
  const row = field.closest('tr')
  if (row)
    return `${field.dataset.error}\u00a0: ${row.querySelector('[id*="-ligne-"]').textContent}.`
  return field.closest('.ws-text-field').querySelector('.ws-field__error').textContent.trim()
}

/** Marque chaque Champ en faute, écrit le résumé et lui donne le focus. Vrai s'il en reste. */
export function summarize(form) {
  const wrong = [...form.querySelectorAll('input, select, textarea')].filter(
    (f) => !f.validity.valid && !f.closest('[hidden]'),
  )
  const summary = form.querySelector('[data-summary]')
  summary.hidden = wrong.length === 0
  for (const field of form.querySelectorAll('[aria-invalid]')) field.ariaInvalid = null
  if (wrong.length === 0) return false
  const count = wrong.length > 1 ? `${wrong.length} erreurs` : '1 erreur'
  summary.querySelector('.ws-notice__title').textContent = `${count} à corriger`
  summary.querySelector('.ws-form__errors').replaceChildren(
    ...wrong.map((field) => {
      field.ariaInvalid = 'true'
      const error = form.querySelector(`#${field.getAttribute('aria-describedby')}`)
      if (error?.matches('.ws-field__error')) error.hidden = false
      const link = document.createElement('a')
      link.className = 'ws-link'
      link.href = `#${field.id}`
      link.textContent = messageOf(field)
      link.addEventListener('click', (e) => {
        e.preventDefault()
        field.focus()
      })
      const item = document.createElement('li')
      item.append(link)
      return item
    }),
  )
  summary.focus()
  return true
}

export default function (root) {
  for (const state of root.querySelectorAll('[data-autosave]')) {
    const text = state.querySelector('[role="status"]')
    const progress = state.querySelector('[data-saving]')
    const { saved, scope } = state.dataset
    let count = 0
    let answer
    const save = () => {
      clearTimeout(answer)
      count += 1
      const fails = count % 3 === 0
      delete state.dataset.failed
      // « Enregistrement… » se voit, et ne s'annonce pas à chaque sortie de Champ.
      text.textContent = ''
      progress.hidden = false
      answer = setTimeout(() => {
        progress.hidden = true
        if (fails) state.dataset.failed = ''
        const time = new Date().toLocaleTimeString('fr', { hour: '2-digit', minute: '2-digit' })
        text.textContent = fails
          ? 'Non enregistré\u00a0: la connexion a échoué.'
          : saved.replace('{heure}', time.replace(':', '\u00a0h\u00a0'))
      }, ANSWER)
    }
    // `change` part à la sortie d'un Champ modifié, ou au choix dans une liste.
    for (const zone of root.querySelectorAll(scope)) zone.addEventListener('change', save)
    state.querySelector('.ws-button').addEventListener('click', save)
  }
}
