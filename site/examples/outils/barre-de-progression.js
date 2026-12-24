// La Barre n'annonce rien : l'action qui la fait avancer dit son résultat. Elle recommence à zéro après
// la dernière Action, pour qu'on puisse la revoir vide, puis pleine.
export default function (root) {
  root.querySelector('[data-advance]')?.addEventListener('click', () => {
    const bar = root.querySelector('.ws-progress')
    const progress = bar.querySelector('progress')
    const value = progress.value === progress.max ? 0 : Math.min(progress.value + 5, progress.max)
    const text = `${value} sur ${progress.max}`
    progress.value = value
    progress.setAttribute('aria-valuetext', text)
    bar.querySelector('.ws-progress__value').textContent = text
    bar.querySelector('.ws-progress__fill').toggleAttribute('data-empty', value === 0)
    bar.style.setProperty('--progress', (value / progress.max) * 100)
    root.querySelector('[role="status"]').textContent = value
      ? 'Actions terminées'
      : 'Intégration remise à zéro'
  })
}
