// La suite du Fil : une page de plus sous la dernière, après l'attente du serveur, ici d'une seconde. Le
// focus va au premier élément ajouté, et la région annonce combien il y en a.
export default function (root) {
  for (const button of root.querySelectorAll('.ws-timeline [data-more]')) {
    // ast-grep-ignore: context-vocabulary — l'élément HTML `template`, pas un mot de l'interface.
    const next = root.querySelector('template')
    const live = button.parentElement.querySelector('[aria-live]')
    button.addEventListener('click', () => {
      if (button.ariaBusy === 'true') return
      button.ariaBusy = button.ariaDisabled = 'true'
      setTimeout(() => {
        const page = next.content.cloneNode(true)
        const items = [...page.querySelectorAll('.ws-timeline__item')]
        items[0].tabIndex = -1
        button.parentElement.before(page)
        items[0].focus()
        live.textContent = `${items.length} éléments de plus`
        button.remove()
      }, 1000)
    })
  }
}
