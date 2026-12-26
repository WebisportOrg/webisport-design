// `@webisport/design/ink` : l'encre d'un fond dont la couleur ne vient pas du Thème (#99). Deux
// emplois : une Étiquette dont le Club choisit la couleur (Fiche Étiquette), et le fond que l'auteur
// d'une publication choisit (Fondation Couleur). C'est l'encre que la règle de dérivation pose sur un
// aplat. Le paquet Dart `webisport_design` fait de même (`lib/src/ink.dart`), et les deux se vérifient
// sur `encre/vecteurs.json`. Sans module de Node : il tourne dans le navigateur comme dans Node.
import { isHex } from '../theme/contrast.ts'
import { inkWith } from '../theme/ink.ts'
import { SOCLE } from '../theme/socle.g.ts'

/**
 * L'encre à poser sur `background` (`#rrggbb`) : le blanc s'il tient 4,5:1, sinon l'encre foncée du
 * Socle, sinon le noir pur. Lève une `TypeError` sur une couleur illisible : l'appelant reste alors
 * neutre.
 */
export function inkOn(background: string): string {
  if (!isHex(background))
    throw new TypeError(`Couleur illisible : « ${String(background)} », attendu #rrggbb`)
  return inkWith(background, SOCLE)
}
