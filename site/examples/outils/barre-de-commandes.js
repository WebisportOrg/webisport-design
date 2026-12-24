// Ce que les deux Saisies de texte mis en forme partagent : la barre au clavier, et la lecture d'un raccourci.

/** Un seul arrêt de tabulation ; les flèches passent d'une commande à l'autre, Échap rend le focus au texte. */
export function installToolbar(toolbar, { run, leave }) {
  const commands = [...toolbar.querySelectorAll('button')].filter((b) => !b.closest('[popover]'))
  const point = (button) => {
    for (const c of commands) c.tabIndex = c === button ? 0 : -1
  }
  toolbar.addEventListener('click', (e) => {
    const button = e.target.closest('[data-command]')
    if (!button) return
    point(button)
    if (button.ariaDisabled !== 'true') run(button.dataset.command)
  })
  toolbar.addEventListener('keydown', (e) => {
    const at = commands.indexOf(e.target.closest('button'))
    if (at < 0) return
    if (e.key === 'Escape' && leave) {
      e.preventDefault()
      leave()
      return
    }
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
  return { focus: () => commands.find((c) => c.tabIndex === 0)?.focus() }
}

/** La commande d'un raccourci : une lettre se lit sur la touche, un chiffre à sa place. AltGr n'en est jamais un : il écrit `#` et `~` sur un clavier français. */
export function commandOf(e, shortcuts) {
  if (!(e.ctrlKey || e.metaKey) || e.getModifierState('AltGraph')) return undefined
  const key = /^[a-z]$/i.test(e.key) ? `Key${e.key.toUpperCase()}` : e.code
  return shortcuts[(e.altKey ? 'Alt+' : '') + (e.shiftKey ? 'Shift+' : '') + key]
}
