// « Copier » écrit le texte exact du bloc dans le presse-papiers. L'Annonce de succès attend que ce soit
// fait. Refusé par le navigateur, tout le texte se sélectionne pour que Ctrl + C suffise.
import { announce } from './annonce.js'

export default function (root) {
  for (const copyable of root.querySelectorAll('.ws-copyable-text')) {
    const block = copyable.querySelector('.ws-copyable-text__block')
    const button = copyable.querySelector('[data-copied]')
    if (!button) continue

    // Au-delà de douze lignes, à cette largeur, le bloc défile : le clavier doit l'atteindre.
    new ResizeObserver(() => {
      const scrolls = block.scrollHeight > block.clientHeight
      if (scrolls) block.setAttribute('role', 'region')
      else block.removeAttribute('role')
      if (scrolls) block.tabIndex = 0
      else block.removeAttribute('tabindex')
    }).observe(block)

    button.addEventListener('click', async () => {
      try {
        if ('refused' in button.dataset) throw new Error('refusé')
        await navigator.clipboard.writeText(block.textContent)
        announce(root, { text: button.dataset.copied, trigger: button })
      } catch {
        getSelection().selectAllChildren(block)
        const text =
          'Copie impossible\u00a0: le texte est sélectionné, copiez-le avec Ctrl + C (⌘ + C sur Mac).'
        announce(root, { text, tone: 'error', trigger: button })
      }
    })
  }
}
