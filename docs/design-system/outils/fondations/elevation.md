---
nom: Élévation
statut: Spécifiée
resume: Les rôles du relief dans les Outils : background et surface pour les plans, shadow-soft sous une Carte et ce qui flotte, line pour le filet, la Carte Mise en avant pour le point focal, scrim pour le voile.
---

# Élévation

## Rôle

Cette Fiche décline pour les Outils l'Élévation du Socle : deux plans, un relief doux, un filet quand il le faut, un point focal et un voile (ADR 0014, ADR 0016). Elle dit quel rôle prend chaque conteneur de la Gamme.

| Conteneur | Plan | Rôles |
|---|---|---|
| L'écran, sous le contenu ([Enveloppe](../modeles/enveloppe.md)) | fond | `background` |
| Une [Carte](../composants/carte.md) | surface | `surface`, relief `shadow-soft`, sans filet |
| Une [Section repliable](../composants/section-repliable.md) encadrée | surface | celle d'une Carte : `surface`, relief `shadow-soft`, sans filet ; dans une Carte, la variante simple, sans cadre |
| Une [Table](../composants/table.md), un [Champ](../composants/champ.md) | surface | `surface`, sans relief propre ; une Table se pose dans une Carte |
| Un [Menu](../composants/menu.md) ou une liste ouverte ([Liste de choix](../composants/liste-de-choix.md), [Choix multiple](../composants/choix-multiple.md)) | flottant | `surface`, filet `line`, relief `shadow-soft` |
| Une [Annonce](../composants/annonce.md) | flottant | aplat `text`, relief `shadow-soft`, sans filet : son fond est foncé |
| Un [Avis](../composants/avis.md) dans la page | surface | `surface`, relief `shadow-soft`, filet de la couleur de son sujet ; dans une Carte ou une Fenêtre, sans relief |
| La [Fenêtre](../composants/fenetre.md), la [Confirmation](../composants/confirmation.md) | modal | `scrim` dessous, puis `surface` et filet `line`, sans relief ; un corps uniforme, sans Cartes |
| Le [Panneau](../composants/panneau.md) non modal | surface pour l'en-tête, fond pour le corps | en-tête sur `surface`, corps sur `background` avec ses Cartes sur `surface`, filet `line` au bord |
| Le Panneau modal | modal | `scrim` dessous, puis en-tête et corps sur `surface`, filet `line` au bord ; un corps uniforme, sans Cartes, comme la Fenêtre |
| Le tiroir de la [Barre latérale](../composants/barre-laterale.md) | modal | `scrim` dessous |
| La Carte Mise en avant | point focal | `surface`, relief `shadow-soft`, filet `colored-text` |
| Un Bouton rond de l'app (Fiche [Bouton](../composants/bouton.md)) | flottant | `surface` dans l'en-tête, `chrome` en bas de l'écran, relief `shadow-soft`, sans filet |
| Un autre Bouton, un [Statut](../composants/statut.md), une [Étiquette](../composants/etiquette.md) | aucun | jamais de relief |

- **Le corps d'un Panneau non modal prend le fond** pour que ses Blocs y soient des Cartes. Ce n'est jamais une Carte dans une Carte (`card-kit`).
- **Le corps d'une Fenêtre reste sur `surface`, uniforme, sans Cartes.** Une Fenêtre porte une tâche courte, pas une fiche : une fiche qui aurait besoin de Blocs va dans un Panneau.
- **Le point focal** est la Carte Mise en avant, une par écran au plus, sur un écran où l'on traite une chose ; elle porte l'information principale (Fondation [Hiérarchie](../../socle/fondations/hierarchie.md)). Quand un Panneau non modal est ouvert, sa Mise en avant est la seule de l'écran : la liste à côté n'en porte pas.
- **L'ombre dure** `shadow-hard` ne va que sous une [Boîte de chiffres](../composants/boite-de-chiffres.md), pour les chiffres d'un match ou le seul chiffre mis en avant d'un écran ; dans l'app, aussi sous les dates, les jours du [Sélecteur de jours](../composants/selecteur-de-jours.md) et les deux Boutons de réponse, « Présent » avec la sienne, `shadow-hard-success`. Une Carte de chiffres prend le relief doux, comme toute Carte.
- **Le relief ne change pas au survol** : une Carte ne se soulève pas ([Mouvement](../../socle/fondations/mouvement.md)).

Dans l'app, la Carte se pose aussi sur `background`, sous le coin du contenu clair. Le voile est la barrière de `showDialog` et de la Feuille du bas, en `WsTokens.scrim`.

Elle ne fixe pas : les valeurs primitives ([Élévation du Socle](../../socle/fondations/elevation.md)), ni l'apparition d'un plan modal, qui suit la Fondation [Mouvement](../../socle/fondations/mouvement.md).

## Règles

- **Règle** · Reflex · relecture `soft-relief-misused` : `shadow-soft` va sous les Cartes et sous ce qui flotte sur la page (Menu, liste ouverte, Annonce, Bouton rond de l'app) ; jamais sous un autre Bouton, un Champ, un Statut ou une Étiquette ; la Fenêtre et le Panneau modal gardent leur voile.
- **Règle** · Reflex · relecture `hard-shadow-misused` : `shadow-hard` ne va que sous une Boîte de chiffres et, dans l'app, sous les dates, les jours et les deux Boutons de réponse ; jamais avec `shadow-soft`.
- **Règle** · Reflex · relecture `card-kit` : des Cartes se posent sur `background`, jamais dans une autre Carte ni dans le corps d'une Fenêtre.
- **Règle** · Reflex · relecture `one-main-information` : une seule Carte Mise en avant par écran, Panneau compris, là où l'on traite une chose.
- **Règle** · Reflex · relecture : le voile prend `scrim`, jamais une couleur ou une opacité écrite à la main.

## Échelle ou valeurs

<!-- jetons:debut elevation-roles -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `background` | `#eef1f4` | le fond : l'écran, le corps d'un Panneau non modal |
| `surface` | `#fcfdfe` | la surface : une Carte, une table, un champ, une Fenêtre, l'en-tête d'un Panneau |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief doux, sous une Carte et ce qui flotte sur la page |
| `line` | `#dde2e7` | le filet d'un Menu, d'une liste ouverte et d'une Fenêtre, le bord d'un Panneau |
| `colored-text` | `#004aad` | le filet de la Carte Mise en avant, le point focal |
| `scrim` | `rgba(21, 25, 30, 0.55)` | le voile sous une Fenêtre, une Confirmation, un Panneau modal ou un tiroir |
| `shadow-hard` | `2px 3px 0 0 #aeb8c3` | l'ombre dure, sous une Boîte de chiffres ; dans l'app, aussi sous un jour et « Absent » |
| `shadow-hard-success` | `2px 3px 0 0 #083420` | l'ombre dure de « Présent », dans l'app |
<!-- jetons:fin -->

`colored-text` est dérivé du chrome du Thème : sous l'identité Webisport, c'est le bleu de l'identité.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 10.13, 12.8.

<!-- jetons:debut elevation-contrastes -->
| Jeton | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|
| `colored-text` | `surface` | 3:1 | 7,98:1 | oui |
| `colored-text` | `background` | 3:1 | 7,17:1 | oui |
<!-- jetons:fin -->

- Le filet coloré du point focal tient 3:1 sur les deux plans, même si la Mise en avant est aussi dite par le titre de sa Carte (`meaning-by-color-alone`).
- Les plans (`surface` sur `background`), le relief doux et le filet `line` sont décoratifs et ne sont pas tenus à 3:1 (Fondation [Élévation du Socle](../../socle/fondations/elevation.md)).
- Sous le voile, l'écran est inerte (`inert`, `showModal()`), et le plan modal garde le focus (`modal-focus`). Le voile seul ne rend rien inerte.

## À faire / À éviter

- **À faire** · Reflex · relecture `soft-relief-misused` : une Carte sur `background`, au relief `shadow-soft`, sans filet.
- **À éviter** · Reflex · relecture `soft-relief-misused` : `shadow-soft` sous une Fenêtre ou un Panneau modal pour le détacher du voile, ou sous un Bouton posé dans la page.
- **À faire** · Reflex · relecture `card-kit` : poser les Cartes d'un Panneau sur le corps en `background`.
- **À éviter** · Reflex · relecture `card-kit` : des Cartes dans le corps d'une Fenêtre, en `surface` sur `surface`.
- **À faire** · Reflex · relecture `one-main-information` : la Carte Mise en avant pour la seule information principale d'un écran où l'on traite une chose.
- **À éviter** · Floor · lint `gradient-or-glow` : un `box-shadow` écrit à la main, `shadow-md`, ou un `BoxShadow` avec son propre `blurRadius`.
- **À faire** · Reflex · relecture : le voile en `--ws-scrim`, `bg-scrim` ou `WsTokens.scrim`.
- **À éviter** · Reflex · relecture : un voile écrit à la main (`rgba(0, 0, 0, 0.5)`, `Colors.black54`).

## Jetons

Les Supports consomment ces rôles en variables `--ws-background`, `--ws-surface`, `--ws-line`, `--ws-colored-text`, `--ws-scrim`, `--ws-shadow-soft`, `--ws-shadow-hard` et `--ws-shadow-hard-success` (`packages/design/outils.css`), par le pont Tailwind (`bg-background`, `bg-surface`, `border-line`, `shadow-soft`, `bg-scrim`), ou en constantes Dart (`WsTokens.background`, `WsTokens.surface`, `WsTokens.line`, `WsTokens.shadowSoft`, `WsTokens.scrim`). `colored-text` vient du Thème résolu du Club.
