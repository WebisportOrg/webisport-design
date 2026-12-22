---
nom: Graphiques
statut: Spécifiée
resume: Les couleurs, les libellés et les limites d'un graphique des Outils, un sujet à sa couleur ou les parts d'une même chose aux séries du Club, et quelle forme prendre pour quoi.
---

# Graphiques

## Rôle

Cette Fondation fixe ce qu'un graphique des Outils a le droit de montrer et comment il se lit, sans légende à déchiffrer : ses couleurs, ses libellés, ses limites et sa forme (ADR 0015, 0016). Elle vaut pour une courbe des paiements, des barres par catégorie, un anneau de répartition.

Deux cas, et la couleur suit :

1. **Des sujets différents** prennent chacun la couleur de leur sujet : l'argent reçu en vert, ce qui reste à encaisser en orange, ce qui est en retard en rose, ce qui est à venir en cyan, l'app et le paiement en ligne en violet. C'est la même couleur que sur le Statut ou la Carte de chiffres d'à côté.
2. **Les parts ou les étapes d'une même chose** (les licenciés par catégorie, le Parcours d'inscription) prennent les séries du Club : `chrome`, puis `theme-series-2`, puis `theme-series-3`. Il y en a trois au plus ; le reste se regroupe dans « Autres », en gris.

Un graphique ne mêle pas les deux cas : une série du Club à côté d'une Couleur de sujet se lirait comme un sixième sujet.

Elle ne fixe pas : la [Barre de progression](../composants/barre-de-progression.md), qui montre une seule part d'un tout, en barre ou en anneau, et a sa Fiche ; les valeurs des couleurs ([Couleur](../../socle/fondations/couleur.md)) ; ni un Composant. Un seul Support dessine des graphiques aujourd'hui, donc leur code reste dans ce Support, avec les rôles d'ici.

## Règles

- **Règle** · Reflex · relecture `chart-series-limit` : trois séries du Club au plus dans un graphique, puis « Autres » en gris.
- **Règle** · Floor · relecture `one-color-one-subject` : une Couleur de sujet ne désigne que son sujet ; les parts d'une même chose prennent les séries du Club.
- **Règle** · Floor · test `contrast-pairs` : une série porte 3:1 sur `surface` ; la 3ᵉ, qui ne le tient pas, ne sert jamais à une courbe.
- **Règle** · Floor · relecture `meaning-by-color-alone` : le nom et la valeur de chaque série sont écrits à côté d'elle, jamais dans une légende de couleurs seules.
- **Règle** · Reflex · relecture : deux courbes au plus dans un graphique ; au-delà, on fait deux graphiques.
- **Règle** · Floor · lint `gradient-or-glow` : le remplissage sous une courbe est un aplat léger, jamais un dégradé.
- **Règle** · Reflex · relecture `aligned-figures` : les valeurs sont en Fjalla One avec `tnum`.
- **Règle** · Reflex · relecture `fade-in-on-entry` : un graphique est là, entier, dès qu'il s'affiche.

## Échelle ou valeurs

### Les séries du Club

<!-- jetons:debut graphiques-series -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `chrome` | `#004aad` | la 1ʳᵉ série : la plus grande part, ou la première étape |
| `theme-series-2` | `#5988ee` | la 2ᵉ série |
| `theme-series-3` | `#a8c0ff` | la 3ᵉ série, en barre ou en anneau seulement |
| `field-border` | `#7a8796` | « Autres », le seul gris qui tienne 3:1 sans se lire comme un texte |
| `theme-tint` | `#e1e7ff` | le fond des barres et des anneaux ; l'aplat léger sous une courbe au chrome |
<!-- jetons:fin -->

Les valeurs montrées sont celles de l'identité Webisport ; sous le Thème d'un Club, seul le gris ne change pas.

### Les sujets

<!-- jetons:debut graphiques-sujets -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `success-solid` | `#139961` | l'argent reçu |
| `warning-solid` | `#d37b00` | à traiter, reste à encaisser |
| `error-solid` | `#ad2762` | en retard, refusé |
| `upcoming-solid` | `#1191b7` | à venir, programmé |
| `online-solid` | `#8d49c8` | l'app, le paiement en ligne |
<!-- jetons:fin -->

Le fond d'une barre et l'aplat léger sous la courbe d'un sujet prennent le Lavis de ce sujet (`success-tint`…).

### Quelle forme pour quoi

| Question de la personne | Forme | Limite |
|---|---|---|
| Où en est-on sur un total ? (« 91 % des dossiers complets ») | la [Barre de progression](../composants/barre-de-progression.md), en barre ou en anneau | une seule part ; ce n'est pas un graphique |
| Comment un tout se partage-t-il ? | un anneau, ou une barre découpée en parts | trois séries du Club, puis « Autres » ; ou les sujets présents |
| Qui a plus, qui a moins ? | des barres horizontales, triées, le nom à gauche et la valeur à droite | une seule couleur : `chrome` ; la longueur dit déjà la différence |
| Comment cela change-t-il dans le temps ? | une courbe, ou des barres verticales pour peu de périodes | deux courbes, `chrome` et `theme-series-2`, ou deux sujets |
| Quel est le chiffre exact ? | une [Table](../composants/table.md), ou une phrase | sans graphique |

### Les libellés

| Partie | Écriture |
|---|---|
| Titre | celui de la Carte ; il dit ce qu'on regarde et sur quelle période (« Paiements reçus, saison 2026-2027 ») |
| Nom d'une série | à côté de sa barre, de sa part ou du bout de sa courbe : DM Sans, `font-size-body-dense`, en `text` |
| Valeur d'une série | à côté du nom : Fjalla One, `tnum`, en `text` ; avec son unité |
| Axes et repères | `font-size-caption`, en `text-muted` ; les filets en `line` |
| Marque de couleur | un carré de `space-12`, au rayon `radius-control`, devant le nom, quand le nom ne touche pas sa série |

Le texte ne prend jamais la couleur d'une série, et aucun texte ne se pose sur l'aplat d'un sujet. Deux parts qui se touchent sont séparées par `space-2` de `surface`.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.1 et 1.6 (alternative et description détaillée d'une image), 3.1 (information par la couleur seule), 3.3 (contraste des éléments graphiques).

<!-- jetons:debut graphiques-contrastes -->
| Jeton | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|
| `chrome` | `surface` | 3:1 | 7,98:1 | oui |
| `theme-series-2` | `surface` | 3:1 | 3,33:1 | oui |
| `theme-series-3` | `surface` | 3:1 | 1,77:1 | non |
| `field-border` | `surface` | 3:1 | 3,59:1 | oui |
| `success-solid` | `surface` | 3:1 | 3,58:1 | oui |
| `warning-solid` | `surface` | 3:1 | 3,12:1 | oui |
| `error-solid` | `surface` | 3:1 | 6,35:1 | oui |
| `upcoming-solid` | `surface` | 3:1 | 3,58:1 | oui |
| `online-solid` | `surface` | 3:1 | 5,26:1 | oui |
<!-- jetons:fin -->

Échec connu : la 3ᵉ série ne tient pas 3:1. Elle n'est permise que sur une surface large, en barre ou en anneau, avec son nom et sa valeur écrits à côté, qui portent toute l'information.

- **Alternative** : le dessin est une image nommée (`role="img"` et `aria-label`, `Semantics(label:)`) qui dit la conclusion (« Paiements reçus : 4 210 € en novembre, le plus haut de la saison »). Les valeurs se lisent dans le texte voisin ou dans une Table repliée.
- **Clavier et toucher** : rien ne se découvre qu'au survol. Une valeur montrée au survol est aussi écrite.
- **Agrandissement** : à 200 %, les libellés passent à la ligne ou sous le dessin ; ils ne se chevauchent pas et ne sont pas coupés.

## À faire / À éviter

- **À faire** · Reflex · relecture `chart-series-limit` : « Seniors 84, U13 41, U11 36, Autres 58 », trois séries du Club et un gris.
- **À éviter** · Floor · relecture `one-color-one-subject` : cinq catégories d'âge en vert, orange, rose, cyan et violet.
- **À faire** · Floor · relecture `meaning-by-color-alone` : écrire « Encaissé 12 400 € » au bout de sa barre verte.
- **À éviter** · Floor · test `contrast-pairs` : une troisième courbe à `theme-series-3`.
- **À éviter** · Floor · lint `gradient-or-glow` : un dégradé qui s'efface sous la courbe ; un aplat à `theme-tint` suffit.
- **À éviter** · Reflex · relecture `fade-in-on-entry` : un anneau qui se remplit ou des barres qui montent à l'ouverture de l'écran.

## Jetons

`chrome`, `theme-tint`, `theme-series-2` et `theme-series-3` viennent du Thème résolu ; `field-border`, `text`, `text-muted`, `line` et les Couleurs de sujet sont fixes.

- **Web** : `--ws-chrome`, `--ws-theme-series-2`, `--ws-theme-series-3`, `--ws-success-solid`… (`packages/design/outils.css`), ou les classes du pont Tailwind (`bg-theme-series-2`, `bg-success-solid`). Une bibliothèque de graphiques reçoit ces variables, jamais sa palette d'origine.
- **Flutter** : les rôles du Thème par l'extension de thème de `webisport_design`, les couleurs fixes par `WsTokens`.
