---
nom: Étiquette
statut: Brouillon
identifiant: [Tag]
plateformes: [flutter, php, react]
theme: []
resume: Une marque neutre qui classe une chose (catégorie, sport, rôle, secteur), sans état ni couleur, dans un filet fin.
---

# Étiquette

## Usage

L'Étiquette classe une chose : la catégorie d'un membre, le sport d'un Club, le secteur d'un partenaire, la catégorie d'un article du wiki, le rôle d'un interlocuteur (« Principal »). Elle remplace `PartnerSectorBadge`, `WikiCategoryBadge`, `WikiInternalBadge` et les puces de rôle de l'app ; `renderScopeBadge`, `getTypeBadgeClass` et la part neutre de `render_badge` du tableau de bord (inventaire, rang 2).

- Elle dit un **classement**, qui ne change pas avec la vie de la chose. Un **état** (payé, en attente, refusé, en cours) prend le [Statut](statut.md) ; un **nombre** sur une icône prend le [Compteur](compteur.md).
- Elle est **neutre** : aucune couleur par catégorie, aucune couleur d'état, aucune couleur du Club. Une couleur par catégorie reviendrait au « Badge » qu'elle remplace, et ferait croire à un état.
- Elle reprend les anciens tons `primary` (couleur du Club) et `info` du tableau de bord quand ils classent : « Saison 2025-2026 », « Personnalisé », « Gratuit », « Interne », une catégorie de membre. La correspondance complète est dans la Fiche du [Statut](statut.md).
- Plusieurs Étiquettes se suivent sur une ligne, séparées par `space-4`, et passent à la ligne entières.
- Elle ne se clique pas. Filtrer par catégorie passe par les Puces de filtre ou une Liste de choix ; une catégorie qu'on retire d'une sélection est une Puce de filtre, pas une Étiquette.

## Anatomie

1. **Conteneur** : fond `surface`, filet de 1 px en `line-strong`, rayon `radius-control`. Marges `space-2` en haut et en bas, `space-8` à gauche et à droite, comme le Statut, pour qu'un Statut et une Étiquette posés côte à côte aient la même hauteur (à arbitrer : marges relevées dans le prototype de Webigestion, les mêmes que celles proposées au Statut).
2. **Libellé** : DM Sans (`font-text`), `font-size-body-dense`, `font-weight-regular`, `line-height-body-dense`, en `text`, sur une seule ligne, en casse normale. La taille est celle du libellé d'un contrôle (arbitrage de Victor, #24) ; la graisse reste normale, pour la raison qui suit.

Pas d'icône : l'Étiquette n'a que son libellé. Son libellé en graisse normale et son filet la distinguent du Statut, au libellé demi-gras sur un lavis. Les conventions communes aux Composants des Outils (rayons, hauteurs, focus, désactivé) sont dans la Fiche du [Bouton](bouton.md).

Le filet est en `line-strong`, le filet appuyé décoratif, et non en `field-border` : `field-border` est la limite d'un contrôle, et une Étiquette qui en prendrait l'allure ressemblerait à un Bouton secondaire, qu'on clique.

## Variantes

Aucune : l'Étiquette n'a ni ton, ni taille, ni icône. Elle se pose de la même façon sur `surface` (Carte, Table) et sur `background` (fond de l'écran), où son fond `surface` la détache.

## États

L'Étiquette n'a pas d'état interactif : ni survol, ni focus, ni appui, ni désactivé.

- **Dans une ligne survolée ou sélectionnée** : elle ne change pas.
- **Dans un contexte inactif** : elle garde son allure, sans opacité.
- **Chargement** : un Squelette tient sa place.

Les contrastes sont dans le tableau de la rubrique Accessibilité.

## Comportement

Aucun : l'Étiquette ne prend pas le focus et ne réagit ni au pointeur ni au toucher. Elle ne s'anime pas. Un libellé trop long passe à la ligne entier plutôt que d'être tronqué ; une suite d'Étiquettes passe à la ligne entre deux Étiquettes, jamais au milieu de l'une d'elles.

## Rédaction

- **Règle** · Reflex · relecture : un ou deux mots, sans verbe (« Football », « Principal », « Interne »).
- **Règle** · Reflex · relecture : une même catégorie garde le même libellé dans tout le Support.
- **Règle** · Floor · lint `uppercase-in-source` : le libellé s'écrit en casse normale ; une Étiquette n'est jamais en capitales.
- **Règle** · Reflex · lint `context-vocabulary` : le libellé prend le vocabulaire de `CONTEXT.md` (« Parent », « Dirigeant »).

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2 (contraste du texte), 3.3 (contraste des éléments graphiques), 10.4 (texte agrandi à 200 %).

- **Nom** : le libellé, lu tel quel. L'Étiquette est un texte (`<span>` sur le web, un `Text` dans Flutter), sans rôle ARIA.
- **Liste** : une suite d'Étiquettes qui forme un ensemble (les catégories d'un article) peut être une liste (`<ul>` sans puce) pour que le lecteur d'écran en annonce le nombre ; deux Étiquettes isolées restent des `<span>`.
- **Clavier** : aucune touche ; l'Étiquette n'est pas interactive.
- **Agrandissement** : elle grandit avec le texte (`text-scaling-blocked`).

Contrastes par état. L'Étiquette n'a qu'un état, le repos.

<!-- jetons:debut etiquette-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | repos, libellé | `surface` | 4,5:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Le filet `line-strong` ne tient pas 3:1 sur `surface` (1,76:1, Fondation Couleur) : il est décoratif, et le libellé porte seul le sens ; aucune information ne dépend de la limite de l'Étiquette (WCAG 1.4.11). Il n'y a pas d'état désactivé.

## À faire / À éviter

- **À faire** · Reflex · relecture : une Étiquette pour un classement (« Football »), un Statut pour un état (« Signé »).
- **À éviter** · Floor · relecture `raw-club-color` : une Étiquette à la couleur du Club, comme l'ancien ton `primary` du tableau de bord.
- **À faire** · Reflex · relecture : des libellés d'un ou deux mots, sans verbe.
- **À éviter** · Floor · lint `hardcoded-color` : une couleur par catégorie, donnée par un hex ou une classe hors du pont.
- **À éviter** · Floor · lint `deprecated-element` : un `*Badge` ou une classe `.webisport-badge-*` pour classer.
- **À éviter** · Reflex · relecture : une Étiquette cliquable pour filtrer ; le filtre passe par les Puces de filtre.

## Jetons consommés

<!-- jetons:debut etiquette-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond |
| `line-strong` | `#b9c2cc` | le filet de 1 px |
| `text` | `#15191e` | le libellé |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-size-body-dense` | 14 px | le libellé |
| `font-weight-regular` | 400 | le libellé |
| `line-height-body-dense` | 20 px | le libellé |
| `space-2` | 2 px | marge haute et basse |
| `space-4` | 4 px | écart entre deux Étiquettes |
| `space-8` | 8 px | marge gauche et droite |
| `radius-control` | 4 px | l'arrondi |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSTag` | un `Container` décoré et un `Text` ; ni `Chip` ni `Badge` de Material, qui appellent le clic ou que le garde-fou `deprecated-element` refuse | le code partagé des Applications (`webisport/lib`) ; `webisport_design` ne livre aucun widget (ADR 0011) |
| PHP (tableau de bord) | `.ws-tag` | un `<span>` ; une méthode de rendu commune remplace la part neutre de `render_badge`, `renderScopeBadge` et `getTypeBadgeClass` | le plugin |
| React (Webigestion) | `<Tag>Football</Tag>` | un `<span>` natif ; aucune primitive de Base UI (ADR 0013) | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) |

Aucune plateforme n'offre de propriété de couleur : le typage refuse un ton, et la classe n'a pas de modificateur.
