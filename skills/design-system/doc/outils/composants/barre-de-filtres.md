---
nom: Barre de filtres
statut: Spécifiée
identifiant: [FilterBar]
plateformes: [php, react]
theme: []
resume: La rangée de contrôles posée dans sa propre Carte, compacte, au-dessus d'une Table, qui la restreint par une recherche, des Listes de choix, des Choix multiples et des Puces de filtre.
---

# Barre de filtres

## Usage

La Barre de filtres restreint les lignes d'une [Table](table.md) : chercher un Club par son nom, ne garder que ceux d'un Référent ou d'un sport. Elle se pose entre la [Bande de chiffres](bande-de-chiffres.md) et la Table, dans le Modèle [Liste et sa fiche](../modeles/liste-et-sa-fiche.md).

- Elle n'embarque que quatre Composants de filtre : le [Champ](champ.md) de type recherche, des [Listes de choix](liste-de-choix.md), des [Choix multiples](choix-multiple.md) et un groupe de [Puces de filtre](puces-de-filtre.md). Une plage de dates prend deux Champs date (« Du », « Au »).
- Une [Carte de chiffres](carte-de-chiffres.md) qui filtre (une Étape du suivi des Clubs) reste dans la Bande de chiffres, au-dessus : la Barre ne la recopie pas.
- Une recherche seule au-dessus d'une liste courte, sans autre filtre, est un Champ de type recherche, pas une Barre de filtres.
- Ce qui n'est pas un filtre sort de la Barre : l'export et la création sont des [Boutons](bouton.md) de l'[En-tête de page](en-tete-de-page.md) ; le nombre de lignes par page va à la [Pagination](pagination.md), qui le garde parce qu'il change ce qu'elle compte.
- Les vues enregistrées et le choix des colonnes restent dans le tableau de bord, hors du design system, jusqu'à ce qu'un second Support en ait besoin : Webigestion n'en a pas l'usage en v1 (arbitrage de Victor, #24).

## Anatomie

1. **Conteneur** : sa propre [Carte](carte.md), fond `surface`, rayon `radius-card`, relief `shadow-soft`, sans filet, au-dessus de celle de la Table et séparée d'elle par `space-24`. Elle est **compacte** : retrait de `space-16` à toutes les largeurs, sans titre ni pied. Les filtres se voient ainsi d'un coup d'œil, à part de la liste (ADR 0016, #63).
2. **Recherche** : un Champ de type recherche, en premier, le plus large (au moins le double d'une Liste de choix).
3. **Filtres** : des Listes de choix pour un filtre à une valeur, des Choix multiples compacts pour un filtre à plusieurs valeurs, chacun avec son libellé visible au-dessus (« Référent », « Catégorie ») et sa valeur par défaut « Tous » ou « Toutes ».
4. **Puces** : au plus un groupe de Puces de filtre bascule, avec son libellé visible, pour le filtre de peu de valeurs qu'on bascule le plus souvent. Les autres filtres à plusieurs valeurs prennent un Choix multiple, même s'ils ont peu de valeurs : deux groupes de Puces côte à côte ne se distinguent plus l'un de l'autre, et chaque Puce est un arrêt de tabulation. La rangée des Filtres actifs, faite de Puces retirables, n'est pas un groupe de Puces bascule et ne compte pas.
5. **Effacer les filtres** : un Bouton discret, présent seulement quand un filtre diffère de sa valeur par défaut. Il vient toujours en dernier, à l'œil comme au clavier : sous les contrôles, et sous les Filtres actifs quand ils sont là.
6. **Filtres actifs** : sous les contrôles, à `space-8`, une rangée de Puces de filtre retirables, précédée du libellé « Filtres actifs » en `text-muted`, qui dit chaque valeur choisie dans un Choix multiple, dont le résumé ne les montre pas toutes : les Choix multiples dans leur ordre dans la Barre, puis leurs valeurs dans l'ordre des options. Elle ne sert qu'aux Choix multiples : la recherche, une Liste de choix et les Puces montrent déjà leur valeur (arbitrage de Victor, #24). Sans valeur choisie, la rangée disparaît.
7. **Choix de la vue** (facultatif) : quand la liste a plusieurs présentations (Table, Calendrier), un [Choix de la vue](choix-de-la-vue.md) compact, poussé à droite de la Carte. Il ne filtre rien, et « Effacer les filtres » ne le remet pas à sa valeur par défaut.

<!-- exemple barre-de-filtres:deux-vues -->

Les contrôles sont alignés sur leur bas, séparés de `space-12` à l'horizontale et de `space-8` à la verticale quand ils passent à la ligne. Leur hauteur est la hauteur compacte du Bouton, `control-height-compact` (32 px, voir [Bouton](bouton.md)).

## Variantes

- **Complète** : recherche, Listes de choix, Choix multiples et leurs Filtres actifs, Puces, Effacer les filtres.
- **Recherche et une liste** : la forme la plus courante dans le tableau de bord ; même anatomie, moins de contrôles.
- **Étroite** : quand la largeur de la Barre passe sous 480 px, mesurée par une requête de conteneur, le seuil de ce qui seulement s'empile (arbitrage de Victor, #24 ; la largeur où la recherche et deux Listes de choix ne tiennent plus sur une ligne), chaque contrôle prend toute la largeur, la recherche en tête<!-- provenance:debut -->, comme dans le prototype sur téléphone<!-- provenance:fin -->. Les Puces restent en ligne et passent à la ligne entre elles.
- **Étroite et repliée** : sous le même seuil, une Barre de plus de trois filtres, recherche non comprise, peut les replier au lieu de les empiler : quatre contrôles et leurs libellés repousseraient la Table hors du premier écran (arbitrage de Victor, #73). La recherche reste visible, en tête ; tous les autres filtres, Puces comprises, passent dans une [Section repliable](section-repliable.md) **simple**, sans cadre (`card-kit`), titrée « Filtres », fermée au chargement, dont le résumé dit combien sont actifs (« 2 filtres actifs », « Aucun filtre »). Dépliée, elle les empile comme la variante étroite. Les Filtres actifs, « Effacer les filtres » et le Choix de la vue restent hors de la Section, toujours visibles. À trois filtres ou moins, la Barre les empile.

Un filtre à plusieurs valeurs prend des Puces de filtre quand il a peu de valeurs (au plus six, la règle des Puces) et que la Barre n'a pas déjà son groupe de Puces ; sinon, un [Choix multiple](choix-multiple.md) compact.<!-- provenance:debut --> Le tableau de bord, qui en a eu besoin le premier pour les Inscriptions, a retenu le Choix multiple plutôt qu'une Liste de choix à recherche multiple sur le `Combobox` de Base UI (décision du propriétaire du produit, plugin-webisport#160, #53).<!-- provenance:fin --> Il s'ouvre sans script et reprend les Cases à cocher.

<!-- exemple barre-de-filtres:complete -->

<!-- exemple barre-de-filtres:recherche-et-liste -->

<!-- exemple barre-de-filtres:etroite -->

<!-- exemple barre-de-filtres:repliee -->

## États

La Barre n'a pas d'état propre : chacun de ses contrôles a les siens, décrits dans sa Fiche (repos, survol, focus, désactivé).

| Situation | Rendu |
|---|---|
| Aucun filtre actif | chaque contrôle à sa valeur par défaut ; pas de Bouton « Effacer les filtres » |
| Un filtre actif ou plus | la valeur visible dans son contrôle ; « Effacer les filtres » apparaît en dernier |
| Une valeur choisie dans un Choix multiple | sa Puce retirable dans les Filtres actifs, sous les contrôles |
| Résultat en cours de chargement | la Barre reste utilisable ; la Table passe en chargement |
| Aucun résultat | la Barre reste telle quelle ; l'[État vide](etat-vide.md) de la Table propose « Effacer les filtres » |

## Comportement

- **Application immédiate** : un filtre s'applique dès qu'il change, sans bouton « Filtrer ». La recherche s'applique après une courte pause de frappe, 300 ms (arbitrage de Victor, #24), et tout de suite à Entrée.
- **Repliée** : changer un filtre ne referme pas la Section, et son résumé suit le nombre de filtres actifs. Un filtre à plusieurs valeurs compte pour un ; la recherche, visible, ne compte pas.
- **Dans l'URL** : chaque filtre est un paramètre de l'URL, pour qu'un lien partagé ou un retour arrière retrouve la même liste. Changer un filtre ramène la Table à sa première page.
- **Sans JavaScript** : dans le tableau de bord, la Barre est un `<form method="get">` ; sans script, un Bouton « Appliquer les filtres » apparaît et l'envoie. Le retrait d'une Puce active est alors un lien vers l'adresse de la liste sans cette valeur, comme les Puces de filtre sans script ; le script en fait un bouton.
- **Annonce** : après chaque changement, la zone `role="status"` de la Table dit le nombre de résultats (« 12 Clubs ») ; le focus reste dans le contrôle qu'on vient de changer.
- **Filtres actifs** : retirer une Puce décoche sa valeur dans son Choix multiple et filtre tout de suite ; le focus va à la Puce suivante de la rangée, sinon au résumé du Choix multiple d'où venait la valeur. Cocher ou décocher une case réécrit la rangée.
- **Effacer les filtres** : remet chaque contrôle à sa valeur par défaut, vide la recherche et les Choix multiples (la rangée des Filtres actifs disparaît), puis donne le focus au Champ de recherche, puisque le Bouton disparaît.
- **Mouvement** : aucun ; « Effacer les filtres » et les Filtres actifs apparaissent sans transition.

## Rédaction

- **Règle** · Reflex · relecture : chaque contrôle a un libellé visible qui nomme ce qu'il filtre (« Référent », « Sport »), jamais un texte d'exemple pour seul libellé.
- **Règle** · Reflex · relecture : la recherche dit ce qu'elle cherche (« Rechercher un Club »), sans points de suspension.
- **Règle** · Reflex · relecture : la valeur par défaut d'une Liste de choix est « Tous » ou « Toutes », accordée au nom du filtre.
- **Règle** · Reflex · relecture `button-label` : le Bouton dit « Effacer les filtres », jamais « Réinitialiser » seul.
- **Règle** · Reflex · relecture : l'annonce du résultat dit le nombre et l'objet (« 12 Clubs »), et « Aucun Club » plutôt que « 0 Clubs ».

## Accessibilité

**Critères RGAA** (4.1.2) : 11.1, 11.2 (étiquettes des champs), 11.5, 11.6 (regroupement et légende), 7.1, 7.3 (scripts et clavier), 7.5 (messages de statut), 10.7 (focus visible), 12.6 (zones de regroupement), 3.2 (contraste).

- **Repère** : la Barre est un élément `<search>` qui contient son `<form>`, nommé par l'objet filtré (`aria-label="Filtrer les Clubs"`) ; c'est un repère de recherche, que le lecteur d'écran atteint d'un raccourci.
- **Étiquettes** : chaque contrôle est lié à son libellé visible (`<label for>`, ou `aria-labelledby` pour le résumé d'un Choix multiple) ; un groupe de Puces, et la rangée des Filtres actifs, sont nommés par leur libellé (`role="group"` et `aria-labelledby`). Le bouton de retrait d'une Puce active se nomme par sa valeur (« Retirer le filtre U13 »).
- **Ordre** : l'ordre de tabulation suit l'ordre visuel, recherche d'abord, puis les contrôles, les Filtres actifs et « Effacer les filtres » en dernier ; en variante étroite, il ne change pas ; repliée, l'en-tête de la Section vient après la recherche, et ses filtres ne sont atteints que dépliés.
- **Changement de contexte** : changer un filtre ne déplace pas le focus et n'ouvre rien ; seul le contenu de la Table change, et la zone `role="status"` le dit.
- **Cibles** : chaque contrôle fait au moins `target-pointer` (24 × 24 px) ; ils font `control-height-compact` (32 px) de haut.

| Touche | Effet |
|---|---|
| Tab, Maj+Tab | passe d'un contrôle à l'autre |
| Entrée | dans la recherche, l'applique tout de suite |
| Échap | dans la recherche, la vide |
| Entrée, Espace | sur le retrait d'une Puce active, retire sa valeur |
| Entrée, Espace | sur « Effacer les filtres », remet les filtres par défaut |

<!-- jetons:debut barre-de-filtres-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | libellé d'un contrôle | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | libellé du groupe des Filtres actifs | `surface` | 4,5:1 | 6,19:1 | oui |
| `focus` | focus d'un contrôle | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les contrôles embarqués tiennent leurs paires dans leur Fiche (Champ, Liste de choix, Choix multiple, Puces de filtre, Bouton). Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : un libellé visible au-dessus de chaque Liste de choix, et « Tous » comme première option.
- **À éviter** · Reflex · relecture : un texte d'exemple (« Tous les types ») pour seul libellé d'une Liste de choix.
- **À faire** · Reflex · relecture : garder chaque filtre dans l'URL, pour qu'un retour arrière retrouve la liste.
- **À éviter** · Reflex · relecture : un bouton « Filtrer » à presser après chaque changement, quand le script est là.
- **À faire** · Reflex · relecture : un Choix multiple compact pour chaque filtre à plusieurs valeurs au-delà du seul groupe de Puces de la Barre.
- **À éviter** · Reflex · relecture : deux groupes de Puces de filtre bascule dans une même Barre, ou un filtre à plusieurs valeurs ramené à une seule pour leur faire place.
- **À faire** · Floor · test `axe-core` : une Barre de filtres dont chaque contrôle a un nom, et que la page passe sans violation.
- **À faire** · Reflex · relecture : la Barre dans sa propre Carte, au-dessus de celle de la Table.
- **À éviter** · Reflex · relecture `card-kit` : la Carte de la Barre posée dans celle de la Table.
- **À éviter** · Reflex · relecture `card-kit` : une Section repliable encadrée dans la Barre, ou la recherche repliée avec les filtres.
- **À éviter** · Reflex · relecture : un titre « Filtrer la liste » en tête de la Carte, qui la grandit sans rien apprendre.

## Jetons consommés

<!-- jetons:debut barre-de-filtres-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond de la Carte |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief de la Carte |
| `radius-card` | 8 px | le rayon de la Carte |
| `text` | `#15191e` | les libellés des contrôles |
| `text-muted` | `#56616e` | le libellé « Filtres actifs » |
| `font-text` | `"DM Sans", sans-serif` | le libellé « Filtres actifs » |
| `font-size-caption` | 12 px | le libellé « Filtres actifs » |
| `line-height-caption` | 16 px | le libellé « Filtres actifs » |
| `space-8` | 8 px | l'écart vertical entre deux rangées de contrôles, l'écart des Filtres actifs aux contrôles |
| `space-12` | 12 px | l'écart horizontal entre deux contrôles |
| `space-16` | 16 px | le retrait de la Carte |
| `space-24` | 24 px | l'écart avec la Carte de la Table |
| `control-height-compact` | 32 px | la hauteur de chaque contrôle |
| `target-pointer` | 24 px | la cible minimale de chaque contrôle |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
<!-- jetons:fin -->

Les contrôles embarqués consomment leurs propres jetons, typographie de leur libellé comprise.

## Plateformes

| Plateforme | Nom | Où vit le code | Sur quoi il repose |
|---|---|---|---|
| React | `FilterBar` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | `<search>` et `<form>` natifs ; le Champ sur `<input type="search">`, la Liste de choix sur `<select>`, le Choix multiple sur `<details>` et des cases, les Puces sur `<button aria-pressed>` (ADR 0013) |
| PHP | `.ws-filter-bar` | le plugin | le même balisage, en `<form method="get">` ; le script n'ajoute que l'application immédiate, l'annonce et la réécriture des Filtres actifs |

La Barre de filtres n'existe pas dans Flutter : l'app filtre par des [Puces de filtre](puces-de-filtre.md) seules.

## Migration

La Barre de filtres remplace `Webisport_Filter_Bar` (son constructeur fluide peut rester, réduit aux quatre Composants ; ses `$_GET` deviennent les paramètres de l'URL), `table-toolbar.js` et `filter-multiselect.js` du tableau de bord.

- Les Filtres actifs reprennent les puces de `table-toolbar.js`, pour les seuls Choix multiples ; ses vues enregistrées et son choix des colonnes restent dans le tableau de bord.
- Le Choix de la vue remplace `.webisport-view-toggle`.
- Disparaît à la migration : la bascule entre table et cartes de `view_toggle()`, puisque la Table passe elle-même en liste.
