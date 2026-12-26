---
nom: Carte
statut: Spécifiée
identifiant: [Card]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: Un conteneur seul, sur la surface claire, détaché du fond par le relief doux, sans filet ; les cartes métier se bâtissent dessus.
---

# Carte

## Usage

La Carte regroupe un contenu qui va ensemble, à côté d'autres : les Interlocuteurs d'un Club, son identité, la Prochaine action, un réglage. Ce n'est qu'un conteneur : les cartes métier (Prochaine action, Brouillon à relire, carte d'une Convocation) se bâtissent dessus, avec les Composants qu'elle accueille.

- Le corps d'une fiche est une [Liste de définitions](liste-de-definitions.md), dans une Carte ou à même la page.
- Des éléments à comparer sont une [Table](table.md) ou une liste à filets. Une rangée de Cartes égales ne porte que des chiffres ou des étapes (`card-kit`).
- Des chiffres clés sont une [Bande de chiffres](bande-de-chiffres.md), faite de [Cartes de chiffres](carte-de-chiffres.md), un autre Composant.
- Un message posé au-dessus d'un contenu est un [Avis](avis.md) ; une section qu'on replie, une [Section repliable](section-repliable.md).

## Anatomie

1. **Cadre** : fond `surface`, relief `shadow-soft`, rayon `radius-card`, **sans filet** : le relief suffit à la détacher du fond (Fondation [Élévation](../fondations/elevation.md)). Retrait de `space-24` dans le tableau de bord et Webigestion, de `space-16` sous 640 px de **fenêtre** et dans l'app (le téléphone de la Fondation [Espacement](../../socle/fondations/espacement.md)) : la fenêtre et non le conteneur, pour qu'une Carte étroite d'un grand écran, comme la Carte d'identité, garde son air. Une Carte se pose sur `background`, jamais sur une `surface` (le corps d'une Fenêtre, une autre Carte).
2. **En-tête** (facultatif) : un [Titre de section](titre-de-section.md) de Carte, à 19 px, avec son trait oblique, à gauche ; au plus une action à droite, un petit [Bouton](bouton.md) secondaire (« Noter un Échange »), ou un [Lien](lien.md) si elle mène ailleurs (« Voir tous les paiements »). Sous 480 px de large, l'action passe sous le titre, par une requête de conteneur, comme celle de l'Avis : c'est le seuil de ce qui seulement s'empile (arbitrage de Victor, #24).
3. **Corps** : le contenu, empilé avec un écart `space-12`.
4. **Pied** (facultatif) : les actions qui portent sur tout le contenu de la Carte (« Marquer comme faite », « Modifier l'action »), alignées à gauche, séparées de `space-8`, après un écart `space-16`. Pas de filet au-dessus.

<!-- exemple carte:simple -->

Entre deux Cartes, l'écart est de `space-24` dans le tableau de bord et Webigestion, téléphone compris, et de `space-16` dans l'app (Fondation [Espacement](../../socle/fondations/espacement.md)).

<!-- exemple carte:app -->

## Variantes

- **Simple** (défaut) : le cadre ci-dessus.
- **Mise en avant** : la Carte prend un filet de 1 px `colored-text`, en plus de son relief, pour la seule Carte qui porte l'information principale de l'écran (Fondation [Hiérarchie](../../socle/fondations/hierarchie.md), ADR 0014) : la Prochaine action d'un Club (capture A2), la description d'une Tâche dans son Panneau. C'est le point focal de l'écran (Fondation [Élévation](../fondations/elevation.md)) ; une par écran au plus, Panneau compris, et seulement sur un écran où l'on traite une chose : un accueil, une liste ou une fiche à Onglets n'en a pas besoin (`one-main-information` ; arbitrage de Victor, #24 ; le filet est un des emplois de `colored-text` que nomme `colored-text-role`, et il ne prend pas l'accent, rare).
- **Au bord vif** (l'app seulement) : un bord haut de 4 px (`space-4`) à `theme-mark`, au rayon de la Carte, sur une **publication, une actualité ou un projet**. C'est un rappel de la couleur vive du Club, là où l'app l'a toujours mis. Une carte de match ou d'événement n'en a pas : partout, il ne distinguerait plus rien (`accent-is-rare`, #99).
- **Élément rendu** : `div` (défaut), `section` (avec un titre, nommée par lui), `article` (un contenu qui se lit seul, un Brouillon), `li` (dans une liste de Cartes). Le dessin ne change pas.

<!-- exemple carte:mise-en-avant -->

<!-- exemple carte:bord-vif -->

<!-- exemple carte:liste -->

Pas de Carte tiretée : le filet tireté est le motif du désactivé (Fondation Couleur). Un Brouillon à relire<!-- provenance:debut -->, que le prototype entoure de tirets (capture R3),<!-- provenance:fin --> se dit par son [Statut](statut.md) « À relire ».

## États

Aucun : une Carte ne se clique pas en entier. Son titre peut être un Lien, et ses actions ont leurs états. Une Carte entière cliquable serait une cible de plusieurs centaines de pixels, sans nom clair, qui avale les liens de son contenu : elle devient une ligne de Table, ou une Carte dont le titre est le Lien.

## Comportement

Aucun : la Carte ne se soulève pas au survol, et n'arrive pas en scène (`fade-in-on-entry`). Elle suit la largeur de sa colonne ; elle ne fixe pas sa hauteur, et deux Cartes voisines n'égalisent pas la leur.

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

Le bord vif est décoratif et n'a pas de seuil : le titre de la Carte dit ce qu'elle est. Le relief de la Carte est décoratif aussi : la Carte n'est pas un composant d'interface, et son contenu se lit sans lui. En contraste forcé (`forced-colors`), où les ombres disparaissent, elle reçoit un filet de 1 px.

## À faire / À éviter

- **À faire** · Reflex · relecture `soft-relief-misused` : détacher la Carte du fond par `shadow-soft`, sans filet.
- **À éviter** · Reflex · relecture `hard-shadow-misused` : l'ombre dure sous une Carte ; elle reste sous une Boîte de chiffres.
- **À éviter** · Reflex · relecture `accent-is-rare` : le bord vif sur une carte de match, ou dans le tableau de bord.
- **À faire** · Reflex · relecture : un vrai titre, choisi par l'appelant, et au plus une action dans l'en-tête.
- **À éviter** · Reflex · relecture `card-kit` : une Carte dans une Carte, ou une rangée de Cartes égales pour de simples arguments, une icône au-dessus d'un titre.
- **À éviter** · Floor · lint `gradient-or-glow` : une ombre floue écrite à la main, comme celle de l'ancien `WSCard`.
- **À éviter** · Reflex · relecture `icon-on-tinted-disc` : une icône sur pastille en tête d'une Carte qui ne porte ni chiffre clé, ni étape, ni état vide.
- **À éviter** · Reflex · relecture : une Carte entière cliquable, qui se soulève au survol, ou un cadre tireté pour dire qu'un contenu est un brouillon.
- **À éviter** · Reflex · relecture : resserrer le retrait à 16 px sur grand écran pour montrer plus d'information.

## Jetons consommés

<!-- jetons:debut carte-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief |
| `colored-text` | `#004aad` | le filet de la Carte mise en avant |
| `theme-mark` | `#da1212` | le bord vif, dans l'app |
| `text` | `#15191e` | le contenu |
| `text-muted` | `#56616e` | le texte secondaire |
| `radius-card` | 8 px | le rayon |
| `space-4` | 4 px | l'épaisseur du bord vif |
| `space-8` | 8 px | l'écart entre les actions du pied |
| `space-12` | 12 px | l'écart entre les enfants du corps |
| `space-16` | 16 px | le retrait sous 640 px de fenêtre et dans l'app ; l'écart avant le pied ; entre deux Cartes dans l'app |
| `space-24` | 24 px | le retrait sur grand écran ; entre deux Cartes sur le web |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSCard` | le `Card` de Material, `elevation: 0`, forme `RoundedRectangleBorder` au rayon `radius-card` et sans filet, couleur `surface`, dans un `DecoratedBox` qui porte `WsTokens.shadowSoft` ; `accentEdge` pour le bord vif | code partagé des Applications, `webisport/lib/core/widgets/` (`webisport_design` ne livre aucun widget, ADR 0011) |
| PHP | `.ws-card` | `<div>`, `<section>`, `<article>` ou `<li>` natifs, par une méthode de rendu | le plugin, tableau de bord |
| React | `Card` | l'élément natif choisi (`as`), aucune primitive de Base UI (ADR 0013) | Webigestion (le paquet ne livre aucun Composant React) |

Les conventions communes (rayons, focus, typographie, espacements) sont celles de la Fiche [Bouton](bouton.md).

## Migration

La Carte remplace l'actuel `WSCard` à ombre floue, les `Card` bruts de l'app, `render_card` et `render_card_with_actions` (par une méthode de rendu).
