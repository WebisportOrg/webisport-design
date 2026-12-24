// Un rechargement, de 2 s ici : la zone est occupée tout de suite, ses Squelettes ne paraissent qu'après
// 500 ms, et le contenu reprend leur place d'un coup. Le focus reste sur le déclencheur.
export default function (root) {
  for (const zone of root.querySelectorAll('[data-loading]')) {
    const [content, skeletons] = zone.children
    const show = (loading) => {
      content.hidden = loading
      skeletons.hidden = !loading
    }
    root.querySelector('[data-reload]').addEventListener('click', () => {
      if (zone.ariaBusy === 'true') return
      zone.ariaBusy = 'true'
      setTimeout(show, 500, true)
      setTimeout(() => {
        show(false)
        zone.ariaBusy = null
      }, 2000)
    })
  }
}
