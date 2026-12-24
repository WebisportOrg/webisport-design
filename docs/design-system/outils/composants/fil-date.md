---
nom: Fil daté
statut: Spécifiée
identifiant: [Timeline]
plateformes: [php, react]
theme: []
resume: Une suite d'éléments datés de genres différents, du plus récent au plus ancien, regroupés par jour, chacun avec son auteur.
---

# Fil daté

## Usage

Le Fil daté raconte ce qui s'est passé autour d'une fiche, du plus récent au plus ancien : les Échanges d'un Club et les changements de sa fiche dans Webigestion (le fil d'une fiche, #26), les décisions du journal du Musée, les notes sur un Membre, l'historique des variantes d'un produit de la boutique. Ses éléments sont de **genres différents** (un Échange, une fiche de préparation, un changement d'Étape, une note), chacun avec son auteur et son heure.

- Une liste d'éléments du même genre à trier, filtrer ou comparer est une [Table](table.md).
- Le fil social et la messagerie des apps restent hors inventaire : ils ont leur propre forme.
- Une action à faire ensuite (la Prochaine action) n'est pas un élément du Fil : elle est au-dessus, dans une [Carte](carte.md) mise en avant. Le Fil ne dit que ce qui est fait.
- Le Fil se pose dans une Carte, sous un [Titre de section](titre-de-section.md) (« Échanges », « Journal »), ou à même la page d'un onglet ; l'action d'ajout (« Noter un Échange ») est dans l'en-tête de cette Carte, pas dans le Fil.
- Le filtre par genre, s'il en faut un, est une rangée de [Puces de filtre](puces-de-filtre.md) au-dessus du Fil.

## Anatomie

1. **Fil** : une suite de groupes par jour, sans cadre propre.
2. **Jour** : un titre de groupe en Fjalla One, `font-size-label` et `line-height-label`, capitales par le style, interlettrage nul, `text-muted` : « Aujourd'hui », « Hier », puis « Jeudi 11 décembre », avec l'année hors de l'année en cours (arbitrage de Victor, #24 ; Fjalla One en capitales, comme un en-tête de table : un Titre de section à trait oblique serait trop appuyé pour un titre qui revient à chaque jour). Écart `space-24` au-dessus d'un jour, sauf le premier ; `space-8` au-dessous.
3. **Élément** : une rangée faite de deux colonnes :
   - la **gouttière**, de 24 px : l'icône du genre (Material Symbols Rounded, contour, 20 px, `text-muted`), et sous elle un trait vertical de 2 px `line` qui la relie à l'icône suivante du même jour ;
   - le **contenu**, à `space-12` de la gouttière.

   La gouttière à trait vertical<!-- provenance:debut --> vient de la capture M5 et du journal du Musée : elle<!-- provenance:fin --> montre le genre d'un coup d'œil quand les genres se mêlent, ce que des filets entre les éléments ne font pas.
4. **En-tête de l'élément** : le genre en `font-weight-semibold` et `text` (« Appel », « E-mail », « Préparation », « Note »), suivi de son objet en `font-weight-regular` (« avec Nadia Ferrand ») ; DM Sans `font-size-body-dense`.
5. **Auteur et heure** : le [Portrait](portrait.md) de l'auteur en 24 px (la plus petite taille du Portrait<!-- provenance:debut -->, celle de la capture A2<!-- provenance:fin -->), son nom, puis l'heure (« 14 h 30 »), en `text-muted`, `font-size-body-dense`. Un élément produit pour un Équipier par un Agent porte le Portrait de cet Équipier et dit « Agent de Farid ». Un élément sans auteur humain (un changement fait par le système) n'a pas de Portrait : son nom est celui du Support (« Webigestion »).
6. **Corps** (facultatif) : le résumé de l'élément, DM Sans `font-size-body-dense`, `text`, en entier. Il peut porter un [Statut](statut.md) (« À relire »), une [Étiquette](etiquette.md), un [Lien](lien.md) vers ce que l'élément concerne.
7. **Actions** (facultatif) : un [Menu](menu.md) d'actions de l'élément (« Modifier la note », « Supprimer la note »), aligné à droite de l'en-tête.
8. **Suite** : en bas du Fil, un [Bouton](bouton.md) discret « Afficher les éléments plus anciens » quand il en reste à charger.

Entre deux éléments d'un même jour, un écart `space-16`, sans filet : le trait de la gouttière les relie.

<!-- exemple fil-date:complet -->

## Variantes

- **Élément complet** (défaut) : en-tête, auteur et heure, corps. Un Échange, une note, une décision du Musée.
- **Événement** : une seule ligne en `text-muted`, l'icône du genre, ce qui a changé, l'auteur et l'heure (« Étape : Contacté, puis Rendez-vous, Farid, 14 h 02 »), sans Portrait ni corps. Un changement de fiche, une demande de Demo, la création de la fiche.
- **Document** : un élément dont le corps est long (une fiche de préparation d'un rendez-vous) se pose replié, en [Section repliable](section-repliable.md) : le titre du document, et son résumé d'une ligne (« Agent de Farid, 14 déc., interne »).

Les genres et leurs icônes sont fixés par chaque Support, dans une table de son code, jamais par l'appelant d'un élément : `call` pour un appel, `mail` pour un e-mail, `event` pour un rendez-vous, `chat` pour un message, `description` pour un document, `history` pour un changement de fiche, `edit_note` pour une note. L'icône dit le genre deux fois avec le texte : elle n'est jamais seule.

<!-- exemple fil-date:variantes -->

## États

Le Fil n'a pas d'état interactif propre ; ses éléments n'en ont que par leurs Liens, leur Menu et leur Section repliable.

- **Chargement** : trois éléments en [Squelette](squelette.md), avec leur gouttière.
- **Vide** : un [État vide](etat-vide.md) qui dit ce qui manque et l'action qui le remplit (« Aucun Échange noté pour ce Club », « Noter un Échange »).
- **Erreur de chargement** : un [Avis](avis.md) d'erreur à la place du Fil, avec l'action « Réessayer de charger les Échanges ».
- **Suite en chargement** : le Bouton « Afficher les éléments plus anciens » passe à son état de chargement ; les éléments déjà montrés restent.
- **Nouvel élément** : l'élément que la personne vient d'ajouter paraît en tête, sans glissement ni fondu (`fade-in-on-entry`).

<!-- exemple fil-date:etats -->

## Comportement

- **Ordre** : du plus récent au plus ancien, par la date de l'élément (la date d'un Échange, pas celle de sa saisie). Deux éléments du même instant gardent l'ordre de leur saisie.
- **Regroupement** : par jour civil, dans le fuseau de la personne qui lit ; un jour sans élément n'a pas de titre.
- **Suite** : le Fil charge ses éléments par pages de 30, la taille de page du journal du Musée ; « Afficher les éléments plus anciens » ajoute la page suivante sous la dernière, et porte le focus sur le premier élément ajouté. Pas de défilement infini : la fin du Fil doit rester atteignable, au clavier comme au pied de la page.
- **Ajout** : l'élément ajouté par la personne paraît en tête de son jour ; une [Annonce](annonce.md) confirme l'enregistrement après la réponse du serveur.
- **Mouvement** : aucun. Le Fil ne s'anime ni à l'arrivée, ni à l'ajout, ni à la suite.

<!-- exemple fil-date:suite -->

## Rédaction

- **Règle** · Reflex · relecture : un genre se dit par un nom court du vocabulaire du Support (« Appel », « E-mail », « Échange », « Note »), jamais « Activité » ni « Interaction ».
- **Règle** · Reflex · relecture : un événement dit ce qui a changé, de quoi à quoi (« Étape : Contacté, puis Rendez-vous »), au passé ou au nom, sans « a été ».
- **Règle** · Reflex · relecture : la date d'un jour s'écrit en toutes lettres (« Jeudi 11 décembre »), « Aujourd'hui » et « Hier » pour les deux derniers jours ; l'heure s'écrit « 14 h 30 ».
- **Règle** · Reflex · relecture `who-speaks` : sur un Support d'un Club, un élément nomme son auteur ou le Club, jamais « nous ».
- **Règle** · Reflex · relecture `empty-state-message` : le Fil vide dit ce qui manque, puis l'action qui le remplit.
- **Règle** · Floor · lint `uppercase-in-source` : le titre d'un jour s'écrit en casse normale ; les capitales viennent du style.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.1, 3.2, 3.3, 7.1, 7.5, 9.1, 9.3, 12.8.

- **Structure** : le Fil est une `<section>` nommée par son titre ; chaque jour, un titre (`<h3>`, ou le niveau qui suit celui du Titre de section) puis une liste ordonnée `<ol>` de ses éléments, chaque élément dans un `<li>`. Le lecteur d'écran saute de jour en jour par les titres, et annonce le nombre d'éléments du jour.
- **Date** : la date et l'heure sont dans un `<time datetime="2026-12-11T14:30">`, lu tel qu'il est affiché.
- **Genre** : il est écrit dans l'en-tête ; l'icône de la gouttière est `aria-hidden="true"`, comme le trait vertical (`decorative-not-hidden`).
- **Auteur** : le Portrait est décoratif à côté du nom (`alt=""`), et le nom est toujours écrit : le Portrait n'est jamais le seul moyen de reconnaître l'auteur.
- **Suite** : le Bouton « Afficher les éléments plus anciens » rend le focus au premier élément ajouté ; la région du Fil annonce « 30 éléments de plus » par une région `aria-live="polite"` (RGAA 7.5).
- **Clavier** : seuls les Liens, les Menus, les Sections repliables et le Bouton de suite entrent dans l'ordre du Tab, dans l'ordre de lecture ; un élément n'est pas focalisable en lui-même.

| Touche | Effet |
|---|---|
| Tab | passe aux éléments interactifs du Fil, dans l'ordre de lecture |
| Entrée | active le Lien, ouvre le Menu ou la Section repliable, charge la suite |

<!-- jetons:debut fil-date-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | en-tête et corps | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | titre du jour, auteur et heure, événement | `surface` | 4,5:1 | 6,19:1 | oui |
| `text-muted` | icône du genre | `surface` | 3:1 | 6,19:1 | oui |
| `colored-text` | Lien dans un élément | `surface` | 4,5:1 | 7,98:1 | oui |
| `text` | en-tête et corps, à même la page | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | titre du jour, à même la page | `background` | 4,5:1 | 5,56:1 | oui |
<!-- jetons:fin -->

Le trait vertical `line` de la gouttière est décoratif et n'est pas tenu à 3:1. L'icône du genre double un texte ; elle tient tout de même 3:1.

## À faire / À éviter

- **À faire** · Reflex · relecture : regrouper les éléments par jour, sous un titre de jour, le plus récent en haut.
- **À faire** · Reflex · relecture : écrire le genre de chaque élément en toutes lettres, l'icône en double.
- **À faire** · Reflex · relecture : replier un document long du Fil dans une Section repliable, avec son résumé d'une ligne.
- **À éviter** · Reflex · relecture `icon-on-tinted-disc` : l'icône du genre sur une pastille de couleur d'état, comme `museum-timeline-icon`.
- **À éviter** · Floor · relecture `spaced-capitals` : le titre d'un jour en petites capitales espacées, comme `museum-timeline-day`.
- **À éviter** · Reflex · relecture `card-kit` : un cadre autour de chaque élément d'un Fil posé dans une Carte.
- **À éviter** · Reflex · relecture : un défilement infini qui rend le bas de la page inatteignable.

## Jetons consommés

<!-- jetons:debut fil-date-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `text` | `#15191e` | l'en-tête et le corps d'un élément |
| `text-muted` | `#56616e` | le titre du jour, l'auteur et l'heure, l'événement, l'icône du genre |
| `line` | `#dde2e7` | le trait vertical de la gouttière |
| `font-display` | `"Fjalla One", sans-serif` | le titre du jour |
| `font-size-label` | 13 px | le titre du jour |
| `line-height-label` | 16 px | l'interligne du titre du jour |
| `font-text` | `"DM Sans", sans-serif` | l'élément |
| `font-size-body-dense` | 14 px | l'élément |
| `line-height-body-dense` | 20 px | l'interligne de l'élément |
| `font-weight-semibold` | 600 | le genre |
| `font-weight-regular` | 400 | l'objet, l'auteur, le corps |
| `space-4` | 4 px | l'écart entre l'en-tête, l'auteur et le corps |
| `space-8` | 8 px | l'écart sous le titre du jour |
| `space-12` | 12 px | l'écart entre la gouttière et le contenu |
| `space-16` | 16 px | l'écart entre deux éléments |
| `space-24` | 24 px | l'écart au-dessus d'un jour |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| PHP | `.ws-timeline` | `<section>`, titres, `<ol>`, `<li>` et `<time>` natifs | le plugin, tableau de bord |
| React | `Timeline` | les mêmes éléments natifs, aucune primitive de Base UI (ADR 0013) ; les Menus de ses éléments sont le `Menu` de Base UI, par la Fiche [Menu](menu.md) | Webigestion (le paquet ne livre aucun Composant React) |

Pas de Flutter : le fil social et la messagerie des apps restent hors inventaire. Les conventions communes (rayons, focus, typographie, espacements) sont celles de la Fiche [Bouton](bouton.md).

## Migration

Le Fil daté remplace le journal du Musée (`museum-timeline`), la liste des notes d'un Membre (`member-tab-notes`, `member-notes-list`, dont `member-notes-item-actions` devient le Menu de l'élément) et l'historique des variantes de la boutique.
