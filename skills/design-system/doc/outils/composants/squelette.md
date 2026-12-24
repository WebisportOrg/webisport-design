---
nom: Squelette
statut: Spécifiée
identifiant: [Skeleton]
plateformes: [flutter, php, react]
theme: []
resume: La place immobile d'un contenu qui charge, à sa forme, masquée au lecteur d'écran, dans une zone qui dit ce qui charge.
---

# Squelette

## Usage

Le Squelette tient la place d'un contenu qui charge, à sa forme et à sa taille, pour que l'écran ne saute pas à son arrivée.

- Il se pose à la place des lignes d'une Table, des éléments d'une liste, d'une Liste de définitions, d'une Carte ou d'une Boîte de chiffres, d'un Portrait.
- Un chargement court n'en a pas besoin : rien ne s'affiche pendant les 500 premières millisecondes (500 ms, comme la référence Katalyx : un Squelette qui clignote le temps d'une réponse rapide gêne plus qu'il n'aide).
- Une action en cours sur un bouton prend l'état chargement du [Bouton](bouton.md), jamais un Squelette.
- Après le chargement viennent le contenu, ou l'[État vide](etat-vide.md) s'il n'y a rien, ou son cas « chargement échoué ».

## Anatomie

Un bloc plein, sans texte ni icône, de la forme de ce qu'il remplace :

| Forme | Dessin | Remplace |
|---|---|---|
| ligne | haute de la taille de police de son rôle, posée dans l'interligne de ce rôle ; rayon `radius-control` | une ligne de texte ; plusieurs lignes de largeurs inégales imitent un paragraphe, la dernière plus courte |
| bloc | de la taille de l'élément ; rayon de l'élément (`radius-control` pour un contrôle ou une Boîte de chiffres, `radius-card` pour une Carte) | une image, une Boîte de chiffres, une Carte |
| rond | de la taille du Portrait ; rayon `radius-full` | un Portrait |

Le bloc prend la couleur `line`, sur `surface` comme sur `background` (arbitrage de Victor, #24 ; `line`, le filet décoratif, est assez visible sans être lu comme un contrôle, et aucun rôle de la Gamme n'est fait pour un remplissage).

<!-- exemple squelette:formes -->

## Variantes

Aucune variante de style : la forme vient de ce que le Squelette remplace. L'appelant compose les formes d'une rangée (un rond, deux lignes) et répète la rangée autant de fois que la place attendue le demande (une page de Table), pas davantage.

<!-- exemple squelette:rangees -->

## États

Un seul : **immobile**. Ni scintillement, ni pulsation, ni balayage : un mouvement en boucle qui dure tant que le chargement dure est interdit par `auto-moving-content`. Immobile, le Squelette respecte le mouvement réduit sans réglage.

## Comportement

- L'appelant rend les Squelettes après le délai, puis le contenu à leur place, d'un coup, sans fondu (`fade-in-on-entry`).
- La zone qui charge porte `aria-busy="true"` jusqu'à l'arrivée du contenu, puis le retire.
- Le focus ne va jamais dans un Squelette ; s'il était dans la zone avant un rechargement (un filtre changé), il reste sur le contrôle qui a déclenché le chargement.

<!-- exemple squelette:a-essayer -->

## Rédaction

- **Règle** · Reflex · relecture : la zone qui charge a un nom qui dit ce qu'elle contiendra (« Clubs du jour »), lu à la place des Squelettes.
- **Règle** · Reflex · relecture : aucun texte « Chargement… » ni indicateur qui tourne à côté des Squelettes ; la forme suffit.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 7.1, 7.5, 13.8.

- **Squelette** : masqué aux technologies d'assistance (`aria-hidden="true"` sur le web, `ExcludeSemantics` dans l'app) : il n'a rien à dire.
- **Zone** : elle porte son nom (`aria-labelledby` vers son titre, ou `aria-label`) et `aria-busy="true"` pendant le chargement ; dans l'app, un `Semantics` qui nomme la zone et dit qu'elle charge (« Clubs du jour, en chargement »).
- **Mouvement** : aucun (`auto-moving-content`, WCAG 2.2.2).
- Aucune touche : le Squelette n'est pas interactif.

<!-- jetons:debut squelette-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `line` | chargement, dans une Carte | `surface` | 3:1 | 1,28:1 | non |
| `line` | chargement, sur le fond de l'écran | `background` | 3:1 | 1,15:1 | non |
<!-- jetons:fin -->

Ces deux paires ne tiennent pas 3:1, et n'ont pas à le faire : le Squelette est décoratif et ne porte aucune information (WCAG 1.4.11 ne vise que ce qui est nécessaire pour comprendre), comme les filets de la Fiche Couleur (« Échecs connus »). Ce qui dit le chargement est le nom de la zone et `aria-busy`.

## À faire / À éviter

- **À faire** · Reflex · relecture : des Squelettes de la forme et de la taille du contenu attendu, pour que rien ne saute.
- **À éviter** · Floor · relecture `auto-moving-content` : un Squelette qui scintille ou pulse en boucle, comme le shimmer de l'app.
- **À faire** · Reflex · relecture : `aria-busy` et un nom sur la zone qui charge.
- **À éviter** · Reflex · relecture `fade-in-on-entry` : le contenu qui arrive en fondu à la place des Squelettes.
- **À éviter** · Floor · lint `hardcoded-color` : le gris d'un Squelette pris à Material (`Colors.grey[300]`).

## Jetons consommés

<!-- jetons:debut squelette-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `line` | `#dde2e7` | le bloc |
| `radius-control` | 4 px | la ligne, le bloc d'un contrôle |
| `radius-card` | 8 px | le bloc d'une Carte |
| `radius-full` | 9999 px | le rond d'un Portrait |
| `font-size-body` | 16 px | la hauteur d'une ligne de corps |
| `line-height-body` | 24 px | l'interligne où elle se pose |
| `font-size-table` | 14 px | la hauteur d'une ligne de Table |
| `line-height-table` | 20 px | l'interligne d'une ligne de Table |
| `space-8` | 8 px | l'écart entre les formes d'une rangée |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSSkeleton` | un `Container` habillé dans `ExcludeSemantics`, sans la dépendance `shimmer` | le code partagé des Applications (`webisport/lib/core/`) ; le paquet ne livre aucun widget (ADR 0011) |
| PHP | `.ws-skeleton` | une `span` vide, `aria-hidden="true"`, dans une zone à `aria-busy` | le plugin |
| React | `Skeleton` | une `span` native vide, `aria-hidden="true"` ; aucune primitive de Base UI (ADR 0013) | Webigestion ; le paquet ne livre aucun Composant React |

## Migration

Le Squelette remplace les shimmers du code partagé (`core/widgets/shimmers/`) et de la boutique (`LineShimmer`, `SquareShimmer`, `RoundShimmer`, `GridShimmer`, `ConversationShimmer`), `loadingHtml`, `setWrapperLoading` et `.webisport-loading-placeholder` du tableau de bord. Le shimmer de l'app disparaît avec sa dépendance `shimmer`.
