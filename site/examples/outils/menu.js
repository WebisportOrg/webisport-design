// Le Menu au clavier, selon le motif `menu` de l'APG. Le natif ouvre, ferme par Échap ou un clic dehors,
// et rend le focus au déclencheur (`popovertarget`, `popover`) ; ici, les flèches, la recherche par
// lettre et les lignes à choix. Un Menu dont le déclencheur est déclaré ouvert (`aria-expanded`) s'ouvre
// au montage, sans prendre le focus.
const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export default function (root) {
  for (const trigger of root.querySelectorAll('[aria-haspopup="menu"][popovertarget]')) {
    const menu = root.querySelector(`#${trigger.getAttribute('popovertarget')}`)
    const items = [...menu.querySelectorAll('[role^="menuitem"]')]
    let entry = items[0]

    const open = (item) => {
      entry = item
      menu.showPopover({ source: trigger })
    }
    menu.addEventListener('beforetoggle', (e) => {
      trigger.ariaExpanded = String(e.newState === 'open')
    })
    menu.addEventListener('toggle', (e) => {
      if (e.newState === 'open') entry?.focus()
      entry = items[0]
    })
    if (trigger.ariaExpanded === 'true') {
      entry = undefined
      menu.showPopover({ source: trigger })
    }
    trigger.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
      e.preventDefault()
      open(e.key === 'ArrowDown' ? items[0] : items.at(-1))
    })
    menu.addEventListener('keydown', (e) => {
      const at = items.indexOf(document.activeElement)
      const targets = {
        ArrowDown: items[(at + 1) % items.length],
        ArrowUp: items.at(at <= 0 ? -1 : at - 1),
        Home: items[0],
        End: items.at(-1),
      }
      // Tab ferme, et part du déclencheur, à qui le Menu vient de rendre le focus.
      if (e.key === 'Tab') menu.hidePopover()
      else if (targets[e.key]) {
        e.preventDefault()
        targets[e.key].focus()
      } else if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const after = [...items.slice(at + 1), ...items.slice(0, at + 1)]
        after.find((i) => plain(i.textContent.trim()).startsWith(plain(e.key)))?.focus()
      }
    })
    menu.addEventListener('click', (e) => {
      const item = e.target.closest('[role^="menuitem"]')
      if (!item || item.ariaDisabled === 'true') return
      if (item.role === 'menuitemcheckbox') {
        item.ariaChecked = String(item.ariaChecked !== 'true')
        return
      }
      if (item.role === 'menuitemradio')
        for (const other of item
          .closest('[role="group"]')
          .querySelectorAll('[role="menuitemradio"]'))
          other.ariaChecked = String(other === item)
      menu.hidePopover()
      trigger.focus()
    })
  }
}
