// La couleur d'un secteur est une donnée du Club, ici `etiquette.json` : le Support la pose lui-même,
// avec l'encre que rend `inkOn` (paquet). Sans couleur, l'Étiquette reste neutre.
const sectors = fetch(new URL('./etiquette.json', import.meta.url))
  .then((response) => response.json())
  .catch(() => [])

export default async function (root) {
  // Lus avant l'attente : l'exemple peut se remonter entre-temps.
  const tags = [...root.querySelectorAll('.ws-tag[data-sector]')]
  for (const { name, color, ink } of tags.length > 0 ? await sectors : [])
    for (const tag of tags.filter((t) => t.textContent === name)) {
      tag.style.background = color
      tag.style.color = ink
    }
}
