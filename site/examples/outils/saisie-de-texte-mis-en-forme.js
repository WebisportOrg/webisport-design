// Le Markdown restreint : la barre de commandes et ses raccourcis posent ou retirent la syntaxe dans la
// zone, et l'aperçu la suit. Rien d'autre que la liste fermée de la Fiche n'est interprété, et aucun HTML
// n'est jamais rendu.
const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const LINK = /\[([^\]\n]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)/
const BOLD = /\*\*(\S(?:.*?\S)?)\*\*/

function inline(text) {
  const [first] = [LINK, BOLD]
    .map((pattern) => pattern.exec(text))
    .filter(Boolean)
    .sort((a, b) => a.index - b.index)
  if (!first) return escape(text)
  const [whole, inner, address] = first
  const rendered = address
    ? `<a class="ws-link" href="${escape(address)}">${inline(inner)}</a>`
    : `<strong>${inline(inner)}</strong>`
  return (
    escape(text.slice(0, first.index)) + rendered + inline(text.slice(first.index + whole.length))
  )
}

const BLOCKS = [
  { pattern: /^## +/, tag: (level) => `h${level}`, name: 'title' },
  { pattern: /^### +/, tag: (level) => `h${level + 1}`, name: 'subtitle' },
  { pattern: /^- +/, list: 'ul' },
  { pattern: /^\d+\. +/, list: 'ol' },
]

/** Le rendu d'un texte ; `level` est le niveau du premier titre, que fixe le Support. */
export function renderRichText(markdown, level = 2) {
  const blocks = []
  let open
  for (const line of markdown.split('\n')) {
    const kind = BLOCKS.find(({ pattern }) => pattern.test(line))
    const content = inline(line.replace(kind?.pattern ?? '', ''))
    if (!line.trim()) open = undefined
    else if (kind?.tag) {
      const tag = kind.tag(level)
      blocks.push([`<${tag} class="ws-rich-text__${kind.name}">${content}</${tag}>`])
      open = undefined
    } else {
      const tag = kind?.list ?? 'p'
      if (open?.tag !== tag) {
        open = { tag, lines: [] }
        blocks.push(open)
      }
      open.lines.push(kind ? `<li>${content}</li>` : content)
    }
  }
  return blocks
    .map((block) =>
      block.tag
        ? `<${block.tag}>${block.lines.join(block.tag === 'p' ? ' ' : '')}</${block.tag}>`
        : block[0],
    )
    .join('\n')
}

const LINE = /^(?:#{2,3} +|- +|\d+\. +)/
/** Ce que chaque commande pose : une paire autour de la sélection, ou un début de ligne. */
const PREFIXES = {
  title: () => '## ',
  subtitle: () => '### ',
  bullets: () => '- ',
  numbers: (i) => `${i + 1}. `,
}
const SAME = { title: /^## +/, subtitle: /^### +/, bullets: /^- +/, numbers: /^\d+\. +/ }
const SHORTCUTS = {
  KeyB: 'bold',
  KeyK: 'link',
  'Alt+Digit2': 'title',
  'Alt+Digit3': 'subtitle',
  'Shift+Digit8': 'bullets',
  'Shift+Digit7': 'numbers',
}

function edit(area) {
  /** Remplace un passage par l'insertion du navigateur, qui garde l'historique d'annulation. */
  const replace = (start, end, text) => {
    area.focus()
    area.setSelectionRange(start, end)
    const done = text
      ? document.execCommand('insertText', false, text)
      : document.execCommand('delete')
    if (done) return
    area.setRangeText(text, start, end, 'end')
    area.dispatchEvent(new Event('input', { bubbles: true }))
  }
  const run = (command) => {
    const { selectionStart: start, selectionEnd: end, value } = area
    const selected = value.slice(start, end)
    if (command === 'bold') {
      if (value.slice(start - 2, start) === '**' && value.slice(end, end + 2) === '**') {
        replace(start - 2, end + 2, selected)
        area.setSelectionRange(start - 2, end - 2)
      } else {
        replace(start, end, `**${selected}**`)
        area.setSelectionRange(start + 2, end + 2)
      }
      return
    }
    if (command === 'link') {
      replace(start, end, `[${selected}](https://)`)
      const address = start + selected.length + 3
      area.setSelectionRange(address, address + 'https://'.length)
      return
    }
    const from = value.lastIndexOf('\n', start - 1) + 1
    const next = value.indexOf('\n', end)
    const to = next < 0 ? value.length : next
    const lines = value.slice(from, to).split('\n')
    const has = lines.every((line) => SAME[command].test(line))
    const text = lines
      .map((line, i) => (has ? '' : PREFIXES[command](i)) + line.replace(LINE, ''))
      .join('\n')
    replace(from, to, text)
    // Une ligne seule garde son curseur ; plusieurs restent sélectionnées.
    if (lines.length > 1) area.setSelectionRange(from, from + text.length)
    else {
      const shift = text.length - (to - from)
      area.setSelectionRange(Math.max(from, start + shift), Math.max(from, end + shift))
    }
  }

  area.addEventListener('keydown', (e) => {
    const modifier = (e.altKey ? 'Alt+' : '') + (e.shiftKey ? 'Shift+' : '')
    const command = (e.ctrlKey || e.metaKey) && SHORTCUTS[modifier + e.code]
    if (command) {
      e.preventDefault()
      run(command)
      return
    }
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return
    const { selectionStart: at, selectionEnd: end, value } = area
    const from = value.lastIndexOf('\n', at - 1) + 1
    const [marker, number] = /^(?:- |(\d+)\. )/.exec(value.slice(from, at)) ?? []
    if (!marker || at !== end) return
    e.preventDefault()
    // Un élément vide termine la liste.
    if (from + marker.length === at) replace(from, at, '')
    else replace(at, at, `\n${number ? `${Number(number) + 1}. ` : marker}`)
  })
  area.addEventListener('paste', (e) => {
    const address = e.clipboardData.getData('text/plain').trim()
    const { selectionStart: start, selectionEnd: end, value } = area
    if (start === end || !/^(?:https?:\/\/|mailto:)\S+$/.test(address)) return
    e.preventDefault()
    replace(start, end, `[${value.slice(start, end)}](${address})`)
  })
  return run
}

export default function (root) {
  for (const field of root.querySelectorAll('.ws-rich-text-field')) {
    const area = field.querySelector('textarea')
    const preview = field.querySelector('.ws-rich-text-field__preview')
    const run = edit(area)

    // La barre : un seul arrêt de tabulation, les flèches passent d'une commande à l'autre.
    const toolbar = field.querySelector('[role="toolbar"]')
    const commands = [...toolbar.querySelectorAll('[data-command]')]
    const point = (button) => {
      for (const c of commands) c.tabIndex = c === button ? 0 : -1
    }
    toolbar.addEventListener('click', (e) => {
      const button = e.target.closest('[data-command]')
      if (!button) return
      point(button)
      run(button.dataset.command)
    })
    toolbar.addEventListener('keydown', (e) => {
      const at = commands.indexOf(e.target.closest('[data-command]'))
      const target = {
        ArrowRight: commands[(at + 1) % commands.length],
        ArrowLeft: commands.at(at - 1),
        Home: commands[0],
        End: commands.at(-1),
      }[e.key]
      if (!target) return
      e.preventDefault()
      point(target)
      target.focus()
    })

    let pause
    area.addEventListener('input', () => {
      clearTimeout(pause)
      pause = setTimeout(() => {
        preview.innerHTML =
          renderRichText(area.value) ||
          '<p class="ws-rich-text__empty">Rien à prévisualiser pour l’instant.</p>'
      }, 200)
    })

    // En forme étroite, chaque moitié est le panneau de son Onglet ; large, il n'y a plus d'Onglets.
    const tabs = [...field.querySelectorAll('[role="tab"]')]
    new ResizeObserver(() => {
      for (const tab of tabs) {
        const panel = field.querySelector(`#${tab.getAttribute('aria-controls')}`)
        if (tab.checkVisibility()) {
          panel.setAttribute('role', 'tabpanel')
          panel.setAttribute('aria-labelledby', tab.id)
        } else {
          panel.removeAttribute('role')
          panel.removeAttribute('aria-labelledby')
        }
      }
    }).observe(field)
  }
}
