// Les Onglets d'une même page, selon le motif `tablist` de l'APG : un seul dans l'ordre du Tab, les flèches
// choisissent en boucle, Début et Fin vont aux extrêmes. La marque glisse depuis l'onglet quitté. Le script
// cache lui-même les autres panneaux : sans lui, tous se lisent, l'un sous l'autre.
export default function (root) {
  for (const list of root.querySelectorAll('.ws-tabs__list[role="tablist"]')) {
    const tabs = [...list.querySelectorAll('[role="tab"]')]
    const panelOf = (tab) => root.querySelector(`#${tab.getAttribute('aria-controls')}`)

    const slide = (from, to) => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const style = getComputedStyle(to)
      const a = from.getBoundingClientRect()
      const b = to.getBoundingClientRect()
      to.animate(
        [
          {
            transformOrigin: 'left',
            transform: `translateX(${a.left - b.left}px) scaleX(${a.width / b.width})`,
          },
          { transformOrigin: 'left', transform: 'none' },
        ],
        {
          pseudoElement: '::before',
          duration: Number.parseFloat(style.getPropertyValue('--ws-duration-medium')),
          easing: style.getPropertyValue('--ws-easing-enter'),
        },
      )
    }
    const choose = (tab) => {
      const before = tabs.find((t) => t.ariaSelected === 'true')
      for (const t of tabs) {
        t.ariaSelected = String(t === tab)
        t.tabIndex = t === tab ? 0 : -1
        const panel = panelOf(t)
        if (panel) panel.hidden = t !== tab
      }
      if (tab === before) return
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      if (before) slide(before, tab)
    }
    const chosen = tabs.find((t) => t.ariaSelected === 'true')
    if (chosen) choose(chosen)
    list.addEventListener('click', (e) => {
      const tab = e.target.closest('[role="tab"]')
      if (tab) choose(tab)
    })
    list.addEventListener('keydown', (e) => {
      const at = tabs.indexOf(e.target.closest('[role="tab"]'))
      const target = {
        ArrowRight: tabs[(at + 1) % tabs.length],
        ArrowLeft: tabs.at(at - 1),
        Home: tabs[0],
        End: tabs.at(-1),
      }[e.key]
      if (!target) return
      e.preventDefault()
      target.focus()
      choose(target)
    })
  }
}
