// Le Menu de l'app se ferme aussi par son voile et dès qu'on choisit une entrée ; le natif et
// `fenetre.js` font le reste (Échap, l'inertie de l'écran, le focus rendu à « Menu »).
export default function (root) {
  for (const menu of root.querySelectorAll('.ws-app-menu'))
    menu.addEventListener('click', ({ target, clientX }) => {
      const onScrim = target === menu && clientX < menu.getBoundingClientRect().left
      if (onScrim || target.closest('a')) menu.close()
    })
}
