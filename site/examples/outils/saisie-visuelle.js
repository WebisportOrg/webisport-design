// La variante Visuelle : la barre et ses raccourcis mettent en forme le texte à l'écran, en HTML. Le moteur
// du tableau de bord est TinyMCE ; cet exemple l'imite avec l'édition du navigateur, sans l'embarquer. Il n'en
// joue pas tout : un passage copié dans l'éditeur y perd sa mise en forme héritée en se recollant.
import { commandOf, installToolbar } from './barre-de-commandes.js'

const SHORTCUTS = {
  KeyB: 'bold',
  KeyI: 'italic',
  KeyU: 'underline',
  KeyK: 'link',
  KeyZ: 'undo',
  'Shift+KeyZ': 'redo',
  KeyY: 'redo',
  'Alt+Digit2': 'title',
  'Alt+Digit3': 'subtitle',
  'Shift+Digit7': 'numbers',
  'Shift+Digit8': 'bullets',
  'Shift+Digit9': 'quote',
}
/** Où le curseur doit être pour qu'une commande soit enfoncée. */
const PRESSED = {
  title: 'h2',
  subtitle: 'h3',
  bold: 'b, strong',
  italic: 'i, em',
  underline: 'u',
  bullets: 'ul',
  numbers: 'ol',
  quote: 'blockquote',
}
const BLOCK = 'p, h1, h2, h3, h4, h5, h6, blockquote, li, pre, td'

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// --- Le lien ---

const VARIABLE = /^\{[^{}]+\}$/

/** L'adresse complète de ce qui est écrit, ou rien si ce n'en est pas une. */
export function addressOf(written) {
  const text = written.trim()
  if (/^(?:https?:\/\/|mailto:|tel:)\S+$/i.test(text) || VARIABLE.test(text)) return text
  if (/^[^\s@:/]+@[^\s@:/]+\.[^\s@:/]+$/.test(text)) return `mailto:${text}`
  if (/^\+?[\d\s.()-]+$/.test(text) && text.replace(/\D/g, '').length >= 8)
    return `tel:${text.replace(/[^\d+]/g, '')}`
  if (/^[\w-]+(?:\.[\w-]+)+(?::\d+)?(?:[/?#]\S*)?$/.test(text)) return `https://${text}`
  return undefined
}

/** La Fenêtre du lien, une seule pour tous les éditeurs de la page. */
function linkDialog(root) {
  const dialog = root.querySelector('[data-link-dialog]')
  if (!dialog) return undefined
  const form = dialog.querySelector('form')
  const { address, text } = form.elements
  const remove = dialog.querySelector('[data-remove]')
  let current
  const show = (field, wrong) => {
    field.ariaInvalid = wrong ? 'true' : null
    dialog.querySelector(`#${field.id}-erreur`).hidden = !wrong
  }
  form.addEventListener('submit', () => {
    if (!current) return dialog.close()
    // Une adresse héritée d'une autre forme se garde tant qu'on ne la change pas.
    const complete =
      address.value && address.value === current.address
        ? current.address
        : addressOf(address.value)
    show(address, !complete)
    show(text, !text.value.trim())
    const wrong = [address, text].find((field) => field.ariaInvalid === 'true')
    if (wrong) return wrong.focus()
    const { apply } = current
    dialog.close()
    apply({ address: complete, text: text.value.trim() })
  })
  remove.addEventListener('click', () => {
    const { apply } = current ?? {}
    dialog.close()
    apply?.({})
  })
  dialog.addEventListener('close', () => {
    current?.leave()
    current = undefined
  })
  return (link) => {
    current = link
    const name = link.editing ? 'Modifier le lien' : 'Insérer un lien'
    dialog.querySelector('.ws-dialog__title').textContent = name
    form.querySelector('[type="submit"] .ws-button__label').textContent = link.editing
      ? 'Enregistrer le lien'
      : 'Insérer le lien'
    remove.hidden = !link.editing
    address.value = link.address
    text.value = link.text
    show(address, false)
    show(text, false)
    dialog.showModal()
    // L'adresse déjà là, il reste à écrire le texte.
    ;(link.address && !link.text ? text : address).focus()
  }
}

// --- Le collage ---

const PASTED = {
  B: 'strong',
  STRONG: 'strong',
  I: 'em',
  EM: 'em',
  U: 'u',
  UL: 'ul',
  OL: 'ol',
  LI: 'li',
  BR: 'br',
  P: 'p',
  H1: 'h2',
  H2: 'h2',
  H3: 'h3',
  H4: 'h3',
  H5: 'h3',
  H6: 'h3',
  BLOCKQUOTE: 'blockquote',
}
/** Ce que la barre réduite ne sait pas faire redevient un paragraphe, ou du texte. */
const REDUCED = { h2: 'p', h3: 'p', blockquote: 'p', u: undefined }
const DROPPED = 'script, style, template, title, img, svg, iframe, object, video, audio'

/** Une page web collée, ramenée à ce que la barre sait faire. */
export function cleanPaste(source, reduced) {
  const { body } = new DOMParser().parseFromString(source, 'text/html')
  for (const el of body.querySelectorAll(DROPPED)) el.remove()
  const render = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return escape(node.data.replace(/\s+/g, ' '))
    if (node.nodeType !== Node.ELEMENT_NODE) return ''
    const inner = [...node.childNodes].map(render).join('')
    if (node.tagName === 'BR') return '<br>'
    if (!inner.trim()) return inner
    if (node.tagName === 'A') {
      const address = node.getAttribute('href') ?? ''
      return /^(?:https?:\/\/|mailto:|tel:)/i.test(address)
        ? `<a href="${escape(address)}">${inner}</a>`
        : inner
    }
    let tag = PASTED[node.tagName]
    if (reduced && tag in REDUCED) tag = REDUCED[tag]
    if (tag) return `<${tag}>${inner}</${tag}>`
    // Une boîte ou une cellule sans bloc à elle devient un paragraphe.
    const loose = /^(?:DIV|SECTION|ARTICLE|TD|TH|PRE|FIGCAPTION)$/.test(node.tagName)
    return loose && !/<(?:p|h2|h3|ul|ol|blockquote)>/.test(inner) ? `<p>${inner}</p>` : inner
  }
  return [...body.childNodes].map(render).join('').trim()
}

// --- L'annulation ---

/**
 * Chaque éditeur a son historique, comme avec TinyMCE : celui du navigateur vaut pour toute la page, et
 * oublie un bloc qu'on déplace. Une frappe continue ne fait qu'une étape.
 */
function historyOf(zone) {
  const steps = [{ html: zone.innerHTML }]
  let at = 0
  let typed = Number.NEGATIVE_INFINITY
  return {
    can: { undo: () => at > 0, redo: () => at < steps.length - 1 },
    record(typing) {
      const html = zone.innerHTML
      if (html === steps[at].html) return
      const now = performance.now()
      steps.length = at + 1
      if (typing && now - typed < 1000) steps[at] = { html }
      else at = steps.push({ html }) - 1
      typed = typing ? now : Number.NEGATIVE_INFINITY
    },
    /** Le chemin de la sélection, enregistré avec l'étape : ses nœuds, eux, seront refaits. */
    select(selection) {
      steps[at].selection = selection
    },
    go(by) {
      at = Math.min(Math.max(at + by, 0), steps.length - 1)
      typed = Number.NEGATIVE_INFINITY
      zone.innerHTML = steps[at].html
      return steps[at].selection
    },
  }
}

const pathOf = (zone, node) => {
  const path = []
  for (let n = node; n !== zone; n = n.parentNode)
    path.unshift([...n.parentNode.childNodes].indexOf(n))
  return path
}
const nodeAt = (zone, path) => path.reduce((node, i) => node?.childNodes[i], zone)

// --- L'éditeur ---

function install(field, openLink) {
  const zone = field.querySelector('[contenteditable]')
  const toolbar = field.querySelector('[role="toolbar"]')
  const reduced = field.classList.contains('ws-rich-text-field--reduced')
  const button = (command) => toolbar.querySelector(`[data-command="${command}"]`)
  /** La dernière sélection du texte : la barre, la Fenêtre et un bloc déplacé la retrouvent. */
  let last
  const history = historyOf(zone)

  const keep = () => {
    const selection = getSelection()
    if (!selection.rangeCount || !zone.contains(selection.anchorNode)) return
    const { startContainer, startOffset, endContainer, endOffset } = selection.getRangeAt(0)
    last = [startContainer, startOffset, endContainer, endOffset]
    if (zone.contains(endContainer))
      history.select([
        pathOf(zone, startContainer),
        startOffset,
        pathOf(zone, endContainer),
        endOffset,
      ])
  }
  const back = () => {
    const kept = last
    zone.focus({ preventScroll: true })
    if (kept?.every((at) => typeof at === 'number' || (at && zone.contains(at))))
      getSelection().setBaseAndExtent(...kept)
  }
  const around = (selector) => {
    const node = last?.[0]
    const el = node?.nodeType === Node.ELEMENT_NODE ? (node.childNodes[last[1]] ?? node) : node
    const found = (el?.nodeType === Node.ELEMENT_NODE ? el : el?.parentElement)?.closest(selector)
    return found && zone.contains(found) && found !== zone ? found : undefined
  }
  const exec = (command, value) => document.execCommand(command, false, value)

  const refresh = () => {
    for (const [command, selector] of Object.entries(PRESSED)) {
      // La liste la plus proche compte seule : une liste à puces dans une numérotée est à puces.
      const list = command === 'bullets' || command === 'numbers'
      const found = list ? around('ul, ol')?.matches(selector) : around(selector)
      if (button(command)) button(command).ariaPressed = String(Boolean(found))
    }
    for (const command of ['undo', 'redo'])
      if (button(command)) button(command).ariaDisabled = history.can[command]() ? null : 'true'
    const link = button('link')
    link.ariaLabel = around('a') ? 'Modifier le lien' : 'Insérer un lien'
    link.title = link.ariaLabel
  }

  /** Une étape, puis ce que la barre en dit. */
  const changed = (typing) => {
    // Le navigateur laisse une liste dans le paragraphe dont elle vient, ce que le HTML refuse.
    for (const list of zone.querySelectorAll('p > ul, p > ol')) {
      keep()
      list.parentElement.replaceWith(...list.parentElement.childNodes)
      back()
    }
    history.record(typing)
    keep()
    refresh()
  }
  const travel = (by) => {
    if (!history.can[by < 0 ? 'undo' : 'redo']()) return
    const selection = history.go(by)
    last = undefined
    if (selection) {
      const [start, startOffset, end, endOffset] = selection
      last = [nodeAt(zone, start), startOffset, nodeAt(zone, end), endOffset]
    }
    back()
  }

  const link = (address = '') => {
    const existing = around('a')
    if (existing) {
      getSelection().selectAllChildren(existing)
      keep()
    }
    const text = String(getSelection())
    openLink({
      editing: Boolean(existing),
      address: address || (existing?.getAttribute('href') ?? ''),
      text,
      leave: back,
      apply(result) {
        back()
        if (!result.address) exec('unlink')
        // Le texte inchangé garde sa mise en forme.
        else if (result.text === text) exec('createLink', result.address)
        else exec('insertHTML', `<a href="${escape(result.address)}">${escape(result.text)}</a>`)
        changed()
      },
    })
  }

  const run = (command) => {
    // Au clavier, la sélection peut être plus récente que son dernier événement.
    if (document.activeElement === zone) keep()
    back()
    const block = around('h1, h2, h3, h4, h5, h6, blockquote, p')
    const toggle = (tag) => exec('formatBlock', block?.matches(tag) ? 'p' : tag)
    const list = (kind) => {
      exec(kind)
      keep()
      // Une liste retirée rend des paragraphes.
      if (!around(BLOCK)) exec('formatBlock', 'p')
    }
    const actions = {
      title: () => toggle('h2'),
      subtitle: () => toggle('h3'),
      quote: () => toggle('blockquote'),
      bold: () => exec('bold'),
      italic: () => exec('italic'),
      underline: () => exec('underline'),
      bullets: () => list('insertUnorderedList'),
      numbers: () => list('insertOrderedList'),
      undo: () => travel(-1),
      redo: () => travel(1),
      clear: () => {
        exec('removeFormat')
        if (around('h1, h2, h3, h4, h5, h6, blockquote')) exec('formatBlock', 'p')
        around(BLOCK)?.removeAttribute('style')
      },
      link: () => link(),
    }
    actions[command]()
    changed()
  }

  const bar = installToolbar(toolbar, { run, leave: back })

  // Le libellé n'est pas un `<label>`, qui ne vaut que pour un contrôle natif.
  field.querySelector('.ws-field__label').addEventListener('click', back)

  zone.addEventListener('focus', () => {
    exec('defaultParagraphSeparator', 'p')
    exec('styleWithCSS', false)
  })
  zone.addEventListener('keydown', (e) => {
    if (e.altKey && e.key === 'F10') {
      e.preventDefault()
      bar.focus()
      return
    }
    // Dans une citation, une ligne vide en sort.
    if (e.key === 'Enter' && !e.shiftKey && around('blockquote')?.textContent.trim() === '') {
      e.preventDefault()
      exec('formatBlock', 'p')
      changed()
      return
    }
    const command = commandOf(e, SHORTCUTS)
    if (!command) return
    e.preventDefault()
    if (button(command) || command === 'undo' || command === 'redo') run(command)
  })
  zone.addEventListener('beforeinput', (e) => {
    // Le Menu du navigateur annule aussi, par l'historique de l'éditeur.
    if (e.inputType.startsWith('history')) {
      e.preventDefault()
      run(e.inputType === 'historyUndo' ? 'undo' : 'redo')
      return
    }
    // Une zone vidée n'a plus de paragraphe : la frappe suivante en rouvre un.
    if (e.inputType === 'insertText' && !zone.querySelector(BLOCK)) exec('formatBlock', 'p')
  })
  zone.addEventListener('input', (e) =>
    changed(/^(?:insertText|insertComp|delete)/.test(e.inputType)),
  )
  zone.addEventListener('paste', (e) => {
    e.preventDefault()
    const plain = e.clipboardData.getData('text/plain')
    const html = e.clipboardData.getData('text/html')
    const address = plain.trim()
    if (!getSelection().isCollapsed && /^(?:https?:\/\/|mailto:|tel:)\S+$/i.test(address))
      exec('createLink', address)
    else if (html) exec('insertHTML', cleanPaste(html, reduced))
    else exec('insertText', plain)
    changed()
  })

  // « Insérer » : une variable s'écrit dans le texte ; celle qui est une adresse devient un lien.
  for (const item of field.querySelectorAll('[data-variable]'))
    item.addEventListener('click', () =>
      // Le Menu se ferme d'abord, et rend le focus à son déclencheur.
      setTimeout(() => {
        back()
        if ('address' in item.dataset) link(item.dataset.variable)
        else exec('insertText', item.dataset.variable)
      }),
    )

  return {
    follow() {
      if (document.activeElement !== zone) return
      keep()
      refresh()
    },
    /** Retirer un nœud du document y efface la sélection : elle se remet, le focus où il était. */
    around(move) {
      const kept = last
      const focused = document.activeElement
      move()
      last = kept
      if (focused === zone) back()
      else focused?.focus()
    },
  }
}

/** « Monter » et « Descendre » : le bloc change de place, son éditeur n'est ni refait ni rechargé. */
function installMoves(block, editor) {
  block.addEventListener('click', (e) => {
    const button = e.target.closest('[data-move]')
    if (!button || button.ariaDisabled === 'true') return
    const { parentElement: list, previousElementSibling, nextElementSibling } = block
    editor.around(() => {
      const next =
        button.dataset.move === 'up'
          ? previousElementSibling
          : nextElementSibling.nextElementSibling
      list.insertBefore(block, next)
    })
    for (const b of list.children) {
      b.querySelector('[data-move="up"]').ariaDisabled = b.previousElementSibling ? null : 'true'
      b.querySelector('[data-move="down"]').ariaDisabled = b.nextElementSibling ? null : 'true'
    }
  })
}

/** Monte les éditeurs Visuels de l'exemple, et le déplacement de leurs blocs. */
export function mountVisual(root, signal) {
  const fields = root.querySelectorAll('.ws-rich-text-field--visual')
  if (fields.length === 0) return
  const openLink = linkDialog(root)
  const editors = [...fields].map((field) => {
    const editor = install(field, openLink)
    const block = field.closest('[data-block]')
    if (block) installMoves(block, editor)
    return editor
  })
  document.addEventListener(
    'selectionchange',
    () => {
      for (const editor of editors) editor.follow()
    },
    { signal },
  )
}
