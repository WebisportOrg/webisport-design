// Les Étapes d'un formulaire en sections : la courante suit le focus ; une étape est faite dès que chaque
// Champ obligatoire de sa section est valide ; elle n'est à corriger qu'après un envoi. Rien n'est
// annoncé ici : le résumé des erreurs, ou l'état de l'enregistrement, le dit.
const WORDS = { done: 'faite', upcoming: 'à venir', invalid: 'à corriger' }
const ICONS = { done: 'check', invalid: 'error' }

export default function (root) {
  for (const form of root.querySelectorAll('form.ws-stepper-form')) {
    const steps = [...form.querySelectorAll('.ws-stepper__step')].map((link, i) => ({
      link,
      number: i + 1,
      section: form.querySelector(link.getAttribute('href')).closest('section'),
      name: link.querySelector('.ws-stepper__name').textContent,
    }))
    let current = steps[0]
    let sent = false
    const paint = () => {
      for (const step of steps) {
        const { link, number, section, name } = step
        const valid = section.querySelectorAll(':invalid').length === 0
        const state = valid ? 'done' : sent ? 'invalid' : 'upcoming'
        const isCurrent = step === current
        for (const key of Object.keys(WORDS))
          link.classList.toggle(`ws-stepper__step--${key}`, key === state)
        if (isCurrent) link.setAttribute('aria-current', 'step')
        else link.removeAttribute('aria-current')
        // Une étape courante montre son numéro, sauf quand elle est à corriger.
        const icon = isCurrent && state !== 'invalid' ? undefined : ICONS[state]
        link.querySelector('.ws-stepper__mark').innerHTML = icon
          ? `<span class="ws-icon ws-icon--${icon}"></span>`
          : number
        link.querySelector('.ws-stepper__note').hidden = state !== 'invalid'
        link.querySelector('.ws-visually-hidden').textContent = [
          name,
          isCurrent && 'étape courante',
          !(isCurrent && state === 'upcoming') && WORDS[state],
        ]
          .filter(Boolean)
          .join(', ')
      }
    }
    for (const step of steps) {
      step.link.addEventListener('click', (e) => {
        e.preventDefault()
        const title = step.section.querySelector('[tabindex="-1"]')
        title.focus({ preventScroll: true })
        title.scrollIntoView({ block: 'nearest' })
      })
      step.section.addEventListener('focusin', () => {
        current = step
        paint()
      })
      step.section.addEventListener('input', paint)
    }
    form.addEventListener('submit', () => {
      sent = true
      paint()
      // Chaque Champ dit son erreur, comme à sa sortie.
      for (const input of form.querySelectorAll('input:invalid'))
        input.dispatchEvent(new Event('change'))
      form.querySelector('input:invalid')?.focus()
    })
  }
}
