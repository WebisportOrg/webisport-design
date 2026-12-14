---
name: design-system
description: Applique le design system Webisport à toute tâche qui touche un Support (écran d'une app Flutter, du tableau de bord ou de Webigestion, page d'un Site public, E-mail du club, contenu de webisport-studio, texte d'interface, couleur, police, icône) ; à charger avant d'écrire ou de modifier un écran, un Composant, un texte d'interface ou un jeton.
version: 0.0.0
---

<!-- Squelette (ticket #16). La table « quoi charger », la boucle de vérification et le Floor recopié arrivent au ticket #20. -->

# Le design system Webisport

La doc du design system est copiée dans [`doc/`](doc/README.md), à la version du paquet `@webisport/design` de ce Support : elle décrit les jetons que ce Support emploie. Elle se range par Socle, puis par Gamme ; ne charger que le Socle et la Gamme du Support.

## Avant d'écrire

- Ne jamais choisir une valeur soi-même : couleur, police, rayon, espacement et durée viennent des variables `--ws-*`, du pont Tailwind ou des constantes Dart du paquet.
- Sur un Support d'un Club, n'employer que le Thème résolu, jamais une couleur brute du Club, ni l'Emblème ni Néo.
- Lire le statut d'une Fiche : une Fiche Brouillon porte des valeurs à arbitrer, qui peuvent encore changer.
