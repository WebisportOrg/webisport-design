---
nom: Signatures
statut: Spécifiée
resume: Les cinq traits de structure qui font reconnaître Webisport sous le Thème de tout Club, et leur géométrie (capitales, ombre dure, chrome et languette, bandes, tics interdits).
---

# Signatures

## Rôle

Les Signatures sont cinq traits de structure, tirés des écrans de match, qui font reconnaître Webisport sous le Thème de n'importe quel Club (ADR 0001). L'identité ne peut pas tenir à la couleur, puisque la plupart des Supports portent celle du Club : elle tient à ces formes.

1. **Les capitales condensées** : Fjalla One en capitales pour les noms, les titres et les chiffres.
2. **L'ombre dure décalée, sans flou**, sous les Boîtes de chiffres.
3. **Le chrome foncé et le contenu clair** posé dessus, avec son coin arrondi et la languette de journée.
4. **Les bandes diagonales** issues de l'Emblème, aux couleurs du Thème en vigueur, et le trait oblique devant un titre.
5. **Les tics interdits** : le crible hallmark et les tics des ADR, tous Floor dans [`regles.md`](../regles.md).

Les Composants Bandes, Boîte de chiffres et Enveloppe de chaque Gamme se réfèrent à cette Fiche ; ils n'en redéfinissent pas la géométrie. Changer une Signature demande un nouvel ADR, ou un amendement de l'ADR 0001. L'Emblème et Néo ne sont pas des Signatures. Les E-mails du club, sans police web, n'ont pas la Signature 1 : la sobriété du gabarit et la mention de Webisport y portent la reconnaissance.

Les géométries que les ADR ne chiffrent pas ont été relevées dans les prototypes (O pour `proto/direction-outils` au commit `2f78a3e`, P pour `proto/direction-publication` au commit `eef04fe`), puis tranchées par le conseil d'agents du ticket #18 ; le côté du coin du contenu, où le conseil s'est divisé, a été tranché par Victor (#21).

## Règles

- **Règle** · Floor · relecture `spaced-capitals` : les capitales de Fjalla One gardent un interlettrage nul.
- **Règle** · Floor · lint `uppercase-in-source` : les capitales viennent du style.
- **Règle** · Floor · relecture `hard-shadow-misused` : l'ombre dure ne se pose que sous une Boîte de chiffres.
- **Règle** · Floor · lint `gradient-or-glow` : aucune ombre floue, aucun dégradé, aucun halo.
- **Règle** · Floor · relecture `bands-misused` : au plus un petit groupe de bandes par écran des Outils ; les grandes bandes ne vivent que dans le bloc en Affiche, le Studio et l'écran de démarrage, et ne passent jamais sous un titre.
- **Règle** · Floor · relecture `crest-misplaced` : ni l'Écusson ni l'Emblème ne se placent dans les bandes.
- **Règle** · Floor · relecture `decorative-not-hidden` : les bandes et l'ombre dure sont masquées aux technologies d'assistance.
- **Règle** · Reflex · relecture : le chrome porte la couleur du rôle `chrome`, jamais une autre ; le contenu clair qui s'y pose arrondit de 24 le seul coin qui touche le chrome.
- **Règle** · Reflex · relecture : la languette de journée surmonte un filet de chrome et porte la journée en Fjalla One.

## Échelle ou valeurs

### 1. Capitales condensées

Fjalla One (graisse unique 400), `text-transform: uppercase`, interlettrage nul ; l'interligne d'un titre est celui de son rôle ([Typographie](typographie.md)).

### 2. Ombre dure décalée

<!-- jetons:debut signatures-ombre -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.hard-shadow-x` | 2 px | décalage horizontal | ADR 0005 |
| `dimension.hard-shadow-y` | 3 px | décalage vertical | ADR 0005 |
| `color.neutral.400` | `#aeb8c3` | couleur de l'ombre | O:l.158 |
| `shadow.hard` | `2px 3px 0 0 #aeb8c3` | l'ombre sous une Boîte de chiffres, sans flou | ADR 0005 |
<!-- jetons:fin -->

Une Boîte de chiffres mise en avant (le score gagnant, le jour sélectionné) passe en aplat de chrome avec `on-chrome`, et garde son ombre.

### 3. Chrome, coin et languette

Le chrome est l'aplat du rôle `chrome` du Thème : en-tête et navigation basse de l'app, barre latérale du tableau de bord, en-tête « Programme » du Site public. Le contenu clair s'y pose avec un coin arrondi de 24 (`dimension.radius-24`), l'Écusson à cheval sur la limite.

<!-- jetons:debut signatures-coin -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.radius-24` | 24 px | le coin du contenu clair sur le chrome | ADR 0005 |
<!-- jetons:fin -->

La languette de journée n'a pas de jeton propre ; ses valeurs viennent des échelles du Socle :

| Partie | Valeur | Provenance |
|---|---|---|
| filet sous la languette | 4 px de chrome, 2 px dans le tableau de bord dense | O:l.316-317 ; conseil #18 |
| languette | Fjalla One 13 px (l'échelle de l'ADR 0005 n'a pas de 14), marges 4 et 16 px, coins supérieurs de 8 px | O:l.316-317 ; conseil #18 |
| coin de 24 du contenu | le seul coin qui touche le chrome : quand le chrome est en haut, à droite partout, à l'opposé de l'Écusson posé à gauche, dans l'app comme sur le Site public (le prototype de la Publication le mettait à gauche) ; quand le chrome est une barre latérale à gauche, en haut à gauche | O:l.291, P:l.265 ; tranché par Victor (#21) ; précisé pour la barre latérale (#26) |

### 4. Bandes diagonales et trait oblique

Des traits obliques à bouts ronds, chacun suivi d'un point, aux couleurs du Thème : l'accent, et une teinte de l'encre mêlée au chrome dans le chrome ; l'accent et `on-chrome` dans le bloc en Affiche. Le prototype trace le groupe ainsi (O:l.226-235, identique en P) : pour la bande `i` de `n`, `y = h × (0,12 + 0,74 × i / (n − 1))`, `x1 = w × (0,04 + 0,10 × (i mod 2))`, `x2 = w × (0,58 + 0,06 × (2i mod 3))`, le trait va de `(x1, y)` à `(x2, y + (x2 − x1) × pente)`, et un point de rayon 0,55 fois l'épaisseur le suit.

<!-- jetons:debut signatures-bandes -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `number.band-slope` | 0,3 | pente des bandes (environ 16,7°) | O:l.226-235, P:l.178-187 ; conseil #18 |
| `number.band-marker-skew` | -18 | inclinaison du trait oblique devant un titre, en degrés | ADR 0016, amendement (#63) |
| `dimension.band-marker-width` | 5 px | largeur du trait oblique, dans les deux Gammes | ADR 0016, amendement (#63) |
| `dimension.band-marker-height` | 16 px | hauteur du trait oblique | ADR 0016, amendement (#63) |
<!-- jetons:fin -->

La pente des bandes et l'inclinaison du trait oblique sont deux grandeurs différentes : la pente d'une longue ligne, et le cisaillement des bouts d'un trait court, qu'un angle plus franc rend lisible à 6 px de haut. Le conseil les a gardées toutes deux.

Le petit groupe et les grandes bandes n'ont pas de jeton propre :

| Emploi | Valeur | Provenance |
|---|---|---|
| petit groupe dans le chrome de l'app | 3 bandes, épaisseur 8, cadre 96 × 70 | O:l.279 ; conseil #18 |
| petit groupe de l'en-tête de la barre latérale | 3 bandes, épaisseur 4, cadre 84 × 38, à droite du nom, jamais sur l'Écusson ni sur le nom | prototype de la coquille du tableau de bord (plugin-webisport#142) ; #44, qui remplace le groupe de 200 × 90 au pied (O:l.364) |
| état vide | 3 bandes, épaisseur 8, cadre 120 × 56, au chrome et à l'accent | O:l.337 ; conseil #18 |
| bloc en Affiche | 5 bandes, épaisseur 46, cadre 720 × 520 ; sous 600 px de large, réduction uniforme à 300 × 220 et 20 px, dans le coin opposé au titre, jamais dessous | P:l.281, P:l.96 ; conseil #18 |

### 5. Tics interdits

La Signature 5 est la liste des tics, tous Floor, dans la section « Tics » de [`regles.md`](../regles.md) : `gradient-or-glow`, `emoji-as-icon`, `foreign-icon-family`, `spaced-capitals`, `card-kit`, `icon-on-tinted-disc`, `template-arrow`, `colored-title-word`, `fade-in-on-entry`, `unicode-styled-text`.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2 (images décoratives ignorées), 3.3 (contraste des éléments graphiques), 10.1 (présentation par les styles), 13.8 (contenus en mouvement).

- Les bandes, le trait oblique et l'ombre dure sont décoratifs : `aria-hidden="true"` sur le web, `ExcludeSemantics` dans Flutter.
- Les capitales viennent du style : un lecteur d'écran lit le texte d'origine, sans l'épeler.
- L'encre posée sur le chrome est calculée par la règle de dérivation, et sa paire contrôlée sur les hex émis de chaque Thème de référence (`contrast-pairs`) ; la Planche « Signatures » la montre sous chaque Thème.
- Les bandes ne bougent jamais seules (`auto-moving-content`).

## À faire / À éviter

- **À faire** · Floor · relecture `hard-shadow-misused` : poser l'ombre dure sous la Boîte de chiffres du score.
- **À éviter** · Floor · relecture `hard-shadow-misused` : ombrer une Carte, un bouton ou un panneau.
- **À faire** · Floor · relecture `bands-misused` : un seul petit groupe de bandes dans le chrome de l'écran.
- **À éviter** · Floor · relecture `bands-misused` : de grandes bandes sous le titre d'un écran des Outils.
- **À faire** · Reflex · relecture : un trait oblique d'accent devant un titre de section, à la place du filet vertical.
- **À éviter** · Floor · relecture `spaced-capitals` : espacer les lettres d'une étiquette en capitales.

## Jetons

`font.display`, `dimension.hard-shadow-x`, `dimension.hard-shadow-y`, `shadow.hard`, `color.neutral.400`, `dimension.radius-24`, `number.band-slope`, `number.band-marker-skew`, `dimension.band-marker-width` et `dimension.band-marker-height` vivent dans `tokens/socle.tokens.json`. Les Gammes en tirent `shadow-hard`, `shadow-color` et `radius-corner` (`--ws-shadow-hard`, `--ws-radius-corner`) ; la géométrie des bandes reste un primitif du Socle, que les Composants Bandes de chaque Gamme lisent dans les constantes Dart et dans la source. Les couleurs viennent du Thème résolu (`chrome`, `on-chrome`, `accent`).
