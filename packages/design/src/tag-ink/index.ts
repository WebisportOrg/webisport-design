// `@webisport/design/tag-ink` : l'encre d'une Étiquette dont le Club choisit la couleur (le secteur
// d'un partenaire, la catégorie d'un article du wiki ; Fiche Étiquette, #99). C'est l'encre que la
// règle de dérivation pose sur un aplat, sur une couleur qui vient des données et non du Thème. Le
// paquet Dart `webisport_design` fait de même (`lib/src/tag_ink.dart`), et les deux se vérifient sur
// `etiquette/vecteurs.json`. Sans module de Node : il tourne dans le navigateur comme dans Node.
import { isHex } from '../theme/contrast.ts'
import { inkOn } from '../theme/ink.ts'
import { SOCLE } from '../theme/socle.g.ts'

/**
 * L'encre à poser sur `color` (`#rrggbb`) : le blanc s'il tient 4,5:1, sinon l'encre foncée du
 * Socle, sinon le noir pur. Lève une `TypeError` sur une couleur illisible : l'Étiquette est alors
 * neutre.
 */
export function tagInk(color: string): string {
  if (!isHex(color))
    throw new TypeError(`Couleur d’Étiquette illisible : « ${String(color)} », attendu #rrggbb`)
  return inkOn(color, SOCLE)
}
