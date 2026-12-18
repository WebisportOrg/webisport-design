---
nom: Élévation
statut: Spécifiée
resume: Les rôles du relief sans ombre dans les Outils : background et surface pour les plans, line pour le filet, la Carte Mise en avant pour le point focal, scrim pour le voile.
---

# Élévation

## Rôle

Cette Fiche décline pour les Outils l'Élévation du Socle : deux plans, un filet, un point focal et un voile, sans aucune ombre (ADR 0005, ADR 0014). Elle dit quel rôle prend chaque conteneur de la Gamme.

| Conteneur | Plan | Rôles |
|---|---|---|
| L'écran, sous le contenu ([Enveloppe](../modeles/enveloppe.md)) | fond | `background` |
| Une [Carte](../composants/carte.md), une [Table](../composants/table.md), un [Champ](../composants/champ.md), un [Menu](../composants/menu.md) ouvert | surface | `surface`, filet `line` |
| La [Fenêtre](../composants/fenetre.md), la [Confirmation](../composants/confirmation.md) | modal | `scrim` dessous, puis `surface` et filet `line` ; un corps uniforme, sans Cartes |
| Le [Panneau](../composants/panneau.md) non modal | surface pour l'en-tête, fond pour le corps | en-tête sur `surface`, corps sur `background` avec ses Cartes sur `surface`, filet `line` au bord |
| Le Panneau modal | modal | `scrim` dessous, puis en-tête et corps sur `surface`, filet `line` au bord ; un corps uniforme, sans Cartes, comme la Fenêtre |
| Le tiroir de la [Barre latérale](../composants/barre-laterale.md) | modal | `scrim` dessous |
| La Carte Mise en avant | point focal | `surface`, filet `colored-text` |

- **Le corps d'un Panneau non modal prend le fond** pour que ses Blocs y soient des Cartes. Le relief naît du contraste des deux plans, et ce n'est jamais une carte dans une carte (`card-kit`).
- **Le corps d'une Fenêtre reste sur `surface`, uniforme, sans Cartes.** Une Fenêtre porte une tâche courte, pas une fiche : une fiche qui aurait besoin de Blocs va dans un Panneau.
- **Le point focal** est la Carte Mise en avant, une par écran au plus, qui porte l'information principale (Fondation [Hiérarchie](../../socle/fondations/hierarchie.md)). Quand un Panneau non modal est ouvert, sa Mise en avant est la seule de l'écran : la liste à côté n'en porte pas.
- **L'ombre dure** `shadow-hard` ne se pose que sous une [Boîte de chiffres](../composants/boite-de-chiffres.md).

Dans l'app, la Carte se pose aussi sur `background`, sous le coin du contenu clair. Le voile est la barrière de `showDialog` et de la Feuille du bas, en `WsTokens.scrim`.

Elle ne fixe pas : les valeurs primitives ([Élévation du Socle](../../socle/fondations/elevation.md)), ni l'apparition d'un plan modal, qui est un fondu d'opacité décrit dans la Fiche de chaque Composant.

## Règles

- **Règle** · Floor · relecture `hard-shadow-misused` : aucune ombre sur une Carte, une Fenêtre, un Panneau ou un Menu ; l'ombre dure reste sous la Boîte de chiffres.
- **Règle** · Floor · relecture `card-kit` : des Cartes se posent sur `background`, jamais sur une `surface` (pas de Cartes dans le corps d'une Fenêtre).
- **Règle** · Reflex · relecture `one-main-information` : une seule Carte Mise en avant par écran, Panneau compris.
- **Règle** · Reflex · relecture : le voile prend `scrim`, jamais une couleur ou une opacité écrite à la main.

## Échelle ou valeurs

<!-- jetons:debut elevation-roles -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `background` | `#eef1f4` | le fond : l'écran, le corps d'un Panneau non modal |
| `surface` | `#fcfdfe` | la surface : une Carte, une table, un champ, une Fenêtre, l'en-tête d'un Panneau |
| `line` | `#dde2e7` | le filet qui borde une surface, le bord d'un Panneau |
| `colored-text` | `#004aad` | le filet de la Carte Mise en avant, le point focal |
| `scrim` | `rgba(21, 25, 30, 0.55)` | le voile sous une Fenêtre, une Confirmation, un Panneau modal ou un tiroir |
| `shadow-hard` | `2px 3px 0 0 #aeb8c3` | l'ombre dure, sous une Boîte de chiffres seulement |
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
- Les plans (`surface` sur `background`) et le filet `line` sont décoratifs et ne sont pas tenus à 3:1 (Fondation [Élévation du Socle](../../socle/fondations/elevation.md)).
- Sous le voile, l'écran est inerte (`inert`, `showModal()`), et le plan modal garde le focus (`modal-focus`). Le voile seul ne rend rien inerte.

## À faire / À éviter

- **À faire** · Floor · relecture `card-kit` : poser les Cartes d'un Panneau sur le corps en `background`.
- **À éviter** · Floor · relecture `card-kit` : des Cartes dans le corps d'une Fenêtre, en `surface` sur `surface`.
- **À faire** · Reflex · relecture `one-main-information` : la Carte Mise en avant pour la seule information principale de l'écran.
- **À éviter** · Floor · relecture `hard-shadow-misused` : une ombre sous une Fenêtre ou un Panneau modal pour le détacher du voile.
- **À faire** · Reflex · relecture : le voile en `--ws-scrim`, `bg-scrim` ou `WsTokens.scrim`.
- **À éviter** · Reflex · relecture : un voile écrit à la main (`rgba(0, 0, 0, 0.5)`, `Colors.black54`).

## Jetons

Les Supports consomment ces rôles en variables `--ws-background`, `--ws-surface`, `--ws-line`, `--ws-colored-text`, `--ws-scrim` et `--ws-shadow-hard` (`packages/design/outils.css`), par le pont Tailwind (`bg-background`, `bg-surface`, `border-line`, `bg-scrim`), ou en constantes Dart (`WsTokens.background`, `WsTokens.surface`, `WsTokens.line`, `WsTokens.scrim`). `colored-text` vient du Thème résolu du Club.
