// L'Assistant : à côté de la page au-dessus de 1280 px, modal en dessous. Ouvrir porte le focus à la
// saisie ; fermer, ou Échap, le rend au Bouton qui l'ouvre. Ici, le serveur répond en 1 s par étape, et
// toujours la même chose. Ses textes tutoient : `site/webisport-design.json` déclare ce fichier.
const STEP = 1000
const TEXTS = {
  answer:
    'Dans cet exemple, je réponds toujours la même chose. Dans le tableau de bord, je vérifie les données du Club.',
  // tutoiement: Assistant
  welcome: 'Dis-moi ce qui coince : je vérifie les données du Club et je te propose une solution.',
  // tutoiement: Assistant
  useful: 'Merci pour ton retour.',
  useless:
    // tutoiement: Assistant
    'Merci pour ton retour. Reformule ta question, ou demande-moi de la transmettre au support.',
}

const make = (tag, className, text) => {
  const el = document.createElement(tag)
  el.className = className
  if (text) el.textContent = text
  return el
}
const icon = (name) => {
  const el = make('span', `ws-icon ws-icon--${name}`)
  el.ariaHidden = 'true'
  return el
}

/** Un message du fil, précédé de qui parle pour le lecteur d'écran. */
function message(who, ...content) {
  const el = make(
    'div',
    `ws-assistant__message${who === 'Toi' ? ' ws-assistant__message--person' : ''}`,
  )
  el.append(make('span', 'ws-visually-hidden', `${who}\u00a0: `), ...content)
  return el
}

/** L'état d'une action, à la place de sa demande ; le focus y va, puisque ses Boutons ont disparu. */
function settle(action, { tone, name, label, text, undo }) {
  const status = make('span', `ws-status${tone ? ` ws-status--${tone}` : ''}`)
  status.tabIndex = -1
  status.append(icon(name), label)
  action.replaceChildren(status)
  if (text) action.append(make('p', '', text))
  if (undo) {
    const button = make('button', 'ws-button ws-button--secondary ws-button--compact')
    button.type = 'button'
    button.append(make('span', 'ws-button__label', 'Annuler cette action'))
    button.addEventListener('click', () => settle(action, { name: 'close', label: 'Annulée' }))
    action.append(button)
  }
  status.focus()
}

/** L'action proposée et l'avis sur la réponse, dans le panneau ou montrés seuls. */
function answers(root, later) {
  for (const button of root.querySelectorAll('[data-confirm]')) {
    const action = button.closest('.ws-assistant__action')
    const refuse = action.querySelector('[data-refuse]')
    button.addEventListener('click', () => {
      if (button.ariaBusy === 'true') return
      button.ariaBusy = 'true'
      button.ariaDisabled = 'true'
      refuse.disabled = true
      action.querySelector('[role="status"]').textContent = button.dataset.doing
      later(() => {
        const text = button.dataset.confirm
        settle(action, { tone: 'success', name: 'check', label: 'Fait', text, undo: true })
      })
    })
    refuse.addEventListener('click', () => settle(action, { name: 'close', label: 'Écartée' }))
  }
  for (const button of root.querySelectorAll('[data-undo]'))
    button.addEventListener('click', () =>
      settle(button.closest('.ws-assistant__action'), { name: 'close', label: 'Annulée' }),
    )
  for (const button of root.querySelectorAll('[data-useful]'))
    button.addEventListener('click', () => {
      const text = button.dataset.useful === 'yes' ? TEXTS.useful : TEXTS.useless
      const thanks = make('p', 'ws-assistant__feedback', text)
      thanks.tabIndex = -1
      button.closest('.ws-assistant__feedback').replaceWith(thanks)
      thanks.focus()
    })
}

export default function (root, signal) {
  /** Ce que le serveur doit encore répondre : une conversation quittée, ou remontée, ne l'attend plus. */
  const waiting = new Set()
  const later = (answer) => waiting.add(setTimeout(answer, STEP))
  const forget = () => {
    for (const timer of waiting) clearTimeout(timer)
    waiting.clear()
  }
  signal.addEventListener('abort', forget)
  answers(root, later)

  const panel = root.querySelector('dialog.ws-assistant')
  if (!panel) return
  const openers = [...root.querySelectorAll('[data-assistant-open]')]
  const body = panel.querySelector('.ws-sheet__body')
  const thread = panel.querySelector('.ws-assistant__thread')
  const history = panel.querySelector('.ws-assistant__history')
  const form = panel.querySelector('.ws-assistant__form')
  const input = form.querySelector('textarea')
  const send = form.querySelector('[type="submit"]')
  const beside = matchMedia('(min-width: 1280px)')

  // --- Ouvrir et fermer ---
  let moving = false
  const open = () => {
    panel.classList.toggle('ws-sheet--modal', !beside.matches)
    if (beside.matches) panel.setAttribute('open', '')
    else if (!panel.matches(':modal')) panel.showModal()
  }
  /** Sans prendre le focus à la page : déjà ouvert à l'arrivée, ou passé d'une forme à l'autre. */
  const reopen = () => {
    const held = panel.contains(document.activeElement) && document.activeElement
    moving = true
    panel.close()
    panel.inert = true
    open()
    panel.inert = false
    if (held) held.focus()
  }
  if (panel.open && !beside.matches) reopen()
  beside.addEventListener('change', () => panel.open && reopen(), { signal })
  const focusOpener = () => openers.find((opener) => opener.checkVisibility())?.focus()
  panel.addEventListener('close', () => {
    if (!moving) focusOpener()
    moving = false
  })
  const close = () => panel.close()
  const show = () => {
    open()
    showHistory(false)
    input.focus()
  }
  for (const opener of openers) opener.addEventListener('click', show)
  panel.querySelector('[data-assistant-close]').addEventListener('click', close)
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.matches(':modal')) close()
  })
  document.addEventListener(
    'keydown',
    (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'j') return
      e.preventDefault()
      if (panel.open) close()
      else show()
    },
    { signal },
  )

  // --- L'historique, à la place du fil ---
  const showHistory = (shown) => {
    history.hidden = !shown
    thread.hidden = shown
    form.hidden = shown
    body.scrollTop = 0
  }
  showHistory(false)
  panel.querySelector('[data-history]').addEventListener('click', () => {
    showHistory(true)
    history.querySelector('[data-back]').focus()
  })
  for (const button of history.querySelectorAll('[data-back], [data-conversation]'))
    button.addEventListener('click', () => {
      showHistory(false)
      input.focus()
    })

  // --- La conversation ---
  const wait = (busy) => {
    send.ariaDisabled = busy ? 'true' : null
  }
  const say = (el) => {
    thread.append(el)
    // Le haut de ce qui arrive, jamais sa fin : une longue réponse se lit depuis son début.
    body.scrollTop = el.offsetTop - 16
  }
  panel.querySelector('[data-new]').addEventListener('click', () => {
    forget()
    wait(false)
    showHistory(false)
    thread.replaceChildren(message('Assistant', make('p', '', TEXTS.welcome)))
    input.focus()
  })
  const reply = () => {
    const checks = make('ul', 'ws-assistant__checks')
    const step = (text) => {
      checks.querySelector('.ws-icon--progress_activity')?.replaceWith(icon('check'))
      if (!text) return
      const check = make('li', 'ws-assistant__check')
      check.append(icon('progress_activity'), text)
      checks.append(check)
    }
    const el = message('Assistant', checks)
    step('Je lis la page ouverte')
    say(el)
    later(() => {
      step('Je lis les données du Club')
      later(() => {
        step()
        el.append(make('p', '', TEXTS.answer))
        wait(false)
      })
    })
  }
  // Une suggestion part telle quelle, comme si on l'avait écrite.
  for (const button of thread.querySelectorAll('.ws-assistant__suggestions .ws-button'))
    button.addEventListener('click', () => {
      input.value = button.textContent.trim()
      thread.replaceChildren()
      form.requestSubmit()
      input.focus()
    })
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const text = input.value.trim()
    if (!text || send.ariaDisabled === 'true') return
    input.value = ''
    wait(true)
    thread.querySelector('.ws-assistant__feedback')?.remove()
    say(message('Toi', text))
    reply()
  })
  // Entrée envoie, sauf pendant une composition au clavier (accents, langues d'Asie).
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return
    e.preventDefault()
    form.requestSubmit()
  })
}
