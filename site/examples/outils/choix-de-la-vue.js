// Le radio choisi montre sa vue tout de suite ; le focus reste sur le segment. Un Support reflète aussi
// ce choix dans son adresse, et le retient sur le poste. Sous 768 px, le Graphe n'est pas proposé : il ne
// reste que la Table, et le Choix disparaît, sans oublier ce qu'on avait choisi.
export default function (root, signal) {
  const choice = root.querySelector('.ws-view-switch')
  const views = [...root.querySelectorAll('[data-view]')]
  if (views.length === 0) return
  const wide = matchMedia(`(min-width: ${choice.dataset.from}px)`)
  const show = () => {
    choice.hidden = !wide.matches
    const chosen = wide.matches ? choice.querySelector(':checked').value : views[0].dataset.view
    for (const view of views) view.hidden = view.dataset.view !== chosen
  }
  choice.addEventListener('change', show)
  wide.addEventListener('change', show, { signal })
  show()
}
