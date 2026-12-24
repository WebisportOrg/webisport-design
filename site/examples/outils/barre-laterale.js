// Le tiroir et la variante repliée. Le tiroir est un `<dialog>` : le natif donne l'inertie de la page,
// Échap et le retour du focus. Le même panneau y passe le temps qu'il est ouvert, et rien n'est écrit deux
// fois. Un Support garde aussi le choix de replier dans le navigateur.
export default function (root, signal) {
  for (const sidebar of root.querySelectorAll('.ws-sidebar')) {
    const panel = sidebar.querySelector('.ws-sidebar__panel')
    const drawer = sidebar.querySelector('.ws-sidebar__drawer')
    const fold = sidebar.querySelector('.ws-sidebar__fold')

    fold?.addEventListener('click', () => {
      const folded = sidebar.classList.toggle('ws-sidebar--folded')
      fold.ariaExpanded = String(!folded)
      fold.querySelector('.ws-button__label').textContent = folded
        ? 'Déplier la navigation'
        : 'Replier la navigation'
      fold.querySelector('.ws-icon').className =
        `ws-icon ws-icon--left_panel_${folded ? 'open' : 'close'}`
    })

    if (!drawer) continue
    sidebar.querySelector('[data-open]').addEventListener('click', () => {
      drawer.append(panel)
      drawer.showModal()
    })
    drawer.addEventListener('close', () => sidebar.prepend(panel))
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer || e.target.closest('[data-close], a')) drawer.close()
    })
    matchMedia('(min-width: 1024px)').addEventListener(
      'change',
      (e) => {
        if (e.matches && drawer.open) drawer.close()
      },
      { signal },
    )
  }
}
