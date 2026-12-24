---
nom: Choix de la vue
statut: Spécifiée
identifiant: [ViewSwitch]
plateformes: [php, react]
theme: [dérivé]
resume: Fait passer les mêmes données d'une présentation à une autre (Table, Graphe, Calendrier) par des segments accolés, chacun avec son icône et son libellé ; le segment choisi prend la Teinte du Thème.
---

# Choix de la vue

## Usage

Le Choix de la vue fait passer les mêmes données d'une présentation à une autre : l'onglet Tâches d'un Chantier de Webigestion, de la [Table](table.md) au [Graphe des blocages](graphe-des-blocages.md) (#36) ; la liste des entraînements du tableau de bord, de la Table au [Calendrier mensuel](calendrier-mensuel.md).

- **Des contenus différents** (les Tâches, les Pages, le Journal) sont des [Onglets](onglets.md). Le Choix de la vue ne se pose jamais sous des Onglets pour en imiter un second rang : il ne change que la présentation, et les données restent les mêmes.
- **Réduire une liste** est l'affaire des [Puces de filtre](puces-de-filtre.md) ou de la [Barre de filtres](barre-de-filtres.md) : une vue ne retire aucun élément.
- **Une réponse de formulaire** est un [Choix unique](choix-unique.md) : le Choix de la vue n'est pas envoyé, il prend effet tout de suite.
- De deux à quatre vues. La vue par défaut est la plus complète, celle qui reste quand une autre n'est pas proposée (la Table).

## Anatomie

1. **Groupe** : un `<fieldset>` dont la `<legend>` nomme ce qui change (« Vue des Tâches ») ; la légende est masquée à l'écran et lue par le lecteur d'écran.
2. **Cadre** : les segments accolés dans une rangée, sur `surface`, au filet de 1 px `field-border`, au rayon `radius-control`, de la hauteur du [Bouton](bouton.md) posé à côté : `control-height` (40 px), ou `control-height-compact` (32 px) dans une Barre de filtres.
3. **Segment** : un `<input type="radio">` natif, masqué à l'écran mais gardé dans l'arbre d'accessibilité, et son `<label>`, qui couvre tout le segment ; retrait de `space-12` de chaque côté. Un filet de 1 px `field-border` sépare deux segments.
4. **Icône** : Material Symbols Rounded de 20 px avant le libellé, au contour, pleine sur le segment choisi ; écart de `space-8`. Décorative.
5. **Libellé** : toujours visible, en DM Sans `font-size-body-dense` et `line-height-body-dense`, `font-weight-semibold`, en casse normale, en `text`. La graisse ne change pas au choix, pour que la rangée ne bouge pas.

Le Choix de la vue se pose au-dessus de la vue qu'il commande, à droite, sur la ligne des actions de la vue (à côté de « Ajouter une Tâche »), ou en fin de Barre de filtres.

<!-- exemple choix-de-la-vue:vues -->

## Variantes

Une seule. La taille suit celle des Boutons voisins : standard, ou compacte dans une Barre de filtres.

<!-- exemple choix-de-la-vue:tailles -->

Il n'existe pas de variante icône seule (arbitrage de Victor, #36) : une icône ne dit pas seule la différence entre une Table et un Graphe.

## États

| État | Rendu |
|---|---|
| Repos | fond `surface`, libellé et icône au contour en `text` |
| Survol d'un segment non choisi | le filet du cadre passe à `text`, comme le [Champ](champ.md) |
| Choisi | fond `theme-tint`, libellé et icône en `colored-text`, icône pleine ; `checked` sur le radio |
| Focus | l'anneau `focus` et le contre-anneau `focus-backing` autour du segment qui a le focus, instantané |
| Désactivé | aucun : une vue qu'on ne peut pas proposer n'a pas de segment ; quand il n'en reste qu'une, le Choix de la vue disparaît |

Le choix ne repose pas sur la seule couleur : l'icône pleine le double, et le radio coché le dit au lecteur d'écran (WCAG 1.4.1).

<!-- exemple choix-de-la-vue:etats -->

## Comportement

- **Effet** : choisir un segment change la vue tout de suite, sans Bouton ni envoi ; le focus reste sur le segment. Changer de présentation n'est pas un changement de contexte (WCAG 3.2.2) : la page, son titre et ses actions restent.
- **Clavier** : celui des radios natifs. Tab entre sur le segment choisi ; les flèches passent au segment voisin et le choisissent ; Tab sort du groupe.
- **Adresse** : la vue choisie se reflète dans l'adresse (`?vue=graphe`), pour qu'un lien ouvre l'écran sur cette vue. La vue par défaut n'y paraît pas.
- **Poste** : le dernier choix se retient sur le poste, par écran (stockage local du navigateur). À l'ouverture, l'adresse l'emporte, puis le choix retenu, puis la vue par défaut.
- **Largeur** : une vue qui n'est pas proposée à une largeur (le Graphe des blocages sous 768 px) perd son segment ; s'il n'en reste qu'un, le Choix de la vue disparaît et la vue par défaut s'affiche. Le choix retenu n'est pas effacé : il revient quand la place revient.
- **Chargement** : une vue qui charge ses données montre un [Squelette](squelette.md) ; le choix du segment, lui, est immédiat.
- **Mouvement** : la teinte change en `duration-fast`, sans glisser d'un segment à l'autre.

## Rédaction

- **Règle** · Reflex · relecture : un libellé nomme la présentation par un nom court (« Table », « Graphe », « Calendrier »), jamais par une consigne (« Afficher en table »).
- **Règle** · Reflex · relecture : la légende masquée nomme les données qui changent de présentation (« Vue des Tâches »).
- **Règle** · Reflex · relecture : les libellés d'un même Choix sont de même nature et de même longueur, à quelques lettres près.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.3, 7.1, 7.3, 10.7, 11.2, 11.5, 11.6, 11.7 ; pour la cible, le critère 2.5.8 de WCAG 2.2.

- **Rôle et nom** : des `radio` natifs dans un `<fieldset>`, nommés par leur `<label>`, le groupe par sa `<legend>` ; le lecteur d'écran annonce « Graphe, bouton radio, 2 sur 2 ». Le radio est masqué à l'écran par découpe (`clip`), jamais par `display: none` ni `visibility: hidden`, qui l'ôteraient de l'arbre d'accessibilité.
- **Icônes** : décoratives (`aria-hidden="true"`) ; le libellé suffit.
- **Focus** : visible sur le segment, porté par le `<label>` quand le radio a le focus au clavier (`:focus-visible`).
- **Cible** : un segment fait au moins `target-pointer` (24 px) de haut et de large.
- **Vue changée** : elle n'est pas annoncée par une région live ; l'état coché du radio dit la vue en cours.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | entre sur le segment choisi, ou sort du groupe |
| Flèches | choisissent le segment précédent ou suivant, et changent la vue |
| Espace | choisit le segment qui a le focus |

<!-- jetons:debut choix-de-la-vue-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | repos, libellé | `surface` | 4,5:1 | 17,33:1 | oui |
| `colored-text` | choisi, libellé et icône | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `field-border` | cadre, sur une Carte | `surface` | 3:1 | 3,59:1 | oui |
| `field-border` | cadre, sur le fond de l'écran | `background` | 3:1 | 3,23:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
| `focus` | focus | `theme-tint` | 3:1 | 14,35:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `colored-text` sur `theme-tint` est une paire déclarée de la source, vérifiée sur chaque Thème de référence (`contrast-pairs`). Le passage au lecteur d'écran (NVDA, VoiceOver) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : une icône et un libellé visibles sur chaque segment.
- **À éviter** · Reflex · relecture : un Choix de la vue sous des Onglets pour en faire un second rang d'onglets, ou pour changer de contenu.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : un segment choisi marqué par la seule couleur de son libellé.
- **À faire** · Floor · relecture `colored-text-role` : le segment choisi en `colored-text` sur `theme-tint`, jamais en aplat d'accent.
- **À faire** · Finish · relecture `active-icon-filled` : l'icône pleine sur le seul segment choisi.
- **À éviter** · Floor · lint `deprecated-element` : garder `.webisport-view-toggle` après la migration du tableau de bord.
- **À éviter** · Reflex · relecture `grey-button` : un segment choisi à fond gris, qu'on prend pour un segment désactivé.
- **À éviter** · Reflex · relecture : un Choix de la vue qui filtre, ou dont une vue montre moins d'éléments qu'une autre.

## Jetons consommés

<!-- jetons:debut choix-de-la-vue-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond des segments |
| `theme-tint` | `#e1e7ff` | le fond du segment choisi |
| `field-border` | `#7a8796` | le cadre et le filet entre deux segments |
| `text` | `#15191e` | les libellés et icônes au repos ; le cadre au survol |
| `colored-text` | `#004aad` | le libellé et l'icône du segment choisi |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `font-text` | `"DM Sans", sans-serif` | les libellés |
| `font-size-body-dense` | 14 px | les libellés |
| `line-height-body-dense` | 20 px | les libellés |
| `font-weight-semibold` | 600 | les libellés |
| `radius-control` | 4 px | le coin du cadre |
| `control-height` | 40 px | la hauteur, en taille standard |
| `control-height-compact` | 32 px | la hauteur, dans une Barre de filtres |
| `space-8` | 8 px | l'écart entre l'icône et le libellé |
| `space-12` | 12 px | le retrait d'un segment |
| `target-pointer` | 24 px | la cible minimale |
| `duration-fast` | 100 ms | la teinte au choix |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| PHP | `.ws-view-switch` | le plugin : le rendu dans `include/dashboard/components/` ; la feuille du tableau de bord pour les styles | `<fieldset>`, `<legend>` et `<input type="radio">` natifs |
| React | `<ViewSwitch legend="Vue des Tâches" value={vue} onChange={…} options={[{ value: 'table', label: 'Table', icon: 'table' }, …]} />` | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) | `<fieldset>` et `<input type="radio">` natifs (ADR 0013) ; aucune primitive de Base UI ; l'adresse par le routeur, le choix retenu dans `localStorage` |

## Migration

Le Choix de la vue remplace `.webisport-view-toggle` et `render_view_toggle` de la Barre de filtres du tableau de bord (`Webisport_Filter_Bar`). `.webisport-view-toggle`, qui ne montrait que des icônes et un `title`, prend un libellé à sa migration.
