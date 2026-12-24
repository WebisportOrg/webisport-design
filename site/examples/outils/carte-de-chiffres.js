// Les Cartes compactes d'un groupe filtrent la même liste : une au plus est choisie, et la presser de
// nouveau retire le filtre. Seule, la Carte bascule pour elle-même.
export default function (root) {
  for (const card of root.querySelectorAll('.ws-number-card[aria-pressed]'))
    card.addEventListener('click', () => {
      const chosen = card.ariaPressed !== 'true'
      for (const other of card.closest('[role="group"]')?.querySelectorAll('[aria-pressed]') ?? [])
        other.ariaPressed = 'false'
      card.ariaPressed = String(chosen)
    })
}
