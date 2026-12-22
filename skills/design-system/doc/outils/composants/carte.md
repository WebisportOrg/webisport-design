---
nom: Carte
statut: Spécifiée
identifiant: [Card]
plateformes: [flutter, php, react]
theme: []
resume: Un conteneur seul, sur la surface claire, avec un filet et le rayon des cartes, sans ombre ; les cartes métier se bâtissent dessus.
---

# Carte

## Usage

La Carte regroupe un contenu qui va ensemble, à côté d'autres : les Interlocuteurs d'un Club, son identité, la Prochaine action, un réglage. Elle remplace `WSCard`, les `Card` bruts de l'app, `render_card` et `render_card_with_actions`. Ce n'est qu'un conteneur : les cartes métier (Prochaine action, Brouillon à relire, carte d'une Convocation) se bâtissent dessus, avec les Composants qu'elle accueille.

- Le corps d'une fiche est une [Liste de définitions](liste-de-definitions.md), dans une Carte ou à même la page.
- Des éléments à comparer sont une [Table](table.md) ou une liste à filets, jamais une rangée de Cartes égales.
- Des chiffres clés sont une [Bande de chiffres](bande-de-chiffres.md), pas des Cartes à chiffre.
- Un message posé au-dessus d'un contenu est un [Avis](avis.md) ; une section qu'on replie, une [Section repliable](section-repliable.md).

## Anatomie

1. **Cadre** : fond `surface`, filet de 1 px `line`, rayon `radius-card`, retrait `space-16`. Aucune ombre : le relief naît du contraste de la Carte sur le fond `background` et de son filet (Fondation [Élévation](../fondations/elevation.md)). Une Carte se pose donc sur `background`, jamais sur une `surface` (le corps d'une Fenêtre, une autre Carte).
2. **En-tête** (facultatif) : un [Titre de section](titre-de-section.md), avec son trait oblique d'accent, à gauche ; au plus une action à droite, un [Bouton](bouton.md) secondaire (« Noter un Échange ») ou un [Lien](lien.md). Sous 480 px de large, l'action passe sous le titre, par une requête de conteneur, comme celle de l'Avis : c'est le seuil de ce qui seulement s'empile (arbitrage de Victor, #24).
3. **Corps** : le contenu, empilé avec un écart `space-12`.
4. **Pied** (facultatif) : les actions qui portent sur tout le contenu de la Carte (« Marquer comme faite », « Modifier l'action »), alignées à gauche, séparées de `space-8`, après un écart `space-16`. Pas de filet au-dessus.

Dans l'app, la Carte se pose sur `background`, sous le coin du contenu clair ; le retrait reste `space-16`.

## Variantes

- **Simple** (défaut) : le cadre ci-dessus.
- **Mise en avant** : le filet passe à 1 px `colored-text`, pour la seule Carte qui porte l'information principale de l'écran (Fondation [Hiérarchie](../../socle/fondations/hierarchie.md), ADR 0014) : la Prochaine action d'un Club (capture A2), la description d'une Tâche dans son Panneau. C'est le point focal de l'écran (Fondation [Élévation](../fondations/elevation.md)) ; une par écran au plus, Panneau compris (arbitrage de Victor, #24 ; le filet est un des emplois de `colored-text` que nomme `colored-text-role`, et il ne prend pas l'accent, rare).
- **Élément rendu** : `div` (défaut), `section` (avec un titre, nommée par lui), `article` (un contenu qui se lit seul, un Brouillon), `li` (dans une liste de Cartes). Le dessin ne change pas.

Pas de Carte tiretée : le filet tireté est le motif du désactivé (Fondation Couleur). Un Brouillon à relire, que le prototype entoure de tirets (capture R3), se dit par son [Statut](statut.md) « À relire ».

## États

Aucun : une Carte ne se clique pas en entier. Son titre peut être un Lien, et ses actions ont leurs états. Une Carte entière cliquable serait une cible de plusieurs centaines de pixels, sans nom clair, qui avale les liens de son contenu : elle devient une ligne de Table, ou une Carte dont le titre est le Lien.

## Comportement

Aucun. La Carte suit la largeur de sa colonne ; elle ne fixe pas sa hauteur, et deux Cartes voisines n'égalisent pas la leur.

## Rédaction

- **Règle** · Reflex · relecture : une Carte qui a un titre l'écrit dans un vrai titre, au niveau qui suit celui de la page.
- **Règle** · Reflex · relecture : le titre d'une Carte nomme son contenu par un nom (« Interlocuteurs », « Identité »), jamais par une consigne (« Voici les interlocuteurs »).
- **Règle** · Reflex · relecture `button-label` : l'action d'une Carte dit un verbe et son objet (« Noter un Échange »), jamais « Ajouter » seul.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 9.1, 9.2, 12.6.

- **Nom** : une Carte `section` est nommée par son titre (`aria-labelledby`), et devient une région que le lecteur d'écran sait atteindre ; une Carte `div` n'a ni rôle ni nom.
- **Structure** : `li` dans un `<ul>` garde la liste et son nombre d'éléments ; `article` se lit seul.
- **Clavier** : la Carte n'entre pas dans l'ordre du Tab ; ses éléments interactifs y entrent dans l'ordre de lecture (titre, corps, pied).
- **Mise en avant** : elle n'est jamais portée par le seul filet coloré ; le titre de la Carte la nomme (« Prochaine action »).

<!-- jetons:debut carte-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | contenu | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | texte secondaire | `surface` | 4,5:1 | 6,19:1 | oui |
| `colored-text` | filet, mise en avant | `surface` | 3:1 | 7,98:1 | oui |
| `colored-text` | filet, mise en avant | `background` | 3:1 | 7,17:1 | oui |
<!-- jetons:fin -->

Le filet `line` de la Carte simple est décoratif : la Carte n'est pas un composant d'interface, et son contenu se lit sans lui. Il n'est pas tenu à 3:1, comme le dit la Fondation Couleur.

## À faire / À éviter

- **À faire** · Reflex · relecture `hard-shadow-misused` : détacher la Carte du fond sans ombre dure, qui reste sous une Boîte de chiffres.
- **À faire** · Reflex · relecture : un vrai titre, choisi par l'appelant, et au plus une action dans l'en-tête.
- **À éviter** · Reflex · relecture `card-kit` : une Carte dans une Carte, ou une rangée de Cartes égales pour de simples arguments, une icône au-dessus d'un titre.
- **À éviter** · Floor · lint `gradient-or-glow` : une ombre floue écrite à la main, comme celle de l'ancien `WSCard`.
- **À éviter** · Reflex · relecture `icon-on-tinted-disc` : une icône sur pastille en tête d'une Carte qui ne porte ni chiffre clé, ni étape, ni état vide.
- **À éviter** · Reflex · relecture : une Carte entière cliquable, ou un cadre tireté pour dire qu'un contenu est un brouillon.

## Jetons consommés

<!-- jetons:debut carte-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond |
| `line` | `#dde2e7` | le filet de la Carte simple |
| `colored-text` | `#004aad` | le filet de la Carte mise en avant |
| `text` | `#15191e` | le contenu |
| `text-muted` | `#56616e` | le texte secondaire |
| `radius-card` | 8 px | le rayon |
| `space-8` | 8 px | l'écart entre les actions du pied |
| `space-12` | 12 px | l'écart entre les enfants du corps |
| `space-16` | 16 px | le retrait, l'écart avant le pied |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSCard` | le `Card` de Material, `elevation: 0`, forme `RoundedRectangleBorder` au rayon `radius-card` et au filet `line`, couleur `surface` ; il remplace l'actuel `WSCard` à ombre floue | code partagé des Applications, `webisport/lib/core/widgets/` (`webisport_design` ne livre aucun widget, ADR 0011) |
| PHP | `.ws-card` | `<div>`, `<section>`, `<article>` ou `<li>` natifs ; une méthode de rendu remplace `render_card` et `render_card_with_actions` | le plugin, tableau de bord |
| React | `Card` | l'élément natif choisi (`as`), aucune primitive de Base UI (ADR 0013) | Webigestion (le paquet ne livre aucun Composant React) |

Les conventions communes (rayons, focus, typographie, espacements) sont celles de la Fiche [Bouton](bouton.md).
