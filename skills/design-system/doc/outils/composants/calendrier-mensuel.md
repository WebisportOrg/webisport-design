---
nom: Calendrier mensuel
statut: Spécifiée
identifiant: [Calendar]
plateformes: [php, react]
theme: [chrome, dérivé]
resume: La grille d'un mois, du lundi au dimanche, dont chaque jour porte des éléments cliquables à la couleur de leur sujet, et qui passe en agenda par semaine quand la place manque.
---

# Calendrier mensuel

## Usage

Le Calendrier mensuel montre des éléments datés dans le mois qui les contient : les Publications de l'équipe dans le Calendrier éditorial de Webigestion (#33), les entraînements, convocations et événements dans le tableau de bord.

- Le Calendrier peut être la **seconde lecture** d'une liste de l'écran (la [Table](table.md) des entraînements du tableau de bord), sous la même [Barre de filtres](barre-de-filtres.md) ; il peut aussi être la seule vue, comme le Calendrier éditorial de Webigestion. Il ne crée rien seul ; créer un élément est un [Bouton](bouton.md) de l'[En-tête de page](en-tete-de-page.md), pas un clic sur un jour.
- **Choisir une date** dans un formulaire est le [Champ](champ.md) de type date, jamais ce Composant.
- **Une seule journée** ou une heure précise à placer ne se montrent pas ici : le Calendrier ne connaît que les jours, pas les heures. Un élément porte son heure dans son titre court s'il le faut.
- Dans l'app, on choisit un mois puis un jour dans le [Sélecteur de jours](selecteur-de-jours.md).

## Anatomie

1. **En-tête** : le nom du mois et l'année en titre (« Décembre 2026 »), en Fjalla One `font-size-title-2`, entre deux [Boutons](bouton.md) d'icône seule, discrets : `chevron_left` (« Afficher le mois précédent ») avant le titre, `chevron_right` (« Afficher le mois suivant ») après. Le titre et les flèches sont groupés à gauche ; à droite, la place des actions du Support (une Liste de choix de vue, par exemple).
2. **En-tête des jours** : « lun. », « mar. », « mer. », « jeu. », « ven. », « sam. », « dim. », en `text-muted`, `font-size-label`, sur un filet `line-strong`. La semaine commence le lundi.
3. **Grille** : cinq ou six semaines de sept jours, sur `surface`, séparées par des filets `line` de 1 px. Les jours des mois voisins complètent la première et la dernière semaine : leur numéro est en `text-muted`, leur fond en `background`, et ils ne portent aucun élément.
4. **Jour** : une cellule de hauteur minimale de 112 px, retrait de `space-4`. En haut à gauche, son numéro en Fjalla One à chiffres tabulaires (`tnum`), `font-size-label`, en `text` : les numéros s'alignent d'une semaine à l'autre. Le jour n'est pas une cible : seuls ses éléments le sont.
5. **Jour courant** : son numéro dans un disque de 24 px en aplat de `chrome`, en `on-chrome` (le chrome du Thème, seul emploi du Thème en aplat dans le Composant). Sa cellule ne change pas de fond.
6. **Élément** : une pastille propre au Calendrier, ni [Bouton](bouton.md) ni [Lien](lien.md) (leurs hauteurs et leurs libellés ne tiennent pas dans un jour) : un `<button>` natif sur toute la largeur du jour, d'au moins `target-pointer` (24 px) de haut, le minimum d'une cible au pointeur, au rayon `radius-control`, retrait horizontal de `space-4`. Une ou deux icônes de 16 px (Material Symbols Rounded, au contour) puis le titre court en DM Sans, `font-size-detail` et `line-height-detail`, à l'encre de son état, sur une seule ligne, coupé d'une ellipse au besoin ; le titre entier reste dans son nom accessible. Ouvrir l'élément est l'action du Support (un Panneau, une Fenêtre, ou sa page par le routeur) : la pastille n'est jamais un lien dans le texte. Écart de `space-2` entre deux éléments d'un jour.
7. **Débord** : au-delà de trois éléments, les deux premiers restent, puis un [Bouton](bouton.md) discret compact « + 3 autres », en `colored-text`, qui ouvre la liste du jour dans une [Fenêtre](fenetre.md) titrée par la date (« Mardi 15 décembre »).
8. **Région d'annonce** : une région `role="status"`, masquée à l'œil, qui dit le mois affiché après un changement.

Le Calendrier se pose dans une [Carte](carte.md), sur toute sa largeur : relief `shadow-soft`, sans filet de contour. Les filets de la grille, eux, restent : ils séparent les jours.

<!-- exemple calendrier-mensuel:mois -->

### Agenda par semaine

Sous 768 px de conteneur, le même mois se lit en agenda (arbitrage de l'issue #33, prototype de Webigestion) :

1. **En-tête** : le même, flèches et titre du mois.
2. **Semaine** : un sous-titre par semaine du mois, en `text-muted`, `font-size-label`, `font-weight-semibold` (« Du 14 au 20 décembre »), sur un filet `line-strong`.
3. **Jour** : seuls les jours qui portent un élément sont listés ; à gauche, une colonne de 48 px avec l'abréviation du jour (« mar. ») en `text-muted`, `font-size-caption`, et son numéro en `font-size-title-3` ; le jour courant y garde son disque en `chrome`. À droite, ses éléments l'un sous l'autre, tous, sans débord.
4. **Élément** : le même qu'en grille, mais de hauteur `target-touch` (48 px), et son titre court peut tenir deux lignes.
5. **Semaine vide** : « Rien cette semaine. », en `text-muted`, `font-size-body-dense`, sous son sous-titre, seulement une fois le mois chargé : avant, ou après un échec, on ne sait pas si elle est vide<!-- provenance:debut --> (#91)<!-- provenance:fin -->.

<!-- exemple calendrier-mensuel:agenda -->

## Variantes

Une seule variante, qui prend la forme de grille ou d'agenda selon la largeur de son conteneur ; le Support ne la choisit pas.

L'**état d'un élément** est fixé par le Support, élément par élément. Il prend la couleur de son sujet, ou le neutre, la même que sur un Statut (ADR 0015) :

| Dessin | Pour | Fond, titre et icône d'état |
|---|---|---|
| À venir (`upcoming`) | un élément prévu ou programmé (une Publication planifiée, un entraînement à venir) | `upcoming-tint`, `upcoming`, `calendar_today` |
| Fait (`success`) | un élément fait (une Publication publiée, un entraînement tenu) | `success-tint`, `success`, `check` |
| À traiter (`warning`) | un élément qui attend une action (une Publication à relire) | `warning-tint`, `warning`, `warning` |
| En retard ou refusé (`error`) | un élément manqué ou annulé (une Publication échouée) | `error-tint`, `error`, `error` |
| En cours (`neutral`) | un élément en cours, sans rien à faire de la part de qui lit (une Publication en préparation) | `background`, `text`, `schedule` |
| Tireté (`draft`) | un élément qui n'est encore qu'une intention (une Idée de Webigestion) | `surface`, `text`, `edit`, et un filet de 1 px tireté en `field-border` |

Seul l'élément tireté a un filet au repos ; le neutre se détache de `surface` par son fond, comme un Statut neutre, et ne se confond pas avec une Idée (#73). Tous portent l'icône de leur état en tête. La couleur ne dit jamais le genre de l'élément (entraînement, match, stage), qui se dit par une seconde icône ou par le titre (`one-color-one-subject`).

Le dessin n'est jamais seul à dire l'état : le nom accessible de l'élément le dit aussi (« Idée : Annonce du stage de Pâques »).

<!-- exemple calendrier-mensuel:elements -->

## États

| État | Ce qui change |
|---|---|
| Repos | les éléments dans leur dessin ; les flèches discrètes, en `colored-text` |
| Survol d'un élément | un filet de 1 px à l'encre de l'état paraît (en `text` pour un élément neutre ou une Idée) ; le pointeur devient une main |
| Élément ouvert (`aria-current`) | tant que sa fiche est montrée à côté du Calendrier, son titre est souligné ; il garde le fond, l'encre et l'icône de son état, et rien d'autre ne change (#73) |
| Focus d'un jour | l'anneau `focus` autour de la cellule du jour (voir Comportement) |
| Focus d'un élément ou d'une flèche | l'anneau `focus` de l'élément ou du Bouton |
| Appui sur un élément | l'action du Support : ouvrir l'élément, dans un [Panneau](panneau.md) à côté du Calendrier, une [Fenêtre](fenetre.md) ou sa page |
| Chargement d'un mois | la grille du nouveau mois paraît tout de suite, vide ; ses éléments arrivent sans [Squelette](squelette.md) s'ils viennent en moins de 500 ms, avec un Squelette d'une ligne par jour sinon. En agenda, les sous-titres des semaines paraissent seuls, puis un Squelette d'une ligne par semaine |
| Erreur de chargement | un [Avis](avis.md) d'erreur au-dessus de la grille, avec « Réessayer » ; la grille reste, vide. En agenda, l'Avis est seul sous l'en-tête, sans les semaines ; les flèches changent toujours de mois<!-- provenance:debut --> (arbitrage de Victor, #91)<!-- provenance:fin --> |
| Mois sans élément, une fois chargé | la grille vide, et une ligne en `text-muted` sous l'en-tête : « Rien de prévu en décembre. » ; jamais d'[État vide](etat-vide.md) qui cache la grille |

<!-- exemple calendrier-mensuel:etats -->

<!-- exemple calendrier-mensuel:chargement -->

<!-- exemple calendrier-mensuel:erreur -->

<!-- exemple calendrier-mensuel:vide -->

## Comportement

- **Changer de mois** : les flèches passent au mois précédent ou suivant ; le titre change, la région `status` annonce « Janvier 2027 », et le focus reste sur la flèche employée. Le mois affiché se lit dans l'adresse de la page (`?mois=2027-01`), pour qu'un retour arrière ou un lien partagé rouvre le même mois.
- **Clavier dans la grille** : la grille est une grille ARIA (`role="grid"`) à un seul arrêt de tabulation, le jour qui a le focus (le jour courant au départ, ou le premier du mois affiché). Les flèches passent d'un jour à l'autre ; Début et Fin vont au lundi et au dimanche de la semaine ; Page précédente et Page suivante changent de mois en gardant le numéro du jour (ou le dernier jour du mois s'il manque). Une flèche qui sort du mois change de mois et pose le focus sur le jour atteint, dans le nouveau mois : le focus ne se pose jamais sur un jour d'un mois voisin.
- **Entrer dans un jour** : Entrée ou F2 sur un jour qui porte des éléments met le focus sur son premier élément ; Tab et Maj + Tab passent alors d'un élément à l'autre du jour, « + N autres » compris ; Échap rend le focus au jour. C'est le patron « grille à contenu interactif » de l'APG.
- **Pointeur et toucher** : un clic sur un élément l'ouvre ; un clic sur le jour lui-même ne fait rien, sinon y poser le focus.
- **Débord** : « + N autres » ouvre la Fenêtre de la journée, qui liste tous ses éléments au dessin de l'agenda ; sa fermeture rend le focus à ce Bouton.
- **Agenda** : sous 768 px de conteneur (requête de conteneur, comme la [Table](table.md)), sans grille ARIA : une liste ordinaire, parcourue par Tab, élément après élément. Jamais de défilement horizontal, à 390 px comme à 200 % du texte.
- **Mouvement** : le changement de mois est immédiat, sans glissement ni fondu.

## Rédaction

- **Règle** · Reflex · relecture : le titre dit le mois en toutes lettres et l'année (« Décembre 2026 »), avec une capitale initiale, jamais « 12/2026 ».
- **Règle** · Reflex · relecture : le titre court d'un élément dit l'objet, pas son état (« Annonce du stage », pas « Idée – Annonce du stage ») ; l'état est dans son dessin et son nom accessible.
- **Règle** · Reflex · relecture : le débord dit « + 3 autres », avec une espace insécable après le signe, jamais « Voir plus ».
- **Règle** · Reflex · relecture `empty-state-message` : un mois vide dit ce qui manque avec le mois (« Rien de prévu en décembre. »), sans action quand le Bouton de création est déjà dans l'en-tête de page.
- **Règle** · Reflex · relecture `error-message` : l'Avis d'un chargement échoué dit ce qui manque et quoi faire (« Les Publications de décembre n'ont pas pu être chargées. Réessayez. »).

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.1, 3.2, 3.3, 5.4, 7.1, 7.3, 7.5, 9.3, 10.7, 10.11, 12.8, 13.9.

- **Nom accessible** : la grille est nommée par le titre du mois (`aria-labelledby`). Chaque jour (`role="gridcell"`) porte la date entière (« Mardi 15 décembre 2026 »), suivie de « aujourd'hui » pour le jour courant et du nombre d'éléments (« 3 éléments »). Ce nom est celui d'un `role="group"` qui emplit la cellule et reçoit le focus : la cellule en tire le sien, sans contredire son texte visible (WCAG 2.5.3). Chaque élément porte son état, son titre entier et ses icônes en mots (« Publiée : Annonce du stage de Pâques, Instagram ») ; les icônes elles-mêmes sont masquées (`aria-hidden="true"`).
- **Structure** : `role="grid"`, une `role="row"` par semaine, l'en-tête des jours en `role="columnheader"` nommé en entier (« lundi ») ; les éléments d'un jour sont une liste (`<ul>`). En agenda, des `<section>` titrées par semaine et des listes, sans rôle de grille.
- **Élément ouvert** : l'élément dont la fiche est montrée dans un [Panneau](panneau.md) porte `aria-current="true"` ; son soulignement le dit à l'œil sans effacer la couleur de son état.
- **Annonce** : le changement de mois est annoncé par la région `role="status"` (RGAA 7.5), une seule fois.
- **Ordre du focus** : la flèche « Afficher le mois précédent », la flèche « Afficher le mois suivant », les actions du Support, puis la grille (un seul arrêt), et les éléments d'un jour quand on y entre.
- **Jours voisins** : les jours d'un autre mois portent `aria-disabled="true"` et ne reçoivent jamais le focus ; une flèche qui y mènerait change de mois (voir Comportement).

| Touche | Effet |
|---|---|
| Flèches | dans la grille, passent au jour voisin |
| Début, Fin | vont au lundi, au dimanche de la semaine |
| Page précédente, Page suivante | changent de mois |
| Entrée, F2 | sur un jour, entrent dans ses éléments |
| Tab, Maj + Tab | dans un jour, passent d'un élément à l'autre ; ailleurs, sortent de la grille |
| Échap | dans un jour, rend le focus au jour |
| Entrée, Espace | sur un élément, l'ouvrent ; sur une flèche, change de mois |

<!-- jetons:debut calendrier-mensuel-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | jour, élément tireté | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | élément neutre, titre, icône et filet du survol | `background` | 4,5:1 | 15,57:1 | oui |
| `upcoming` | élément à venir, titre, icône et filet du survol | `upcoming-tint` | 4,5:1 | 6,12:1 | oui |
| `success` | élément fait, titre, icône et filet du survol | `success-tint` | 4,5:1 | 6,14:1 | oui |
| `warning` | élément à traiter, titre, icône et filet du survol | `warning-tint` | 4,5:1 | 6,50:1 | oui |
| `error` | élément en retard ou refusé, titre, icône et filet du survol | `error-tint` | 4,5:1 | 6,23:1 | oui |
| `text-muted` | en-tête des jours, jours voisins | `surface` | 4,5:1 | 6,19:1 | oui |
| `text-muted` | jours voisins | `background` | 4,5:1 | 5,56:1 | oui |
| `on-chrome` | jour courant | `chrome` | 4,5:1 | 8,13:1 | oui |
| `colored-text` | repos, flèches et débord | `surface` | 4,5:1 | 7,98:1 | oui |
| `field-border` | élément tireté, filet | `surface` | 3:1 | 3,59:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `on-chrome` sur `chrome` et `colored-text` sur `surface` sont des paires déclarées de la source, vérifiées sur chaque Thème de référence (`contrast-pairs`). Les filets `line` et `line-strong` de la grille sont décoratifs : un jour se lit par son numéro, un élément par son titre. Le filet tireté porte une information (l'état Idée), et tient 3:1 ; il n'est pas seul à la porter. Le passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : passer le mois en agenda par semaine sous 768 px de conteneur, sans défilement horizontal.
- **À éviter** · Floor · relecture `text-scaling-blocked` : une grille de mois qui défile à l'horizontale sur téléphone ou à 200 % du texte.
- **À faire** · Floor · relecture `meaning-by-color-alone` : dire l'état d'un élément par son nom accessible et par un dessin (tireté, icône), pas par sa seule teinte.
- **À faire** · Floor · relecture `one-color-one-subject` : un élément programmé en cyan, le même que le Statut « Programmée » de la Table d'à côté.
- **À éviter** · Floor · relecture `one-color-one-subject` : une couleur par genre d'élément (les entraînements en vert, les matchs en violet).
- **À éviter** · Floor · relecture `colored-text-role` : marquer le jour courant ou une flèche à l'accent du Thème.
- **À faire** · Floor · lint `icon-button-without-name` : nommer les flèches par ce qu'elles font (« Afficher le mois précédent »), pas par leur icône.
- **À éviter** · Reflex · relecture : dire « Rien cette semaine. » ou « Rien de prévu en décembre. » pendant le chargement, ou quand il a échoué.
- **À éviter** · Reflex · relecture : faire d'un jour une cible qui crée un élément ; la création est un Bouton de l'en-tête.
- **À faire** · Floor · relecture `reduced-motion-ignored` : changer de mois sans glissement ni fondu.

## Jetons consommés

<!-- jetons:debut calendrier-mensuel-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond des jours du mois et d'un élément Idée |
| `background` | `#eef1f4` | le fond des jours des mois voisins et d'un élément neutre |
| `line` | `#dde2e7` | les filets entre les jours |
| `line-strong` | `#b9c2cc` | le filet sous l'en-tête des jours, sous un sous-titre de semaine |
| `field-border` | `#7a8796` | le filet tireté d'un élément Idée |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief de la Carte |
| `upcoming` | `#0a5872` | un élément à venir |
| `upcoming-tint` | `#bfe9f9` | son fond |
| `success` | `#0f5f3a` | un élément fait |
| `success-tint` | `#c1f0d5` | son fond |
| `warning` | `#7a4300` | un élément à traiter |
| `warning-tint` | `#ffe4c0` | son fond |
| `error` | `#96184f` | un élément en retard ou refusé |
| `error-tint` | `#ffd4e9` | son fond |
| `text` | `#15191e` | le numéro d'un jour, le titre et l'icône d'un élément neutre ou d'une Idée |
| `text-muted` | `#56616e` | l'en-tête des jours, les jours voisins, les sous-titres de l'agenda |
| `colored-text` | `#004aad` | les flèches, le débord |
| `chrome` | `#004aad` | le disque du jour courant |
| `on-chrome` | `#ffffff` | le numéro du jour courant |
| `font-display` | `"Fjalla One", sans-serif` | le titre du mois, le numéro d'un jour |
| `font-text` | `"DM Sans", sans-serif` | l'en-tête des jours, les éléments, les sous-titres de l'agenda |
| `font-size-title-2` | 22 px | le titre du mois |
| `line-height-title-2` | 28 px | le titre du mois |
| `font-size-title-3` | 19 px | le numéro d'un jour en agenda |
| `line-height-title-3` | 24 px | le numéro d'un jour en agenda |
| `font-size-label` | 13 px | l'en-tête des jours, le numéro d'un jour |
| `line-height-label` | 16 px | l'en-tête des jours |
| `font-size-detail` | 13 px | le titre d'un élément |
| `line-height-detail` | 18 px | le titre d'un élément |
| `font-size-caption` | 12 px | l'abréviation du jour en agenda |
| `line-height-caption` | 16 px | l'abréviation du jour en agenda |
| `font-size-body-dense` | 14 px | « Rien cette semaine. » |
| `line-height-body-dense` | 20 px | « Rien cette semaine. » |
| `font-weight-semibold` | 600 | les sous-titres de l'agenda |
| `radius-control` | 4 px | le coin d'un élément |
| `radius-full` | 9999 px | le disque du jour courant |
| `space-2` | 2 px | l'écart entre deux éléments d'un jour |
| `space-4` | 4 px | le retrait d'un jour et d'un élément |
| `space-8` | 8 px | l'écart entre le titre du mois et ses flèches |
| `space-16` | 16 px | l'écart entre deux jours en agenda |
| `target-pointer` | 24 px | la hauteur d'un élément en grille, le disque du jour courant |
| `target-touch` | 48 px | la hauteur d'un élément en agenda |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| PHP | `.ws-calendar`, avec `__day`, `__item`, `__item--upcoming`, `__item--success`, `__item--warning`, `__item--error`, `__item--neutral`, `__item--draft`, `__more` | le plugin : le rendu dans `include/dashboard/components/`, le comportement dans `assets/dist/js/dashboard/components/calendar.js`, la feuille du tableau de bord pour les styles et la requête de conteneur | `<div role="grid">` écrit à la main, le clavier décrit ci-dessus compris (ADR 0013) ; les éléments en `<button>` ou `<a>` natifs ; la Fenêtre du débord en `<dialog>` |
| React | `<Calendar month="2026-12" items={items} onMonthChange={…} renderItem={…} />` | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) | `<div role="grid">` écrit dans Webigestion, Base UI n'ayant pas de grille de mois à contenu ; les éléments en `<button>` ou liens du routeur ; la Fenêtre en `<dialog>` natif ; la requête de conteneur en CSS (`container-type: inline-size`) |

## Migration

Le Calendrier mensuel remplace `Webisport_Calendar_View` et `WSDashboard.Calendar` (`calendar.js`) du tableau de bord, et l'ébauche du Calendrier éditorial du prototype de Webigestion.
