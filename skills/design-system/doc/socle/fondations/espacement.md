---
nom: Espacement
statut: Spécifiée
resume: L'échelle de huit crans, l'air qu'on donne aux Cartes, aux lignes et aux chiffres clés selon le Support, et les arrondis.
---

# Espacement

## Rôle

L'Espacement fixe les écarts, les retraits, les marges et les arrondis de tous les Supports. Ses écarts ont une seule échelle de huit crans, sur la base de 4, que l'ADR 0005 a posée et que « Club-house » garde (ADR 0016, #63). Ce qui change avec « Club-house », c'est le cran qu'on prend : **de l'air entre les Cartes et à l'intérieur**, pour qu'on trouve l'information sans fouiller.

- **Un écart dit ce qui va ensemble.** Ce qui est lié se rapproche, ce qui ne l'est pas s'éloigne : l'écart entre deux Blocs est toujours au moins égal à l'écart à l'intérieur d'un Bloc.
- **L'air dépend du Support**, pas du goût de l'écran : les emplois ci-dessous donnent le cran de chacun.
- **Un cran sort d'un jeton.** Une valeur du dessin qui tombe entre deux crans prend le cran voisin.
- **Un arrondi dit la sorte de chose** : un contrôle, une Carte, une pastille. Il ne grandit pas avec sa taille.

Elle ne fixe pas : la hauteur d'un contrôle ni la taille d'une cible ([Accessibilité](accessibilite.md)), le coin de 24 px du contenu sur le chrome ([Signatures](signatures.md)), l'épaisseur d'un trait ou de l'anneau de focus (1 à 3 px, hors de l'échelle), ni les espacements propres à un Composant, écrits dans sa Fiche avec les mêmes crans.

## Règles

- **Règle** · Reflex · lint `hardcoded-spacing` : une marge, un écart ou un retrait prend un cran de l'échelle.
- **Règle** · Reflex · relecture : une Carte, une ligne et une rangée de chiffres clés prennent l'air de leur Support, donné par le tableau des emplois.
- **Règle** · Reflex · relecture : l'écart entre deux Blocs n'est jamais plus petit que l'écart entre les éléments d'un même Bloc.
- **Règle** · Reflex · relecture : une Table a une seule densité ; pas de variante compacte.
- **Règle** · Reflex · lint `hardcoded-radius` : un arrondi prend le rôle de ce qu'il arrondit, donné par le tableau des arrondis.

## Échelle ou valeurs

### L'échelle

<!-- jetons:debut espacement -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.space-2` | 2 px | un ajustement à l'intérieur d'un petit élément | ADR 0005 |
| `dimension.space-4` | 4 px | une icône et son libellé, un titre et sa légende | ADR 0005 |
| `dimension.space-8` | 8 px | deux contrôles voisins | ADR 0005 |
| `dimension.space-12` | 12 px | le haut et le bas d'une ligne de définition, d'une cellule de Table | ADR 0005 ; #63 |
| `dimension.space-16` | 16 px | entre les chiffres clés, une ligne de liste, l'air de l'app et du téléphone | ADR 0005 ; #63 |
| `dimension.space-24` | 24 px | l'intérieur d'une Carte et entre les Cartes, sur grand écran | ADR 0005 ; #63 |
| `dimension.space-32` | 32 px | entre deux grandes parties d'une page | ADR 0005 |
| `dimension.space-48` | 48 px | le plus grand écart de l'échelle | ADR 0005 |
<!-- jetons:fin -->

### Les emplois, Support par Support

| Endroit | Tableau de bord et Webigestion | Les mêmes, sur téléphone | Apps |
|---|---|---|---|
| Intérieur d'une Carte | 24 px | 16 px | 16 px |
| Entre les Cartes | 24 px | 24 px | 16 px |
| Entre les chiffres clés | 16 px | 16 px | 16 px |
| Ligne de définition, en haut et en bas | 12 px | 12 px | 12 px |
| Ligne de liste, en haut et en bas | 16 px | 16 px | 16 px |
| Cellule de Table, en haut et en bas | 12 px | 12 px | sans objet |

- **Le téléphone commence sous 640 px de fenêtre**, pour tous les retraits et les marges des Outils sur le web (#73). C'est une largeur de fenêtre, jamais de conteneur : une Carte de 320 px sur un grand écran garde ses 24 px. Une seule exception : le retrait du contenu d'un écran à Barre latérale, et de l'en-tête au chrome qui s'aligne dessus, change avec la barre haute, sous 1024 px (Modèle Enveloppe des Outils). Ce qui change de disposition garde le seuil de sa Fiche.
- **Le téléphone garde de la place pour le contenu** : l'intérieur d'une Carte y passe à 16 px, dans tous les Outils.
- **Une seule densité de Table** : avec 12 px en haut et en bas, une ligne qui porte un nom et un numéro fait environ 65 px de haut.
- **La Publication** garde les écarts de « Programme » (ADR 0010), sur la même échelle, jusqu'à son propre passage à « Club-house ».
- **Les E-mails du club** gardent les écarts de leur gabarit.

### Les arrondis

Trois arrondis servent partout, dans les deux Gammes, chacun sous son rôle : `radius-control`, `radius-card` et `radius-full`. Un quatrième, `radius-corner` (24 px), ne sert qu'au coin du contenu clair sur le chrome : la Fondation [Signatures](signatures.md) dit où.

<!-- jetons:debut arrondis -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.radius-4` | 4 px | `radius-control` : un contrôle, un Statut, une Étiquette, une Boîte de chiffres | ADR 0005 |
| `dimension.radius-8` | 8 px | `radius-card` : une Carte, une Fenêtre, un Avis, un Menu, une liste ouverte | ADR 0005 |
| `dimension.radius-full` | 9999 px | `radius-full` : un Portrait, une pastille, un Compteur, un Interrupteur | ADR 0005 |
<!-- jetons:fin -->

## Accessibilité

**Critères RGAA** (4.1.2) : 10.4 (texte agrandi à 200 %), 10.11 (contenu sans défilement horizontal à 320 px), 10.12 (espacement du texte redéfini).

- Un écart ne fixe jamais la hauteur d'un texte : une Carte, une ligne et une cellule grandissent avec leur contenu, à 200 % comme sous un espacement du texte redéfini par la personne.
- L'air ne porte pas le sens seul : un Bloc a aussi un titre (`block-opens-with-heading`, Fondation [Hiérarchie](hierarchie.md)).
- Deux cibles voisines gardent la taille minimale de leur Support, quel que soit l'écart (`touch-target-too-small`).

## À faire / À éviter

- **À faire** · Reflex · relecture : donner 24 px à l'intérieur d'une Carte du tableau de bord, et 16 px sur téléphone et dans l'app.
- **À éviter** · Reflex · relecture : resserrer les Cartes ou les lignes pour montrer plus d'information sur un écran ; ce qui sert rarement se replie.
- **À faire** · Reflex · lint `hardcoded-spacing` : prendre `--ws-space-16`, `p-16` ou `WsTokens.space16`.
- **À éviter** · Reflex · lint `hardcoded-spacing` : recopier les 13, 14 ou 17 px d'une maquette.
- **À faire** · Reflex · lint `hardcoded-radius` : prendre `--ws-radius-card`, `rounded-card` ou `WsTokens.radiusCard` pour une Carte.
- **À éviter** · Reflex · lint `hardcoded-radius` : un `border-radius: 6px`, ou l'arrondi d'une Carte sur un Bouton.

## Jetons

`dimension.space-2` à `dimension.space-48` vivent dans `tokens/socle.tokens.json`. Les deux Gammes en tirent les rôles `space-2` à `space-48`. `dimension.radius-4`, `dimension.radius-8` et `dimension.radius-full` y vivent aussi ; les Gammes en tirent `radius-control`, `radius-card` et `radius-full`.

- **Web** : `--ws-space-*` et `--ws-radius-*`, et les classes du pont Tailwind (`p-24`, `gap-16`, `rounded-card`).
- **Flutter** : `WsTokens.space2` à `WsTokens.space48`, `WsTokens.radiusControl`, `WsTokens.radiusCard` et `WsTokens.radiusFull`.
