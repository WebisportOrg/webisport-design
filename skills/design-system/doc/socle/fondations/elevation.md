---
nom: Élévation
statut: Spécifiée
resume: Un seul relief, doux et neutre, sous les Cartes et ce qui flotte sur la page ; deux plans de couleur, un filet quand il le faut, un point focal et un voile sous ce qui est modal.
---

# Élévation

## Rôle

L'Élévation fixe la façon dont un écran Webisport fait du relief. **Il n'y a qu'un relief, le relief doux** : une ombre légère et neutre, la même partout, qui détache une Carte du fond pour qu'on voie les blocs d'un coup d'œil (ADR 0016). Elle ne dit jamais une hauteur, une importance ni un état : il n'y a ni échelle d'ombres, ni ombre qui grandit au survol.

Cinq moyens, du plus courant au plus rare :

1. **Deux plans.** Le **fond**, plus sombre, est le plan de l'écran. La **surface**, plus claire, est le plan de ce qui se pose dessus.
2. **Le relief doux.** Il va sous une Carte, et sous ce qui flotte sur la page : un Menu, une liste ouverte, une Annonce, un Bouton rond de l'app. Une Carte n'a pas de filet : le relief suffit à la détacher du fond.
3. **Le filet.** Il borde ce qui flotte quand son fond est clair, en plus du relief : sans lui, un Menu blanc se perd sur une Carte blanche. Il sépare aussi des lignes, et il borde une Fenêtre et un Panneau.
4. **Le point focal.** Un écran où l'on traite une chose a un contenu mis en avant, celui qui porte son information principale (Fondation [Hiérarchie](hierarchie.md)). Il se marque par une couleur, pas par un relief plus fort. Chaque Gamme nomme le Composant qui le porte.
5. **Le voile.** Ce qui est modal se pose sur un voile translucide, qui couvre l'écran rendu inerte. Une Fenêtre et un Panneau modal gardent leur voile et leur filet, sans relief.

**Le relief doux ne va jamais** sous un Bouton posé dans la page, un Champ, un Statut ou une Étiquette, et ne se cumule pas avec l'ombre dure, dont la Fondation [Signatures](signatures.md) donne les places. Seul Bouton à le prendre, le Bouton rond de l'app flotte : dans l'en-tête, à cheval sur le contenu, ou en bas de l'écran, au-dessus de lui.

**Les plans ne s'empilent pas plus de deux fois.** Une Carte ne se pose pas dans une Carte. Pour poser des Cartes dans un conteneur, ce conteneur prend le fond. Un message posé dans une Carte ou une Fenêtre perd son relief.

Elle ne fixe pas : les rôles de chaque Gamme, qui déclinent ces primitifs (la Fiche Élévation des Outils ; la Publication ne la décline pas en v1), l'ombre dure ([Signatures](signatures.md)), ni le mouvement d'apparition d'un plan modal ([Mouvement](mouvement.md)).

## Règles

- **Règle** · Reflex · relecture `soft-relief-misused` : le relief doux va sous les Cartes et sous ce qui flotte sur la page, Bouton rond de l'app compris ; jamais sous un autre Bouton, un Champ, un Statut ou une Étiquette ; la Fenêtre et le Panneau modal gardent leur voile.
- **Règle** · Floor · lint `gradient-or-glow` : le relief doux passe par son jeton seulement ; ni ombre floue écrite à la main, ni ombre colorée, ni halo, ni flou d'arrière-plan.
- **Règle** · Reflex · relecture `hard-shadow-misused` : l'ombre dure ne va que sous une Boîte de chiffres et, dans l'app, sous les dates, les jours et les deux Boutons de réponse ; jamais avec le relief doux.
- **Règle** · Reflex · relecture `card-kit` : pas de Carte dans une Carte ; une rangée de Cartes égales porte des chiffres ou des étapes.
- **Règle** · Reflex · relecture `one-main-information` : un seul point focal, celui de l'information principale, sur un écran où l'on traite une chose.
- **Règle** · Reflex · relecture : le voile ne se pose que sous un plan modal (une fenêtre, un panneau modal, un tiroir), jamais pour assombrir un contenu ou faire du relief.

## Échelle ou valeurs

| Plan | Ce qui s'y pose | Primitif |
|---|---|---|
| 0, le fond | l'écran, le corps d'un panneau qui accueille des Cartes | `color.neutral.100` |
| 1, la surface | une Carte, une table, un champ | `color.neutral.0` ; `shadow.soft` sous une Carte, sans filet |
| flottant | un menu, une liste ouverte, une annonce, un bouton rond de l'app | `shadow.soft`, et un filet `color.neutral.200` si le fond est clair |
| modal | une fenêtre, un panneau modal, un tiroir, au-dessus du voile | le voile `color.ink.scrim`, puis la surface et son filet, sans relief |

<!-- jetons:debut elevation-plans -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.neutral.100` | `#eef1f4` | le fond, plan 0 | O:l.158 (`surface`) |
| `color.neutral.0` | `#fcfdfe` | la surface, plan 1 | O:l.158 (`card`) |
| `shadow.soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief doux, à deux couches, sur l'encre foncée à 5 et 7 % | #63 |
| `color.neutral.200` | `#dde2e7` | le filet de ce qui flotte et de ce qui est modal | O:l.158 (`line`) |
| `color.ink.scrim` | `rgba(21, 25, 30, 0.55)` | le voile sous un plan modal : l'encre foncée à 55 % d'opacité | prototype de Webigestion, Fiche Fenêtre ; arbitré par Victor, #39 |
<!-- jetons:fin -->

- **Le relief doux** a deux couches : l'une, courte, dessine le bord ; l'autre, plus large, pose la Carte. Il est neutre sous tout Thème, donc jamais coloré par le chrome d'un Club.<!-- provenance:debut --> Écartés sur planche : le filet seul, le relief et le filet sous toutes les Cartes, un relief plus appuyé (#63).<!-- provenance:fin -->
- **Le voile** est l'encre foncée `color.ink.dark` à 55 % d'opacité.<!-- provenance:debut --> C'était le voile provisoire de la Fiche Fenêtre, repris du prototype de Webigestion. Il devient un jeton tranché, et la Fenêtre n'a plus de valeur provisoire.<!-- provenance:fin -->
- **Le point focal** n'a pas de primitif propre : chaque Gamme le marque avec un de ses rôles de texte coloré, nommé dans sa Fiche Élévation.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 10.13, 12.8.

- **Les plans sont décoratifs.** La surface sur le fond tient 1,11:1, le filet sur la surface 1,28:1, et le relief doux n'en tient aucun. C'est voulu : aucune information ne passe par le seul relief. Une Carte se lit sans lui, et son titre la nomme ; en contraste forcé (`forced-colors`), où les ombres disparaissent, un Support lui rend un filet. La Fiche Couleur exempte le filet décoratif du seuil de 3:1.
- **Le point focal** n'est jamais marqué par la seule couleur de son filet (`meaning-by-color-alone`). Son titre et sa place en tête le désignent aussi. Les contrastes du filet coloré sont dans la Fiche de chaque Gamme.
- **Le voile** (12.8, 10.13) accompagne un plan modal qui garde le focus et rend le reste de l'écran inerte (`modal-focus`). Il ne remplace pas cette inertie : un écran assombri mais encore atteignable au clavier n'est pas modal.

## À faire / À éviter

- **À faire** · Reflex · relecture `soft-relief-misused` : détacher une Carte du fond par le relief doux, sans filet.
- **À éviter** · Reflex · relecture `soft-relief-misused` : un relief sous un Bouton, un Champ, un Statut, une Étiquette ou une Fenêtre.
- **À faire** · Floor · lint `gradient-or-glow` : prendre le jeton, `var(--ws-shadow-soft)`, la classe `shadow-soft` ou `WsTokens.shadowSoft`.
- **À éviter** · Floor · lint `gradient-or-glow` : recopier les valeurs du relief, ou en écrire un plus fort pour une Carte importante.
- **À faire** · Reflex · relecture `one-main-information` : marquer l'information principale par le moyen de sa Gamme, une fois par écran.
- **À éviter** · Reflex · relecture `card-kit` : une Carte posée dans une Carte ; le conteneur prend alors le fond.
- **À faire** · Reflex · relecture : poser un plan modal sur le voile, et seulement lui.
- **À éviter** · Reflex · relecture : un voile pour mettre en retrait une partie de l'écran qui n'est pas inerte.

## Jetons

L'Élévation définit les primitifs `shadow.soft` et `color.ink.scrim` et emploie les neutres de la Fondation [Couleur](couleur.md). Les Supports ne consomment pas ces primitifs : ils consomment les rôles de leur Gamme, nommés dans la Fiche Élévation de la Gamme.
