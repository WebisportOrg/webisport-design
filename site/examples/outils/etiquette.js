// La couleur d'un secteur est une donnée du Club, ici `etiquette.json` : le Support la pose lui-même,
// avec l'encre que rend `tagInk` (paquet). Sans couleur, l'Étiquette reste neutre.
const sectors = await fetch(new URL('./etiquette.json', import.meta.url))
  .then((response) => response.json())
  .catch(() => [])

export default function (root) {
  for (const tag of root.querySelectorAll('.ws-tag[data-sector]')) {
    const sector = sectors.find(({ name }) => name === tag.textContent)
    if (!sector) continue
    tag.style.background = sector.color
    tag.style.color = sector.ink
  }
}
