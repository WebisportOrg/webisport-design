---
nom: Élévation
statut: Spécifiée
resume: Le relief sans ombre : deux plans de couleur, un filet, un seul point focal par écran et un voile sous ce qui est modal ; l'ombre dure reste réservée à la Boîte de chiffres.
---

# Élévation

## Rôle

L'Élévation fixe la façon dont un écran Webisport fait du relief. **Il n'y a pas d'ombre** : la personnalité « Dense et calme » refuse la décoration (ADR 0001), et l'ADR 0005 réserve l'ombre dure à la Boîte de chiffres. Cette Fiche décrit ce qui remplace l'ombre. Les systèmes de référence vont dans le même sens : couches tonales chez Material 3 et Carbon, carte plate bordée d'un filet chez Atlassian, surélévation réservée à un point focal (note `docs/recherches/2026-12-18-hierarchie-des-fiches.md`, ADR 0014).

Quatre moyens font le relief, du plus courant au plus rare :

1. **Deux plans.** Le **fond**, plus sombre, est le plan de l'écran. La **surface**, plus claire, est le plan de ce qui se pose dessus (une Carte, une table, un champ). Le contraste des deux plans suffit à détacher un contenu, sans ombre.
2. **Le filet.** Une surface est bordée d'un filet de 1 px. Le filet trace la limite que le faible contraste des plans ne trace pas seul.
3. **Le point focal.** Un écran a au plus un contenu mis en avant, celui qui porte son information principale (Fondation [Hiérarchie](hierarchie.md)). Son filet prend une couleur, pas une ombre. Chaque Gamme nomme le Composant qui le porte.
4. **Le voile.** Ce qui est modal se pose sur un voile translucide, qui couvre l'écran rendu inerte. Le voile ne sert qu'à ce plan modal, jamais à faire du relief.

**L'exception unique** est l'ombre dure décalée (Signature 2), sous une Boîte de chiffres et nulle part ailleurs. Ses valeurs sont dans la Fiche [Signatures](signatures.md).

**Les plans ne s'empilent pas plus de deux fois.** Une surface ne se pose pas sur une surface. Pour poser des Cartes dans un conteneur, ce conteneur prend le fond. Dans les Outils, c'est le cas du corps d'un Panneau non modal.

Elle ne fixe pas : les rôles de chaque Gamme, qui déclinent ces primitifs (la Fiche Élévation des Outils ; la Publication n'a ni dialogue ni voile et ne la décline pas en v1), l'ombre dure ([Signatures](signatures.md)), ni le mouvement d'apparition d'un plan modal (Mouvement, second lot).

## Règles

- **Règle** · Floor · relecture `hard-shadow-misused` : l'ombre dure ne se pose que sous une Boîte de chiffres ; aucune autre surface n'a d'ombre.
- **Règle** · Floor · lint `gradient-or-glow` : ni ombre floue, ni dégradé, ni halo, ni flou d'arrière-plan, pas même sous un plan modal.
- **Règle** · Floor · relecture `card-kit` : une surface ne se pose jamais dans une surface du même plan (ni carte dans une carte).
- **Règle** · Reflex · relecture `one-main-information` : un seul point focal par écran, celui de l'information principale.
- **Règle** · Reflex · relecture : le voile ne se pose que sous un plan modal (une fenêtre, un panneau modal, un tiroir), jamais pour assombrir un contenu ou faire du relief.

## Échelle ou valeurs

| Plan | Ce qui s'y pose | Primitif |
|---|---|---|
| 0, le fond | l'écran, le corps d'un panneau qui accueille des Cartes | `color.neutral.100` |
| 1, la surface | une Carte, une table, un champ, une fenêtre, un panneau | `color.neutral.0`, bordé de `color.neutral.200` |
| modal | une fenêtre, un panneau modal, un tiroir, au-dessus du voile | le voile `color.ink.scrim`, puis la surface |

<!-- jetons:debut elevation-plans -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.neutral.100` | `#eef1f4` | le fond, plan 0 | O:l.158 (`surface`) |
| `color.neutral.0` | `#fcfdfe` | la surface, plan 1 | O:l.158 (`card`) |
| `color.neutral.200` | `#dde2e7` | le filet qui borde une surface | O:l.158 (`line`) |
| `color.ink.scrim` | `rgba(21, 25, 30, 0.55)` | le voile sous un plan modal : l'encre foncée à 55 % d'opacité | prototype de Webigestion, Fiche Fenêtre ; arbitré par Victor, #39 |
<!-- jetons:fin -->

- **Le voile** est l'encre foncée `color.ink.dark` à 55 % d'opacité. C'était le voile provisoire de la Fiche Fenêtre, repris du prototype de Webigestion. Il devient un jeton tranché, et la Fenêtre n'a plus de valeur provisoire.
- **Le point focal** n'a pas de primitif propre : chaque Gamme le marque avec un rôle de texte coloré (dans les Outils, `colored-text`).

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 10.13, 12.8.

- **Les plans sont décoratifs.** La surface sur le fond tient 1,11:1, et le filet sur la surface 1,28:1. C'est voulu : aucune information ne passe par la seule différence de plan. Une Carte se lit sans son filet, et son titre la nomme. La Fiche Couleur exempte le filet décoratif du seuil de 3:1.
- **Le point focal** n'est jamais marqué par la seule couleur de son filet (`meaning-by-color-alone`). Son titre et sa place en tête le désignent aussi. Les contrastes du filet coloré sont dans la Fiche de chaque Gamme.
- **Le voile** (12.8, 10.13) accompagne un plan modal qui garde le focus et rend le reste de l'écran inerte (`modal-focus`). Il ne remplace pas cette inertie : un écran assombri mais encore atteignable au clavier n'est pas modal.

## À faire / À éviter

- **À faire** · Floor · relecture `hard-shadow-misused` : détacher une Carte du fond par les deux plans et un filet.
- **À éviter** · Floor · lint `gradient-or-glow` : une ombre floue sous une Carte, un panneau ou une fenêtre pour lui donner du relief.
- **À faire** · Reflex · relecture `one-main-information` : marquer le point focal de l'écran par le filet coloré de sa Gamme, une fois par écran.
- **À éviter** · Floor · relecture `card-kit` : une Carte posée dans une surface ; le conteneur prend alors le fond.
- **À faire** · Reflex · relecture : poser un plan modal sur le voile, et seulement lui.
- **À éviter** · Reflex · relecture : un voile pour mettre en retrait une partie de l'écran qui n'est pas inerte.

## Jetons

L'Élévation définit le primitif `color.ink.scrim` et emploie les neutres de la Fondation [Couleur](couleur.md). Les Supports ne consomment pas ces primitifs : ils consomment les rôles de leur Gamme (dans les Outils `background`, `surface`, `line`, `colored-text` et `scrim`), en variables `--ws-*`, par le pont Tailwind ou en constantes Dart (`WsTokens.scrim`).
