---
nom: En-tête de page
statut: Spécifiée
identifiant: [PageHeader]
plateformes: [php, react]
theme: [chrome, accent, dérivé]
resume: En haut du contenu d'une page web des Outils, le seul titre de niveau 1, ce qui le précise et les actions de la page ; au chrome, avec le coin et les bandes, pour un formulaire long.
---

# En-tête de page

## Usage

L'En-tête de page ouvre le contenu de chaque page du tableau de bord et de Webigestion, dans le Modèle [Enveloppe](../modeles/enveloppe.md) : il dit où l'on est et ce qu'on peut y faire.

- Un par page, en haut du contenu ; il porte le seul `h1`.
- **La fiche en page d'une chose sans Écusson ni Portrait** (un Chantier) garde l'En-tête de page : son nom, son lien de retour, son état et ses actions y sont (#73).
- **La fiche en page d'une personne ou d'un Club n'en a pas** : son nom, son Portrait ou son Écusson et ses actions sont dans sa Carte de gauche, qui porte alors le `h1` (Modèle [Liste et sa fiche](../modeles/liste-et-sa-fiche.md)).
- Ses actions sont des [Boutons](bouton.md) et des déclencheurs de [Menu](menu.md) : au plus une action principale, les autres secondaires, ou dans un Menu (« Exporter la liste »).
- Les chiffres clés d'une page ne s'y posent pas : une [Bande de chiffres](bande-de-chiffres.md) les porte, sous lui (règle `key-figures-band`).
- Les sections de la page se nomment par le [Titre de section](titre-de-section.md).
- Il n'existe que sur le web. Dans l'app, le titre de l'écran vit dans le chrome de l'Enveloppe.

## Anatomie

1. **Lien de retour** (facultatif) : un [Lien](lien.md) isolé précédé de l'icône `arrow_back`, décorative, à la taille et à la couleur du texte du Lien (le seul Lien qui porte une flèche, arbitrage de Victor, #31), qui nomme la page d'où l'on vient dans l'arborescence (« Tous les Clubs »), quand la page est sous une autre (arbitrage de Victor, #24 ; ni Webigestion ni le tableau de bord n'ont plus de deux niveaux, et un fil d'Ariane entrera avec la première page à trois niveaux). Écart de `space-12` sous lui.
2. **Titre** : le `h1`, en Fjalla One (`font-display`), `font-size-title-1` et `line-height-title-1`, capitales par le style, en `text`. Il passe à la ligne, jamais coupé par des points de suspension.
3. **Ligne sous le titre** (facultative), à `space-4` sous lui, l'un ou l'autre :
   - **description** : une phrase en DM Sans `font-size-body-dense`, `text-muted` ;
   - **état** : un [Statut](statut.md), des [Étiquettes](etiquette.md) et un court texte en `text-muted` (« Brouillon », « Étape 3 sur 8 »), écart de `space-8`.
4. **Actions** : à droite du titre, alignées sur sa première ligne, écart de `space-8` ; elles passent à la ligne entre elles.
5. **Bandes** (variante au chrome seulement) : le petit groupe de la Fondation [Signatures](../../socle/fondations/signatures.md), 3 bandes, épaisseur 8, cadre 96 × 70, à droite, calé sur le retrait du contenu. Le titre et la ligne passent à la ligne avant de les toucher.

La variante Page se pose sur `background`, sans Carte ni filet ; `space-24` la sépare du contenu.

<!-- exemple en-tete-de-page:page -->

<!-- exemple en-tete-de-page:etat -->

## Variantes

| Variante | Pour | Parties |
|---|---|---|
| Page (défaut) | une liste, un accueil, un assistant, un formulaire d'une seule section (« Ma journée », « Clubs »), la fiche d'une chose sans Écusson ni Portrait (un Chantier) | sur `background` : lien de retour facultatif, titre, ligne sous le titre, actions |
| Au chrome | un formulaire de plusieurs sections (« Ajouter un licencié »), dans le Modèle [Formulaire en sections](../modeles/formulaire-en-sections.md) (`long-form-on-page`) | sur l'aplat `chrome` : lien de retour, titre en Affiche, ligne sous le titre, bandes ; aucune action |

### Au chrome

- **Un aplat de `chrome`** sur toute la largeur du contenu, au contact de la Barre latérale ou de la barre haute, dont il prolonge le chrome sans filet. Retraits de `space-24` en haut et, sur les côtés, celui du contenu de l'[Enveloppe](../modeles/enveloppe.md), pour que le titre s'aligne sur les Cartes : `space-32`, puis `space-16` à la largeur où le contenu y passe.
- **Tout y est en `on-chrome`** : le titre, la ligne sous le titre, et le lien de retour dans la variante « sur le chrome » du [Lien](lien.md). Un Statut garde son propre lavis, qui se lit sur le chrome.
- **Le titre est en Affiche**, `font-size-display` et `line-height-display` (44/48 px) ; en `font-size-title-1` (30/36 px) sous 640 px de large.
- **Le coin** : le contenu clair se pose dessous et arrondit son seul coin haut droit, en `radius-corner` (Signature 3).
- **Le chevauchement** : l'aplat descend de `space-48` sous la ligne du titre, et la première rangée de Cartes monte d'autant sur lui. C'est ce qui relie le formulaire à son en-tête.
- **Aucune action** : celles d'un formulaire suivent sa dernière section. C'est le seul groupe de bandes de l'écran (`bands-misused`).

<!-- exemple en-tete-de-page:chrome -->

**En colonne étroite**, les actions passent sous le titre, alignées à gauche, par une **requête de conteneur** sur l'En-tête et non par une requête d'écran : sa largeur dépend de la Barre latérale, dépliée, repliée ou en tiroir. La bascule se fait sous 640 px de large, le seuil de ce qui change de disposition (arbitrage de Victor, #24) : c'est là que deux Boutons ne tiennent plus à côté d'un titre de 24 caractères. Le titre garde toute sa largeur.

<!-- exemple en-tete-de-page:etroite -->

## États

L'En-tête n'a pas d'état propre. Son lien de retour et ses actions gardent les leurs (Fiches [Lien](lien.md), [Bouton](bouton.md), [Menu](menu.md)) ; le focus est l'anneau double `focus` et `focus-backing`. Les contrastes de ses textes au repos sont mesurés ci-dessous.

## Comportement

- L'appelant fixe le titre, la ligne d'état et les actions d'après la route.
- Le titre du document (`<title>`) reprend le `h1` puis le nom du Support, séparés par un tiret demi-cadratin (« Clubs – Webigestion »), jamais par un point médian.
- L'En-tête défile avec la page ; il ne reste pas collé en haut. Une action qui sert plus bas se pose dans le contenu, là où elle sert (arbitrage de Victor, #24).
- À 200 % de zoom, les actions passent sous le titre par la même requête de conteneur.

## Rédaction

- **Règle** · Reflex · relecture : le titre est le nom de la page, celui de son entrée dans la Barre latérale (« Ma journée », « Clubs »), ou la tâche d'un formulaire, un verbe et son objet (« Ajouter un licencié »).
- **Règle** · Floor · lint `uppercase-in-source` : le titre s'écrit en casse normale dans la source ; les capitales viennent du style.
- **Règle** · Reflex · relecture `colored-title-word` : aucun mot du titre mis en valeur.
- **Règle** · Reflex · relecture `template-arrow` : le lien de retour se nomme par la page qu'il ouvre (« Tous les Clubs »), sans flèche tapée dans le libellé ; l'icône `arrow_back` le précède.
- **Règle** · Reflex · relecture `button-label` : chaque action dit un verbe et son objet (« Ajouter un Club », « Exporter la liste »).
- **Règle** · Reflex · relecture : la description dit l'état de la page en une phrase, sans répéter le titre.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.2, 6.1, 8.5, 8.6, 9.1, 10.7, 12.8.

- Le seul `h1` de la page ; les Titres de section suivent en `h2`.
- L'ordre du code est l'ordre de lecture : lien de retour, titre, ligne sous le titre, actions, même quand les actions s'affichent à droite du titre.
- Les bandes sont décoratives (`aria-hidden="true"`, règle `decorative-not-hidden`), et ne bougent jamais.
- L'icône du lien de retour est décorative ; le lien se nomme par son texte.
- Un Statut de la ligne d'état garde son icône et son libellé (Fiche [Statut](statut.md)).

| Touche | Effet |
|---|---|
| Tab | passe par le lien de retour, puis par les actions, dans l'ordre du code |

Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

<!-- jetons:debut en-tete-de-page-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | repos, titre | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | repos, description et ligne d'état | `background` | 4,5:1 | 5,56:1 | oui |
| `colored-text` | repos, lien de retour | `background` | 4,5:1 | 7,17:1 | oui |
| `focus` | focus, lien de retour et actions | `background` | 3:1 | 15,57:1 | oui |
| `on-chrome` | au chrome, titre, ligne et lien de retour | `chrome` | 4,5:1 | 8,13:1 | oui |
| `focus-backing` | au chrome, focus | `chrome` | 3:1 | 8,13:1 | oui |
<!-- jetons:fin -->

## À faire / À éviter

- **À faire** · Finish · relecture `heading-levels` : un `h1` par page, dans l'En-tête, puis des `h2` aux Titres de section.
- **À éviter** · Finish · relecture `two-filled-buttons` : deux Boutons principaux côte à côte dans l'En-tête.
- **À faire** · Reflex · relecture `long-form-on-page` : la variante au chrome pour un formulaire de plusieurs sections.
- **À éviter** · Reflex · relecture `bands-misused` : la variante au chrome, son coin ou ses bandes sur une page ordinaire (une liste, un accueil).
- **À éviter** · Reflex · relecture : un En-tête de page au-dessus de la fiche d'une personne ou d'un Club ; son identité est dans sa Carte de gauche.
- **À éviter** · Reflex · relecture `colored-title-word` : le nom d'un Club en couleur, ou un mot du titre en gras.
- **À faire** · Reflex · relecture : ranger dans un Menu les actions secondaires au-delà de trois.
- **À éviter** · Reflex · relecture `key-figures-band` : des chiffres clés posés dans l'En-tête ; une Bande de chiffres les porte, sous lui.

## Jetons consommés

<!-- jetons:debut en-tete-de-page-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `background` | `#eef1f4` | le fond sous l'En-tête, variante Page |
| `chrome` | `#004aad` | l'aplat, variante au chrome |
| `on-chrome` | `#ffffff` | tout le texte sur le chrome ; une teinte des bandes |
| `accent` | `#da1212` | les bandes |
| `text` | `#15191e` | le titre |
| `text-muted` | `#56616e` | la description, le texte de la ligne d'état |
| `colored-text` | `#004aad` | le lien de retour |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
| `font-display` | `"Fjalla One", sans-serif` | le titre |
| `font-size-title-1` | 30 px | le titre |
| `line-height-title-1` | 36 px | le titre |
| `font-size-display` | 44 px | le titre au chrome |
| `line-height-display` | 48 px | le titre au chrome |
| `font-text` | `"DM Sans", sans-serif` | la description, la ligne d'état |
| `font-size-body-dense` | 14 px | la description, la ligne d'état |
| `line-height-body-dense` | 20 px | la description, la ligne d'état |
| `space-4` | 4 px | sous le titre |
| `space-8` | 8 px | entre les actions, entre les parties de la ligne d'état |
| `space-12` | 12 px | sous le lien de retour |
| `space-16` | 16 px | le retrait au chrome, en largeur étroite |
| `space-24` | 24 px | entre l'En-tête et le contenu ; le haut de l'aplat |
| `space-32` | 32 px | le retrait au chrome |
| `space-48` | 48 px | le chevauchement des Cartes sur le chrome |
| `radius-corner` | 24 px | le coin du contenu sous l'aplat |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| React | `PageHeader` | un `<header>` en tête de `<main>`, son `<h1>` et le Lien de retour ; la requête de conteneur en CSS (`container-type: inline-size`) ; aucune primitive de Base UI (ADR 0013) | Webigestion |
| PHP | `.ws-page-header`, avec `--chrome` | le même HTML, rendu par le plugin | `plugin-webisport`, `include/dashboard/` |
| Flutter | — | pas d'En-tête de page : le titre de l'écran vit dans le chrome de l'Enveloppe | — |

## Migration

L'En-tête de page remplace `render_header`, les en-têtes de page faits main et le « Section Header » de Vuexy. `convocation-detail-header` et `museum-dossier-header`, des identités de fiche, passent dans la Carte de gauche de leur fiche.
