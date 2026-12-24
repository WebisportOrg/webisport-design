// Les Étapes d'un formulaire en sections : la courante suit le focus ; une étape est faite dès que chaque
// Champ obligatoire de sa section est valide, ou, sans Champ obligatoire, dès qu'on y a écrit ; elle n'est à corriger qu'après un envoi. Rien n'est
// annoncé ici : le résumé des erreurs, ou l'état de l'enregistrement, le dit. En colonne et repliées, les
// mêmes Étapes peuvent être là deux fois : la feuille du Modèle montre l'une ou l'autre.
const WORDS = { done: 'faite', upcoming: 'à venir', invalid: 'à corriger' }
const ICONS = { done: 'check', invalid: 'error' }

export default function (root) {
  for (const form of root.querySelectorAll('form.ws-stepper-form')) {
    const list = form.querySelector('.ws-stepper__steps')
    const steps = [...list.querySelectorAll('.ws-stepper__step')].map((link, i) => ({
      links: form.querySelectorAll(`.ws-stepper__step[href="${link.getAttribute('href')}"]`),
      number: i + 1,
      section: form.querySelector(link.getAttribute('href')).closest('section'),
      name: link.querySelector('.ws-stepper__name').textContent,
    }))
    const summary = form.querySelector('.ws-stepper--folded .ws-disclosure__title')
    const isDone = (section) =>
      section.querySelectorAll(':invalid').length === 0 &&
      [...section.querySelectorAll('input, select, textarea')].some(
        (f) => f.required || (f.matches('[type="checkbox"], [type="radio"]') ? f.checked : f.value),
      )
    let current = steps.find(({ links }) => links[0].ariaCurrent) ?? steps[0]
    let sent = false
    const paint = () => {
      for (const step of steps) {
        const { links, number, section, name } = step
        const wrong = sent && section.querySelector(':invalid')
        const state = wrong ? 'invalid' : isDone(section) ? 'done' : 'upcoming'
        const isCurrent = step === current
        // Une étape courante montre son numéro, sauf quand elle est à corriger.
        const icon = isCurrent && state !== 'invalid' ? undefined : ICONS[state]
        for (const link of links) {
          for (const key of Object.keys(WORDS))
            link.classList.toggle(`ws-stepper__step--${key}`, key === state)
          if (isCurrent) link.setAttribute('aria-current', 'step')
          else link.removeAttribute('aria-current')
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
      if (summary)
        summary.textContent = `Étape ${current.number} sur ${steps.length}\u00a0: ${current.name}`
    }
    for (const step of steps) {
      for (const link of step.links)
        link.addEventListener('click', (e) => {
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
