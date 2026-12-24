// L'Assistant : une étape à la fois. « Suivant » vérifie l'étape et montre ses erreurs, ou l'enregistre
// et ouvre la suivante ; « Précédent », et une étape faite de la liste, n'ont rien à vérifier. Le focus
// va au titre de l'étape ouverte. Un Support donne aussi à chacune son adresse et son titre de page.
import { announce } from './annonce.js'
import { summarize } from './formulaire-en-etapes.js'

const WORDS = {
  done: 'faite',
  current: 'étape courante',
  invalid: 'à corriger',
  upcoming: 'à venir',
}

/** Ce qu'une étape a retenu d'un Champ, pour le récapitulatif. */
function valueOf(form, name) {
  const field = form.elements[name]
  if (field instanceof RadioNodeList)
    return form.querySelector(`[name="${name}"]:checked`)?.closest('label').textContent.trim()
  if (field.type === 'date' && field.value)
    return new Date(`${field.value}T12:00`).toLocaleDateString('fr', { dateStyle: 'long' })
  // « 20:30 » se lit « 20 h 30 », et l'heure pile « 20 h ».
  if (field.type === 'time')
    return field.value.replace(':', '\u00a0h\u00a0').replace(/\u00a000$/, '')
  return field.value
}

export default function (root) {
  for (const wizard of root.querySelectorAll('[data-wizard]')) {
    const steps = [...wizard.querySelectorAll('form.ws-wizard__step')]
    if (steps.length < 2) {
      for (const form of steps) form.addEventListener('submit', () => summarize(form))
      continue
    }
    const lists = [...wizard.querySelectorAll('.ws-stepper__steps')]
    const names = [...lists[0].querySelectorAll('.ws-stepper__name')].map((n) => n.textContent)
    const folded = wizard.querySelector('.ws-stepper--folded .ws-disclosure__title')
    const rank = root.querySelector('[data-rank]')
    /** L'étape ouverte au départ est celle que le HTML annonce comme courante. */
    let current = [...lists[0].children].findIndex((item) => item.querySelector('[aria-current]'))
    /** La plus loin atteinte : les suivantes sont à venir, et ne se cliquent pas. */
    let reached = current

    const paint = () => {
      for (const list of lists)
        for (const [i, item] of [...list.children].entries()) {
          const isCurrent = i === current
          const isWrong = !isCurrent && i < reached && !steps[i].checkValidity()
          const state = isCurrent
            ? 'current'
            : isWrong
              ? 'invalid'
              : i <= reached
                ? 'done'
                : 'upcoming'
          const isLink = state === 'done' || state === 'invalid'
          const line = document.createElement(isLink ? 'a' : 'span')
          if (isLink) line.href = `#${steps[i].id}`
          if (isCurrent) line.setAttribute('aria-current', 'step')
          line.className = `ws-stepper__step ws-stepper__step--${isCurrent ? 'upcoming' : state}`
          line.innerHTML = item.firstElementChild.innerHTML
          line.querySelector('.ws-stepper__mark').innerHTML = isLink
            ? `<span class="ws-icon ws-icon--${isWrong ? 'error' : 'check'}"></span>`
            : `${i + 1}`
          line.querySelector('.ws-stepper__note').hidden = !isWrong
          line.querySelector('.ws-visually-hidden').textContent = `${names[i]}, ${WORDS[state]}`
          item.replaceChildren(line)
        }
      const place = `Étape ${current + 1} sur ${steps.length}`
      folded.textContent = `${place}\u00a0: ${names[current]}`
      rank.textContent = place
    }
    const recap = () => {
      for (const value of wizard.querySelectorAll('[data-from]')) {
        const [id, name] = value.dataset.from.split(' ')
        value.textContent = valueOf(root.querySelector(`#${id}`), name) || 'Non renseigné'
      }
    }
    const open = (i) => {
      for (const [at, form] of steps.entries()) form.hidden = at !== i
      current = i
      reached = Math.max(reached, i)
      recap()
      paint()
      const title = steps[i].querySelector('h2')
      title.focus({ preventScroll: true })
      title.scrollIntoView({ block: 'nearest' })
    }

    // Le script cache lui-même les autres étapes : sans lui, toutes se lisent, l'une sous l'autre.
    for (const [i, form] of steps.entries()) {
      form.hidden = i !== current
      form.addEventListener('submit', () => {
        if (i < steps.length - 1) {
          if (!summarize(form)) open(i + 1)
          return
        }
        // La création : une étape encore en faute s'ouvre d'elle-même.
        const wrong = steps.findIndex((step) => !step.checkValidity())
        if (wrong >= 0) {
          open(wrong)
          summarize(steps[wrong])
          return
        }
        const send = form.querySelector('[type="submit"]')
        if (send.ariaBusy === 'true') return
        send.ariaBusy = 'true'
        send.ariaDisabled = 'true'
        setTimeout(() => {
          send.ariaBusy = null
          send.ariaDisabled = null
          announce(root, { text: wizard.dataset.done, tone: 'success', trigger: send })
        }, 1000)
      })
      form.querySelector('[data-previous]')?.addEventListener('click', () => open(i - 1))
    }
    wizard.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#etape-"]')
      if (!link) return
      e.preventDefault()
      open(steps.findIndex((form) => `#${form.id}` === link.getAttribute('href')))
    })
  }
}
