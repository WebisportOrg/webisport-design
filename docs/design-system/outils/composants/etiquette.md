---
nom: Étiquette
statut: Spécifiée
identifiant: [Tag]
plateformes: [flutter, php, react]
theme: []
resume: Une marque qui classe une chose (catégorie, sport, rôle, secteur), neutre, à l'une des quatre teintes de classement ou, dans l'app, à la couleur choisie par le Club, sans état et toujours sans icône.
---

# Étiquette

## Usage

L'Étiquette classe une chose : la catégorie d'un membre, le sport d'un Club, le secteur d'un partenaire, la catégorie d'un article du wiki, le rôle d'un interlocuteur (« Principal »).

- Elle dit un **classement**, qui ne change pas avec la vie de la chose. Un **état** (payé, en attente, refusé, en cours) prend le [Statut](statut.md) ; un **nombre** sur une icône prend le [Compteur](compteur.md).
- Elle est **neutre, ou prend une teinte de classement** (`tag-neutral-or-reserved`) : quatre teintes fixes, réservées aux Étiquettes et sans signification, qui aident à repérer les valeurs d'une colonne. Elle ne prend jamais une Couleur de sujet, qui ferait croire à un état, ni la Teinte du Thème, qui dit « actif » ou « cliquable » et la ferait prendre pour un Bouton secondaire. Seule exception, dans l'app : une valeur dont **le Club choisit la couleur** la garde (voir [Variantes](#la-couleur-choisie-par-le-club)).
- Elle n'a **jamais d'icône** : un Statut en a toujours une, et les deux ne se confondent pas.
- Plusieurs Étiquettes se suivent sur une ligne, séparées par `space-4`, et passent à la ligne entières.
- Elle ne se clique pas. Filtrer par catégorie passe par les Puces de filtre ou une Liste de choix ; une catégorie qu'on retire d'une sélection est une Puce de filtre, pas une Étiquette.

## Anatomie

1. **Conteneur** : le fond de sa teinte, ou `background` pour la neutre, rayon `radius-control`, sans filet. Marges `space-2` en haut et en bas, `space-8` à gauche et à droite, comme le Statut, pour qu'un Statut et une Étiquette posés côte à côte aient la même hauteur.
2. **Libellé** : DM Sans (`font-text`), `font-size-body-dense`, `font-weight-semibold`, `line-height-body-dense`, à l'encre de la teinte, ou en `text` pour la neutre, sur une seule ligne, en casse normale (le libellé court d'un contrôle, arbitrage de Victor, #24).

Rien d'autre : ni icône, ni pastille, ni filet, ni croix. Les conventions communes aux Composants des Outils (rayons, hauteurs, focus, désactivé) sont dans la Fiche du [Bouton](bouton.md).

## Variantes

Un seul paramètre, la teinte.

| Teinte (`tint`) | Fond | Libellé |
|---|---|---|
| `neutral` (défaut) | `background` | `text` |
| `blue` | `tag-blue-tint` | `tag-blue` |
| `indigo` | `tag-indigo-tint` | `tag-indigo` |
| `teal` | `tag-teal-tint` | `tag-teal` |
| `sand` | `tag-sand-tint` | `tag-sand` |

<!-- exemple etiquette:teintes -->

### Attribuer les teintes

- **Une seule table par Support** : une valeur garde sa teinte sur tous les écrans. Aucun écran ne choisit la sienne.
- **La valeur la plus courante d'une liste est neutre** (« Joueur »), pour que les autres ressortent (« Éducateur », « Dirigeant »).
- **Plusieurs valeurs peuvent partager une teinte** : quatre teintes ne suffisent pas à toutes les catégories d'un club, et le libellé fait la différence. On regroupe ce qui se ressemble (« U13 » et « U13 F » en `blue`).
- **Une liste saisie librement par le Club, sans couleur, reste neutre** : personne n'en tient la table.
- La teinte n'a **aucune signification** : pas de légende, et aucun texte n'y renvoie.

<!-- exemple etiquette:teintes-partagees -->

<!-- exemple etiquette:avec-un-statut -->

Exemple, pour les catégories d'un club : « U6 » en `teal`, « U13 » en `blue`, « Seniors » en `indigo`, « Dirigeant » en `sand`.

### La couleur choisie par le Club

Le Club donne lui-même une couleur au secteur d'un partenaire et à une catégorie du wiki. **Dans l'app, l'Étiquette garde cette couleur en fond** (#99) : c'est un repère que ses membres connaissent.

- **L'encre se calcule**, par `inkOn` du paquet, jamais dans l'écran : le blanc s'il tient 4,5:1 ; sinon l'encre foncée, `text` ; sinon le noir pur. Le troisième cas existe : sur une teinte moyenne comme `#777777`, le blanc fait 4,48:1 et `text` 3,94:1, quand le noir tient 4,69:1. Le noir ou le blanc purs tiennent 4,5:1 sur toute couleur.
- **Sans couleur, ou si elle est illisible**, l'Étiquette est neutre. Aucune couleur de repli n'est écrite dans le code.
- **C'est une donnée, pas un rôle** : elle ne sert qu'à l'Étiquette de sa valeur, jamais à un bord, un titre ou un Bouton, et n'est pas une couleur du Thème (`raw-club-color`). `hardcoded-color` ne juge que les couleurs écrites dans le code : une couleur lue dans les données passe.
- Elle peut ressembler à une Couleur de sujet, puisque le Club la choisit. L'Étiquette n'a toujours pas d'icône : un Statut se reconnaît à la sienne.
- **Le tableau de bord ne l'emploie pas** : ses écrans montrent la même couleur en pastille à côté du nom, et ses Étiquettes gardent les teintes ci-dessus.

<!-- exemple etiquette:couleur-du-club -->

Il n'y a ni taille réduite, ni variante à filet. Posée sur `background` (fond de l'écran), la neutre se confond avec lui : son libellé suffit, et elle se pose d'ordinaire sur `surface` (Carte, Table).

## États

L'Étiquette n'a pas d'état interactif : ni survol, ni focus, ni appui, ni désactivé.

- **Dans une ligne survolée ou sélectionnée** : elle ne change pas.
- **Dans un contexte inactif** : elle garde son allure, sans opacité.
- **Chargement** : un Squelette tient sa place.

Les contrastes sont dans le tableau de la rubrique Accessibilité.

## Comportement

Aucun : l'Étiquette ne prend pas le focus et ne réagit ni au pointeur ni au toucher. Elle ne s'anime pas. Un libellé trop long passe à la ligne entier plutôt que d'être tronqué ; une suite d'Étiquettes passe à la ligne entre deux Étiquettes, jamais au milieu de l'une d'elles.

<!-- exemple etiquette:suite -->

## Rédaction

- **Règle** · Reflex · relecture : un ou deux mots, sans verbe (« Football », « Principal », « Interne »).
- **Règle** · Reflex · relecture : une même catégorie garde le même libellé et la même teinte dans tout le Support.
- **Règle** · Floor · lint `uppercase-in-source` : le libellé s'écrit en casse normale ; une Étiquette n'est jamais en capitales.
- **Règle** · Reflex · lint `context-vocabulary` : le libellé prend le vocabulaire de `webisport-context/GLOSSARY.md` (« Parent », « Dirigeant »).

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1 (information par la couleur seule), 3.2 (contraste du texte), 10.4 (texte agrandi à 200 %).

- **Nom** : le libellé, lu tel quel. L'Étiquette est un texte (`<span>` sur le web, un `Text` dans Flutter), sans rôle ARIA.
- **Liste** : une suite d'Étiquettes qui forme un ensemble (les catégories d'un article) peut être une liste (`<ul>` sans puce) pour que le lecteur d'écran en annonce le nombre ; deux Étiquettes isolées restent des `<span>`.
- **Clavier** : aucune touche ; l'Étiquette n'est pas interactive.
- **Agrandissement** : elle grandit avec le texte (`text-scaling-blocked`).

Contrastes par état. L'Étiquette n'a qu'un état, le repos.

<!-- jetons:debut etiquette-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | neutre, libellé | `background` | 4,5:1 | 15,57:1 | oui |
| `tag-blue` | bleue, libellé | `tag-blue-tint` | 4,5:1 | 7,19:1 | oui |
| `tag-indigo` | indigo, libellé | `tag-indigo-tint` | 4,5:1 | 7,28:1 | oui |
| `tag-teal` | bleu canard, libellé | `tag-teal-tint` | 4,5:1 | 6,63:1 | oui |
| `tag-sand` | sable, libellé | `tag-sand-tint` | 4,5:1 | 7,23:1 | oui |
<!-- jetons:fin -->

Sous la couleur du Club, le contraste vient de `inkOn`, vérifié sur les cas de `encre/vecteurs.json` du paquet. Le fond n'a pas de seuil contre ce qui le porte : le libellé porte seul le sens, et aucune information ne dépend de la teinte ni de la limite de l'Étiquette (WCAG 1.4.1, 1.4.11). Il n'y a pas d'état désactivé.

## À faire / À éviter

- **À faire** · Reflex · relecture : une Étiquette pour un classement (« Football »), un Statut pour un état (« Signé »).
- **À faire** · Reflex · relecture `tag-neutral-or-reserved` : « Joueur » neutre, « Éducateur » et « Dirigeant » teintés, selon la table du Support.
- **À éviter** · Reflex · relecture `tag-neutral-or-reserved` : une Étiquette à la Teinte du Thème, qui ressemble au Bouton « Actions » de la même ligne, ou une Étiquette à icône.
- **À éviter** · Floor · relecture `one-color-one-subject` : une catégorie à laquelle le Support donne `success` ou `warning`, aux couleurs d'un état ; seul le Club peut choisir un vert, pour une valeur à lui.
- **À faire** · Reflex · relecture : des libellés d'un ou deux mots, sans verbe.
- **À éviter** · Floor · lint `hardcoded-color` : une cinquième teinte, donnée par un hex ou une classe hors du pont, ou une couleur de repli en dur quand le Club n'en a pas choisi.
- **À éviter** · Floor · test `contrast-pairs` : du blanc sur toute couleur du Club, comme dans l'app d'aujourd'hui ; l'encre vient de `inkOn`.
- **À éviter** · Floor · lint `deprecated-element` : un `*Badge` ou une classe `.webisport-badge-*` pour classer.
- **À éviter** · Reflex · relecture : une Étiquette cliquable pour filtrer ; le filtre passe par les Puces de filtre.

## Jetons consommés

<!-- jetons:debut etiquette-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `background` | `#eef1f4` | le fond de la neutre |
| `text` | `#15191e` | le libellé de la neutre |
| `tag-blue` | `#0b5177` | le libellé, teinte bleue |
| `tag-blue-tint` | `#d9effb` | le fond, teinte bleue |
| `tag-indigo` | `#4c3796` | le libellé, teinte indigo |
| `tag-indigo-tint` | `#e8e2fb` | le fond, teinte indigo |
| `tag-teal` | `#0b5a5e` | le libellé, teinte bleu canard |
| `tag-teal-tint` | `#d3f0f1` | le fond, teinte bleu canard |
| `tag-sand` | `#654029` | le libellé, teinte sable |
| `tag-sand-tint` | `#eee4dc` | le fond, teinte sable |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-size-body-dense` | 14 px | le libellé |
| `font-weight-semibold` | 600 | le libellé |
| `line-height-body-dense` | 20 px | le libellé |
| `space-2` | 2 px | marge haute et basse |
| `space-4` | 4 px | écart entre deux Étiquettes |
| `space-8` | 8 px | marge gauche et droite |
| `radius-control` | 4 px | l'arrondi |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSTag`, avec `label` et `tint`, ou `color` pour la couleur du Club, sous l'encre `inkOn(color)` de `webisport_design` | un `Container` décoré et un `Text` ; ni `Chip` ni `Badge` de Material, qui appellent le clic ou que le garde-fou `deprecated-element` refuse | le code partagé des Applications (`webisport/lib`) ; `webisport_design` ne livre aucun widget (ADR 0011) |
| PHP (tableau de bord) | `.ws-tag`, modificateurs `--blue`, `--indigo`, `--teal`, `--sand` | un `<span>`, par une méthode de rendu commune | le plugin |
| React (Webigestion) | `<Tag>Joueur</Tag>`, `<Tag tint="blue">U13</Tag>` | un `<span>` natif ; aucune primitive de Base UI (ADR 0013) | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) |

Le typage du web n'offre que ces quatre teintes et le neutre ; celui de l'app y ajoute la couleur du Club, sans laisser choisir l'encre. Ni ton de Statut, ni icône.

## Migration

L'Étiquette remplace `PartnerSectorBadge`, `WikiCategoryBadge`, `WikiInternalBadge` et les puces de rôle de l'app ; `renderScopeBadge`, `getTypeBadgeClass` et la part neutre de `render_badge` du tableau de bord (inventaire, rang 2). Dans le plugin, une méthode de rendu commune remplace la part neutre de `render_badge`, `renderScopeBadge` et `getTypeBadgeClass`.

Elle reprend les anciens tons `primary` (couleur du Club) et `info` du tableau de bord quand ils classent : « Saison 2025-2026 », « Personnalisé », « Gratuit », « Interne », une catégorie de membre. La correspondance complète est dans la rubrique « Migration » du [Statut](statut.md#migration).
