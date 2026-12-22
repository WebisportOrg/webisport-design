---
nom: En-tête de page
statut: Spécifiée
identifiant: [PageHeader]
plateformes: [php, react]
theme: []
resume: En haut du contenu d'une page web des Outils, le seul titre de niveau 1, ce qui le précise et les actions de la page.
---

# En-tête de page

## Usage

L'En-tête de page ouvre le contenu de chaque page du tableau de bord et de Webigestion, dans le Modèle [Enveloppe](../modeles/enveloppe.md) : il dit où l'on est et ce qu'on peut y faire. Il remplace `render_header`, le « Section Header » de Vuexy, `convocation-detail-header` et `museum-dossier-header`.

- Un par page, en haut du contenu ; il porte le seul `h1`.
- Ses actions sont des [Boutons](bouton.md) et des déclencheurs de [Menu](menu.md) : au plus une action principale, les autres secondaires, ou dans un Menu (« Lancer un Agent », « Changer l'Étape »).
- Les chiffres clés d'une page ne s'y posent pas : une [Bande de chiffres](bande-de-chiffres.md) les porte, sous lui (règle `key-figures-band`).
- Les sections de la page se nomment par le [Titre de section](titre-de-section.md).
- Il n'existe que sur le web. Dans l'app, le titre de l'écran vit dans le chrome de l'Enveloppe.

## Anatomie

1. **Lien de retour** (facultatif) : un [Lien](lien.md) isolé précédé de l'icône `arrow_back`, décorative, à la taille et à la couleur du texte du Lien (le seul Lien qui porte une flèche, arbitrage de Victor, #31), qui nomme la page d'où l'on vient dans l'arborescence (« Tous les Clubs »), quand la page est sous une autre (arbitrage de Victor, #24 ; ni Webigestion ni le tableau de bord n'ont plus de deux niveaux, et un fil d'Ariane entrera avec la première page à trois niveaux). Écart de `space-12` sous lui.
2. **Identité** (variante Fiche) : à gauche du titre, l'Écusson du Club, ou ses initiales sur un écran à l'identité Webisport (Fondation [Écusson](../../socle/fondations/ecusson.md)), ou le [Portrait](portrait.md) d'une personne, à 48 px (relevé dans le prototype : la hauteur du titre et de la ligne qui le suit). Écart de `space-12` avec le titre.
3. **Titre** : le `h1`, en Fjalla One (`font-display`), `font-size-title-1` et `line-height-title-1`, capitales par le style, en `text`. Il passe à la ligne, jamais coupé par des points de suspension.
4. **Ligne sous le titre** (facultative), à `space-4` sous lui, l'un ou l'autre :
   - **description** : une phrase en DM Sans `font-size-body-dense`, `text-muted` ;
   - **état d'une fiche** : un [Statut](statut.md), des [Étiquettes](etiquette.md) et un court texte en `text-muted` (« Rendez-vous », « depuis le 4 déc. », « Football »), écart de `space-8`.
5. **Actions** : à droite du titre, alignées sur sa première ligne, écart de `space-8` ; elles passent à la ligne entre elles.

L'En-tête se pose sur `background`, sans Carte ni filet ; `space-24` le sépare du contenu.

## Variantes

| Variante | Pour | Parties |
|---|---|---|
| Page (défaut) | une page de liste ou d'accueil (« Ma journée », « Clubs ») | titre, description facultative, actions |
| Fiche | une page qui montre une chose (un Club, un membre, une convocation) | lien de retour, identité, titre, ligne d'état, actions |

**En colonne étroite**, les actions passent sous le titre, alignées à gauche, par une **requête de conteneur** sur l'En-tête et non par une requête d'écran : sa largeur dépend de la Barre latérale, dépliée, repliée ou en tiroir. La bascule se fait sous 640 px de large, le seuil de ce qui change de disposition (arbitrage de Victor, #24) : c'est là que « Lancer un Agent » et « Changer l'Étape » ne tiennent plus à côté d'un nom de Club de 24 caractères. Le titre garde toute sa largeur.

## États

L'En-tête n'a pas d'état propre. Son lien de retour et ses actions gardent les leurs (Fiches [Lien](lien.md), [Bouton](bouton.md), [Menu](menu.md)) ; le focus est l'anneau double `focus` et `focus-backing`. Les contrastes de ses textes au repos sont mesurés ci-dessous.

## Comportement

- L'appelant fixe le titre, la ligne d'état et les actions d'après la route et la chose montrée.
- Le titre du document (`<title>`) reprend le `h1` puis le nom du Support, séparés par un tiret demi-cadratin (« U.S. de Valbourg – Webigestion »), jamais par un point médian.
- L'En-tête défile avec la page ; il ne reste pas collé en haut. Une fiche longue perd alors ses actions de vue : elles se gardent dans le contenu, là où elles servent, comme « Marquer comme faite » dans la Carte de la prochaine action (arbitrage de Victor, #24).
- À 200 % de zoom, les actions passent sous le titre par la même requête de conteneur.

## Rédaction

- **Règle** · Reflex · relecture : le titre est le nom de la page, celui de son entrée dans la Barre latérale (« Ma journée », « Clubs »), ou le nom de la chose montrée (« U.S. de Valbourg »).
- **Règle** · Floor · lint `uppercase-in-source` : le titre s'écrit en casse normale dans la source ; les capitales viennent du style.
- **Règle** · Reflex · relecture `colored-title-word` : aucun mot du titre mis en valeur.
- **Règle** · Reflex · relecture `template-arrow` : le lien de retour se nomme par la page qu'il ouvre (« Tous les Clubs »), sans flèche tapée dans le libellé ; l'icône `arrow_back` le précède.
- **Règle** · Reflex · relecture `button-label` : chaque action dit un verbe et son objet (« Ajouter un Club », « Passer au Club suivant »).
- **Règle** · Reflex · relecture : la description dit l'état de la page en une phrase, sans répéter le titre.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.2, 6.1, 8.5, 8.6, 9.1, 10.7, 12.8.

- Le seul `h1` de la page ; les Titres de section suivent en `h2`.
- L'ordre du code est l'ordre de lecture : lien de retour, identité, titre, ligne sous le titre, actions, même quand les actions s'affichent à droite du titre.
- L'Écusson, les initiales ou le Portrait posés à côté du titre sont décoratifs (`alt=""`) : le titre nomme déjà la chose (règle `missing-alt`).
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
<!-- jetons:fin -->

## À faire / À éviter

- **À faire** · Finish · relecture `heading-levels` : un `h1` par page, dans l'En-tête, puis des `h2` aux Titres de section.
- **À éviter** · Finish · relecture `two-filled-buttons` : deux Boutons principaux côte à côte dans l'En-tête.
- **À faire** · Floor · lint `missing-alt` : `alt=""` sur l'Écusson posé à côté du nom du Club dans le titre.
- **À éviter** · Reflex · relecture `colored-title-word` : le nom du Club en couleur, ou un mot du titre en gras.
- **À faire** · Reflex · relecture : ranger dans un Menu les actions secondaires d'une fiche au-delà de trois.
- **À éviter** · Reflex · relecture `key-figures-band` : des chiffres clés posés dans l'En-tête ; une Bande de chiffres les porte, sous lui.

## Jetons consommés

<!-- jetons:debut en-tete-de-page-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `background` | `#eef1f4` | le fond sous l'En-tête |
| `text` | `#15191e` | le titre |
| `text-muted` | `#56616e` | la description, le texte de la ligne d'état |
| `colored-text` | `#004aad` | le lien de retour |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
| `font-display` | `"Fjalla One", sans-serif` | le titre |
| `font-size-title-1` | 30 px | le titre |
| `line-height-title-1` | 36 px | le titre |
| `font-text` | `"DM Sans", sans-serif` | la description, la ligne d'état |
| `font-size-body-dense` | 14 px | la description, la ligne d'état |
| `line-height-body-dense` | 20 px | la description, la ligne d'état |
| `space-4` | 4 px | sous le titre |
| `space-8` | 8 px | entre les actions, entre les parties de la ligne d'état |
| `space-12` | 12 px | sous le lien de retour, entre l'identité et le titre |
| `space-24` | 24 px | entre l'En-tête et le contenu |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| React | `PageHeader` | un `<header>` en tête de `<main>`, son `<h1>` et le Lien de retour ; la requête de conteneur en CSS (`container-type: inline-size`) ; aucune primitive de Base UI (ADR 0013) | Webigestion |
| PHP | `.ws-page-header` | le même HTML, rendu par le plugin à la place de `render_header`, de `convocation-detail-header` et de `museum-dossier-header` | `plugin-webisport`, `include/dashboard/` |
| Flutter | — | pas d'En-tête de page : le titre de l'écran vit dans le chrome de l'Enveloppe | — |
