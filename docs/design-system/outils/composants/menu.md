---
nom: Menu
statut: Spécifiée
identifiant: [Menu]
plateformes: [php, react]
theme: []
resume: Une courte liste d'actions, ou d'un choix, ouverte par un Bouton, parcourue au clavier, sur Menu de Base UI en React.
---

# Menu

## Usage

Le Menu range des actions secondaires derrière un déclencheur : les actions d'une ligne de [Table](table.md), celles d'une fiche (« Lancer un Agent », « Gérer la Demo »), ou un choix qui s'applique tout de suite (« Changer l'Étape »). En React, il repose sur `Menu` de Base UI : le natif ne couvre pas un menu au clavier (ADR 0013).

- L'action principale d'une vue reste un [Bouton](bouton.md) visible, jamais cachée dans un Menu.
- Choisir une valeur dans un formulaire, qu'on enregistre ensuite, revient à la [Liste de choix](liste-de-choix.md).
- Aller vers une page revient à un [Lien](lien.md) ou à la [Barre latérale](barre-laterale.md). Une ligne du Menu peut ouvrir une page quand c'est une action de la chose (« Ouvrir la fiche du membre »).
- Au-delà d'une dizaine de lignes, le Menu se découpe en groupes, ou devient un écran.
- Il n'existe que sur le web. L'app garde ses propres menus et ses feuilles du bas (la Feuille du bas, P2).

## Anatomie

1. **Déclencheur** : un [Bouton](bouton.md) qui porte `aria-haspopup="menu"` et `aria-expanded` :
   - secondaire, avec son libellé et l'icône `expand_more` après lui (« Gérer la Demo ») ;
   - discret compact, le même « Actions », quand la Table montre à côté le geste attendu d'une ligne (Fiche [Table](table.md), #73) ;
   - secondaire compact, libellé « Actions » et icône `expand_more`, dans une ligne de [Table](table.md), nommé par son texte puis la ligne (« Actions pour FC Exemple ») (Repères de clic, arbitrage de Victor, [#45](https://github.com/WebisportOrg/webisport-design/issues/45)).
2. **Conteneur** : flottant à `space-4` sous le déclencheur, en `surface`, relief `shadow-soft` et filet de 1 px en `line`, rayon `radius-card`, marge intérieure `space-4`. Le relief dit qu'il flotte ; le filet le détache d'une Carte blanche, où le relief seul se perdrait (#63). Largeur : au moins celle du déclencheur, au plus 320 px (arbitrage de Victor, #24).
3. **Ligne d'action** : au moins la hauteur du Bouton, `control-height` (40 px), retrait `space-12`, rayon `radius-control` ; une icône Material Symbols Rounded de 20 px au contour, en `text`, ou sa place gardée vide dans un groupe qui en a ; l'écart `space-12` ; le libellé en DM Sans (`font-text`), `font-weight-semibold`, `font-size-body-dense` et `line-height-body-dense`, en casse normale, `text` (le libellé d'un contrôle, arbitrage de Victor, #24).
4. **Détail** (facultatif) : sous le libellé, une ligne en `font-size-detail` et `line-height-detail` (13/18 px), `text-muted`, qui dit la conséquence ou la condition (« Jusqu'au 10 févr. 2027 »).
5. **Ligne destructrice** : son icône et son libellé en `error` (« Effacer la Demo »), toujours séparée des autres par un séparateur, en dernier.
6. **Titre de groupe** (facultatif) : Fjalla One `font-size-label`, capitales par le style, `text-muted`, retrait `space-12` ; il nomme ce qu'on choisit (« Étape »).
7. **Ligne à choix** : la ligne choisie d'un groupe à choix unique porte l'icône `check` à la place de son icône ; une ligne à cocher, de même, quand elle est cochée.
8. **Séparateur** : un filet `line` de 1 px, `space-4` au-dessus et dessous.

<!-- exemple menu:ouvert -->

## Variantes

| Ligne | Rôle | Pour | Effet |
|---|---|---|---|
| Action (défaut) | `menuitem` | une action | ferme le Menu |
| Action destructrice | `menuitem` | une action qui efface ou retire | ferme le Menu ; une [Confirmation](confirmation.md) suit si l'action ne se défait pas |
| Lien | `menuitem` sur un `<a>` | une action qui ouvre une page de la chose | ferme le Menu et suit le lien |
| Choix unique | `menuitemradio`, dans un groupe | un choix appliqué tout de suite (« Changer l'Étape ») | ferme le Menu |
| À cocher | `menuitemcheckbox` | une option qu'on bascule (« Montrer les archivés ») | laisse le Menu ouvert |
| Séparateur | `separator` | sépare deux groupes | — |

<!-- exemple menu:declencheurs -->

<!-- exemple menu:choix -->

<!-- exemple menu:a-cocher -->

Le Menu s'aligne au bord de début du déclencheur, ou au bord de fin quand le déclencheur est à droite (une ligne de Table, l'En-tête de page). Pas de sous-menu en v1.

## États

| État | Rendu | Contraste mesuré |
|---|---|---|
| Fermé | seul le déclencheur, `aria-expanded="false"` | celui du Bouton |
| Ouvert | le Menu sous le déclencheur, ou au-dessus s'il manque de place ; fondu d'opacité en `duration-fast` et `easing-enter` | relief et filet décoratifs, sans seuil |
| Ligne au repos | libellé et icône `text` sur `surface` | 4,5:1 |
| Ligne en surbrillance (survol ou flèches) | fond `background` | `text` sur `background`, 4,5:1 |
| Ligne au focus | fond `background` et l'anneau double `focus` et `focus-backing`, que la marge intérieure du conteneur laisse voir | `focus` sur `surface`, 3:1 |
| Ligne destructrice | icône et libellé `error`, au repos comme en surbrillance | `error` sur `surface` et `background`, 4,5:1 |
| Ligne choisie ou cochée | l'icône `check` | celle de la ligne |
| Ligne désactivée | libellé et icône `text-muted`, sans opacité ; toujours atteinte aux flèches pour être lue ; son détail dit pourquoi (« Disponible après la signature ») | exemptée (WCAG 1.4.3) ; l'état se dit aussi par le détail et `aria-disabled` |

<!-- exemple menu:etats -->

## Comportement

- **Ouvrir** : un clic, Entrée, Espace ou Bas sur le déclencheur ouvrent le Menu sur sa première ligne ; Haut l'ouvre sur la dernière. Jamais à l'ouverture au survol.
- **Parcourir** : Haut et Bas passent d'une ligne à l'autre, en boucle ; Début et Fin vont aux extrêmes ; une lettre va à la ligne qui commence par elle.
- **Choisir** : Entrée ou un clic choisit la ligne ; une action et un choix unique ferment le Menu, une ligne à cocher le laisse ouvert.
- **Fermer** : Échap ferme sans rien choisir et rend le focus au déclencheur ; Tab ferme et suit l'ordre de la page ; un clic hors du Menu le ferme.
- **Place** : le Menu se retourne au-dessus du déclencheur, ou se décale, quand il manque de place ; trop long pour l'écran, il défile seul.
- **Toucher** : sous un pointeur grossier (`pointer: coarse`), chaque ligne fait au moins 48 px (`target-touch`) (arbitrage de Victor, #24 ; le web n'exige que 24 px, mais Webigestion et le tableau de bord s'ouvrent aussi sur téléphone).
- **Mouvement** : seulement l'opacité, en `duration-fast` ; sous le mouvement réduit, le Menu apparaît et disparaît d'un coup.

## Rédaction

- **Règle** · Reflex · relecture : une ligne d'action dit un verbe à l'infinitif et son objet (« Effacer la Demo », « Prolonger de 30 jours »), jamais « OK » ni « Valider ».
- **Règle** · Reflex · relecture : le détail d'une ligne dit sa conséquence ou sa condition en une ligne, sans répéter le libellé.
- **Règle** · Reflex · relecture : le déclencheur d'un choix dit le verbe (« Changer l'Étape ») ; le titre du groupe nomme ce qu'on choisit (« Étape »).
- **Règle** · Reflex · relecture : une ligne à cocher dit ce qui est vrai quand elle est cochée (« Montrer les archivés »).
- **Règle** · Floor · lint `icon-button-without-name` : un déclencheur d'icône seule a pour nom un verbe et son objet (« Gérer la convocation du 12 mai »), jamais « Actions » seul.
- **Règle** · Reflex · relecture `click-cue` : le déclencheur d'une ligne de Table montre « Actions » et son `expand_more` ; son nom commence par ce texte et nomme la ligne (« Actions pour FC Exemple »).

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 3.3, 7.1, 7.3, 10.7, 12.8.

- Rôles `menu`, `menuitem`, `menuitemradio`, `menuitemcheckbox`, `group` et `separator` ; le Menu est nommé par son déclencheur (`aria-labelledby`), qui porte `aria-haspopup="menu"`, `aria-expanded` et `aria-controls`.
- Un titre de groupe nomme son groupe (`aria-labelledby`).
- Les icônes sont décoratives ; une ligne choisie porte `aria-checked`, une ligne désactivée `aria-disabled`.
- Une ligne destructrice se reconnaît sans la couleur : son verbe (« Effacer ») et son icône.

| Touche | Effet |
|---|---|
| Entrée, Espace, Bas | ouvrent sur la première ligne |
| Haut | ouvre sur la dernière ligne |
| Haut, Bas | parcourent les lignes |
| Début, Fin | première, dernière ligne |
| Une lettre | la ligne qui commence par elle |
| Entrée, Espace | choisissent la ligne |
| Échap | ferme et rend le focus au déclencheur |
| Tab | ferme et suit l'ordre de la page |

Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

<!-- jetons:debut menu-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | ligne au repos | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | ligne en surbrillance | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | détail, titre de groupe, au repos | `surface` | 4,5:1 | 6,19:1 | oui |
| `text-muted` | détail, en surbrillance | `background` | 4,5:1 | 5,56:1 | oui |
| `error` | ligne destructrice, au repos | `surface` | 4,5:1 | 8,11:1 | oui |
| `error` | ligne destructrice, en surbrillance | `background` | 4,5:1 | 7,29:1 | oui |
| `focus` | ligne au focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Le relief et le filet `line` sont décoratifs : le Menu se lit sans eux, et le contraste forcé (`forced-colors`) garde le filet.

## À faire / À éviter

- **À faire** · Reflex · relecture : garder l'action principale hors du Menu, en Bouton visible.
- **À faire** · Reflex · relecture : faire suivre une ligne destructrice d'une Confirmation quand l'action ne se défait pas.
- **À faire** · Floor · relecture `meaning-by-color-alone` : une ligne destructrice dite par son verbe et son icône, en plus de la couleur `error`.
- **À faire** · Reflex · relecture `click-cue` : le Bouton compact « Actions » sur une ligne de Table, secondaire, ou discret à côté du geste attendu, nommé « Actions pour la convocation du 12 mai ».
- **À faire** · Reflex · relecture `soft-relief-misused` : le relief doux par son jeton, avec le filet `line`.
- **À éviter** · Reflex · relecture `hard-shadow-misused` : une ombre dure sous le Menu.
- **À éviter** · Floor · lint `accent-as-error` : une ligne destructrice à l'accent du Club.
- **À éviter** · Floor · lint `foreign-icon-family` : l'icône Tabler `dots-vertical` du déclencheur d'aujourd'hui.
- **À éviter** · Floor · lint `deprecated-element` : garder `.webisport-table-actions-menu` après la migration du tableau de bord.

## Jetons consommés

<!-- jetons:debut menu-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond du Menu |
| `background` | `#eef1f4` | la ligne en surbrillance |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief du Menu |
| `line` | `#dde2e7` | le filet du Menu, le séparateur |
| `text` | `#15191e` | les libellés et les icônes |
| `text-muted` | `#56616e` | le détail, le titre de groupe, la ligne désactivée |
| `error` | `#96184f` | l'icône et le libellé d'une ligne destructrice |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
| `font-text` | `"DM Sans", sans-serif` | les libellés, le détail |
| `font-weight-semibold` | 600 | les libellés |
| `font-size-body-dense` | 14 px | les libellés |
| `line-height-body-dense` | 20 px | les libellés |
| `font-size-detail` | 13 px | le détail |
| `line-height-detail` | 18 px | le détail |
| `font-display` | `"Fjalla One", sans-serif` | le titre de groupe |
| `font-size-label` | 13 px | le titre de groupe |
| `line-height-label` | 16 px | le titre de groupe |
| `radius-card` | 8 px | le Menu |
| `radius-control` | 4 px | la ligne en surbrillance |
| `space-4` | 4 px | l'écart sous le déclencheur, la marge intérieure, autour du séparateur |
| `space-12` | 12 px | le retrait d'une ligne, l'écart entre icône et libellé |
| `control-height` | 40 px | la hauteur minimale d'une ligne |
| `target-touch` | 48 px | la hauteur d'une ligne sous un pointeur grossier |
| `duration-fast` | 100 ms | le fondu d'ouverture et de fermeture |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | l'ouverture |
| `easing-exit` | `cubic-bezier(0.4, 0, 1, 1)` | la fermeture |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| React | `Menu` | `Menu` de Base UI (ADR 0013) : `Menu.Root`, `Menu.Trigger` rendu par le Bouton, `Menu.Portal`, `Menu.Positioner`, `Menu.Popup`, `Menu.Item`, `Menu.LinkItem`, `Menu.Group` et `Menu.GroupLabel`, `Menu.RadioGroup` et `Menu.RadioItem`, `Menu.CheckboxItem`, `Menu.Separator` ; le style par les rôles `--ws-*`, jamais celui de la bibliothèque | Webigestion, qui épingle Base UI |
| PHP | `.ws-menu` | un `<button>` déclencheur et une liste en `popover="auto"` (couche du dessus, fermeture par Échap et par un clic dehors, natives), et le JS du tableau de bord pour les rôles, les flèches et la recherche par lettre | `plugin-webisport` |
| Flutter | — | pas de Menu dans les Outils de l'app : elle garde ses menus et ses feuilles du bas | — |

## Migration

Le Menu remplace `render_table_actions_menu` et `WSDashboard.renderTableActionsMenu` du tableau de bord.

- Le Bouton secondaire compact « Actions » remplace le Bouton d'icône seule `more_vert` d'une ligne de Table, qui passait inaperçu.
- Le déclencheur d'aujourd'hui (`title="Actions"`, icône Tabler `dots-vertical`) n'a pas de nom qui dise l'action : il est remplacé.
