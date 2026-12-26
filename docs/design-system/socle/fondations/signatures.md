---
nom: Signatures
statut: Spécifiée
resume: Les traits de structure qui font reconnaître Webisport sous le Thème de tout Club, les constants (capitales, chrome foncé, trait oblique) et ceux de lieu (coin, bandes, ombre dure), et leur géométrie.
---

# Signatures

## Rôle

Les Signatures sont des traits de structure, nés des écrans de match, qui font reconnaître Webisport sous le Thème de n'importe quel Club (ADR 0001, amendé par l'ADR 0016). L'identité ne peut pas tenir à la couleur, puisque la plupart des Supports portent celle du Club : elle tient à ces formes.

**Les Signatures constantes** sont sur tout Support, sauf les E-mails du club. C'est à elles que Webisport se reconnaît :

- **les capitales condensées** : Fjalla One en capitales pour les noms, les titres et les chiffres ;
- **le chrome foncé et le contenu clair** ;
- **le trait oblique** devant les titres.

**Les Signatures de lieu** ne vivent qu'à leurs places :

| Signature | Où |
|---|---|
| le coin de 24 px du contenu clair sur le chrome | le chrome du haut des apps, l'en-tête au chrome d'un formulaire long, la Publication |
| les bandes diagonales, issues de l'Emblème, aux couleurs du Thème | les mêmes lieux, les états vides des apps quand l'en-tête n'en porte pas, l'écran de démarrage |
| l'ombre dure décalée, sans flou | sous une Boîte de chiffres : les chiffres d'un match, ou le seul chiffre qu'un écran met en avant ; dans l'app, aussi sous les jours et les deux Boutons de réponse |

- **La Barre latérale n'a pas de bandes**, et les pages ordinaires du tableau de bord et de Webigestion n'ont pas de coin arrondi.
- **L'ombre dure est un moyen, jamais une obligation.** Dans l'app, elle donne du volume à ce qui se repère et à ce qui se répond : le score, les dates (cartes de match et d'événement, vignettes de l'Accueil), les jours du Sélecteur de jours, « Présent » et « Absent ». Les autres Boutons restent à plat. Elle ne va ni sous une Carte, ni sous la rangée des chiffres clés, et ne se cumule pas avec le relief doux ([Élévation](elevation.md)).
- **Le trait oblique est debout**, dans les deux Gammes : une Signature n'a qu'une forme.
- **Les dérives interdites ne sont pas une Signature** : une liste d'interdits ne fait reconnaître personne. Ce sont des règles, chacune à son niveau, dans [`regles.md`](../regles.md).

Les sections de l'échelle gardent les numéros de l'ADR 0001, que d'autres Fiches et la source citent (« Signature 3 » : le chrome et son coin). Les Composants Bandes, Boîte de chiffres et Enveloppe de chaque Gamme se réfèrent à cette Fiche ; ils n'en redéfinissent pas la géométrie. Changer une Signature demande un nouvel ADR, ou un amendement. L'Emblème et Néo ne sont pas des Signatures. Dans les E-mails du club, sans police web, la sobriété du gabarit et la mention de Webisport portent la reconnaissance.

<!-- provenance:debut -->
Les géométries que les ADR ne chiffrent pas ont été relevées dans les prototypes (O pour `proto/direction-outils` au commit `2f78a3e`, P pour `proto/direction-publication` au commit `eef04fe`), puis tranchées par le conseil d'agents du ticket #18 ; le côté du coin du contenu, où le conseil s'est divisé, a été tranché par Victor (#21).
<!-- provenance:fin -->

## Règles

- **Règle** · Floor · relecture `spaced-capitals` : les capitales de Fjalla One gardent un interlettrage nul.
- **Règle** · Floor · lint `uppercase-in-source` : les capitales viennent du style.
- **Règle** · Reflex · relecture `hard-shadow-misused` : l'ombre dure ne va que sous une Boîte de chiffres (chiffres d'un match, ou seul chiffre mis en avant d'un écran) et, dans l'app, sous les dates, les jours et les deux Boutons de réponse.
- **Règle** · Floor · lint `gradient-or-glow` : ni dégradé, ni halo, ni ombre colorée ; le relief doux passe par son jeton seulement, et l'ombre verte de « Présent » par le sien.
- **Règle** · Reflex · relecture `bands-misused` : un petit groupe de bandes au plus par écran des Outils, aux lieux du tableau ci-dessus, jamais sous un titre, sauf dans l'en-tête de l'app ; les grandes bandes restent au bloc en Affiche, au Studio et à l'écran de démarrage.
- **Règle** · Floor · relecture `crest-misplaced` : ni l'Écusson ni l'Emblème ne se placent dans les bandes.
- **Règle** · Floor · relecture `decorative-not-hidden` : les bandes et l'ombre dure sont masquées aux technologies d'assistance.
- **Règle** · Reflex · relecture : le chrome porte la couleur du rôle `chrome`, jamais une autre.
- **Règle** · Reflex · relecture : aux lieux du coin, le contenu clair arrondit de 24 px son coin haut droit, et lui seul ; ailleurs, ses coins sont droits.
- **Règle** · Reflex · relecture : le trait oblique prend `theme-mark` sur fond clair, et l'accent sur le chrome.
- **Règle** · Reflex · relecture : la languette de journée surmonte un filet de chrome et porte la journée en Fjalla One.

## Échelle ou valeurs

### 1. Capitales condensées, une Signature constante

Fjalla One (graisse unique 400), `text-transform: uppercase`, interlettrage nul ; l'interligne d'un titre est celui de son rôle ([Typographie](typographie.md)).

### 2. Ombre dure décalée, une Signature de lieu

<!-- jetons:debut signatures-ombre -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.hard-shadow-x` | 2 px | décalage horizontal | ADR 0005 |
| `dimension.hard-shadow-y` | 3 px | décalage vertical | ADR 0005 |
| `color.neutral.400` | `#aeb8c3` | couleur de l'ombre | O:l.158 |
| `shadow.hard` | `2px 3px 0 0 #aeb8c3` | l'ombre dure, sans flou | ADR 0005 |
| `shadow.hard-success` | `2px 3px 0 0 #083420` | la même, sous « Présent », d'un vert plus foncé que son aplat | #99 |
<!-- jetons:fin -->

Le score gagnant et le jour sélectionné passent en aplat de chrome avec `on-chrome`. Ils gardent leur ombre.<!-- provenance:debut --> Réservée au score en décembre 2026, parce qu'une dizaine d'ombres dures à côté du relief doux semblaient brouiller la liste (#63), elle est revenue sous les dates et les jours de l'app au vu des écrans entiers (#99).<!-- provenance:fin --> L'heure d'un match à venir, seule entre les deux équipes, reste en aplat.

### 3. Chrome, une Signature constante ; coin et languette, de lieu

Le chrome est l'aplat du rôle `chrome` du Thème : en-tête et navigation basse de l'app, Barre latérale du tableau de bord et de Webigestion, en-tête d'un formulaire long, en-tête « Programme » du Site public. Dans l'app, l'Écusson et les Boutons ronds de l'en-tête se posent à cheval sur la limite du chrome et du contenu.

Le coin arrondi de 24 (`dimension.radius-24`) ne vit que là où le chrome est en haut : l'en-tête de l'app, l'en-tête au chrome d'un formulaire long, la Publication. À côté d'une Barre latérale, une page ordinaire a des coins droits.

<!-- jetons:debut signatures-coin -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.radius-24` | 24 px | le coin du contenu clair sur le chrome | ADR 0005 |
<!-- jetons:fin -->

La languette de journée, propre aux écrans de match de l'app et à la Publication, n'a pas de jeton propre ; ses valeurs viennent des échelles du Socle :

| Partie | Valeur | Provenance |
|---|---|---|
| filet sous la languette | 4 px de chrome | O:l.316-317 ; conseil #18 |
| languette | Fjalla One 13 px (l'échelle de l'ADR 0005 n'a pas de 14), marges 4 et 16 px, coins supérieurs de 8 px | O:l.316-317 ; conseil #18 |
| coin de 24 du contenu | en haut à droite partout, à l'opposé de l'Écusson posé à gauche | O:l.291, P:l.265 ; tranché par Victor (#21) ; aucun coin sous une Barre latérale (ADR 0016) |

### 4. Trait oblique, une Signature constante ; bandes, de lieu

**Le trait oblique** est un petit trait debout devant un titre de section ou de Carte : 5 × 16 px, incliné de 18°, dans les deux Gammes ; 6 × 20 px devant un titre de section du Site public, plus grand. Il prend le rôle `theme-mark` sur fond clair, qui passe au chrome quand l'accent du Club est quasi blanc, et l'accent sur le chrome.<!-- provenance:debut --> Il remplace le trait couché de 16 × 6 px, cisaillé de 24° (amendement de l'ADR 0016, #63).<!-- provenance:fin -->

Dans les visuels des stores (gabarits de l'Écusson du paquet), il garde ces proportions, à l'échelle du texte : à l'accent, devant le nom du Club ou devant la première ligne de la légende, jamais dessous.

<!-- jetons:debut signatures-trait -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.band-marker-width` | 5 px | largeur du trait oblique, dans les deux Gammes | ADR 0016, amendement (#63) |
| `dimension.band-marker-height` | 16 px | hauteur du trait oblique | ADR 0016, amendement (#63) |
| `dimension.band-marker-section-width` | 6 px | largeur devant un titre de section du Site public | #63 |
| `dimension.band-marker-section-height` | 20 px | hauteur devant un titre de section du Site public | #63 |
| `number.band-marker-skew` | -18 | inclinaison du trait oblique, en degrés | ADR 0016, amendement (#63) |
<!-- jetons:fin -->

**Les bandes** sont des traits obliques à bouts ronds, chacun suivi d'un point, aux couleurs du Thème : l'accent, et une teinte de l'encre mêlée au chrome dans le chrome ; l'accent et `on-chrome` dans le bloc en Affiche. Le groupe se trace ainsi<!-- provenance:debut -->, comme dans le prototype<!-- provenance:fin --> (O:l.226-235, identique en P) : pour la bande `i` de `n`, `y = h × (0,12 + 0,74 × i / (n − 1))`, `x1 = w × (0,04 + 0,10 × (i mod 2))`, `x2 = w × (0,58 + 0,06 × (2i mod 3))`, le trait va de `(x1, y)` à `(x2, y + (x2 − x1) × pente)`, et un point de rayon 0,55 fois l'épaisseur le suit.

<!-- jetons:debut signatures-bandes -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `number.band-slope` | 0,3 | pente des bandes (environ 16,7°) | O:l.226-235, P:l.178-187 ; conseil #18 |
<!-- jetons:fin -->

La pente des bandes et l'inclinaison du trait oblique sont deux grandeurs différentes : l'une se mesure sur l'horizontale, l'autre depuis la verticale.

Le petit groupe et les grandes bandes n'ont pas de jeton propre :

| Emploi | Valeur | Provenance |
|---|---|---|
| petit groupe dans le chrome de l'app | 3 bandes, épaisseur 8, cadre 96 × 70 ; à droite, sous le titre, rognées par le contenu ; aucune quand l'en-tête a un « + », ni sur un écran de détail | O:l.279 ; conseil #18 ; #99 |
| petit groupe dans l'en-tête au chrome d'un formulaire long | le même, à droite, jamais sous le titre | ADR 0016 |
| état vide de l'app, quand l'en-tête n'a pas de bandes | 3 bandes, épaisseur 8, cadre 120 × 56, au chrome et à `theme-mark`, en plus de la pastille de l'état vide, qui reste toujours | O:l.337 ; conseil #18 ; ADR 0016, amendement (#63) |
| bloc en Affiche | 5 bandes, épaisseur 46, cadre 720 × 520 ; sous 600 px de large, réduction uniforme à 300 × 220 et 20 px, dans le coin opposé au titre, jamais dessous | P:l.281, P:l.96 ; conseil #18 |

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2 (images décoratives ignorées), 3.3 (contraste des éléments graphiques), 10.1 (présentation par les styles), 13.8 (contenus en mouvement).

- Les bandes, le trait oblique et l'ombre dure sont décoratifs : `aria-hidden="true"` sur le web, `ExcludeSemantics` dans Flutter.
- Les capitales viennent du style : un lecteur d'écran lit le texte d'origine, sans l'épeler.
- L'encre posée sur le chrome est calculée par la règle de dérivation, et sa paire contrôlée sur les hex émis de chaque Thème de référence (`contrast-pairs`) ; la Planche « Signatures » la montre sous chaque Thème.
- Les bandes ne bougent jamais seules (`auto-moving-content`).

## À faire / À éviter

- **À faire** · Reflex · relecture `hard-shadow-misused` : poser l'ombre dure sous la Boîte de chiffres du score.
- **À éviter** · Reflex · relecture `hard-shadow-misused` : l'ombre dure sous une Carte, sous la rangée des chiffres clés ou sous un Bouton secondaire.
- **À faire** · Reflex · relecture `bands-misused` : un seul petit groupe de bandes, dans l'en-tête au chrome de l'app ou d'un formulaire long.
- **À éviter** · Reflex · relecture `bands-misused` : des bandes dans la Barre latérale, ou sous le titre d'une page web.
- **À faire** · Reflex · relecture : un trait oblique debout, au rôle `theme-mark`, devant un titre de section ou de Carte.
- **À éviter** · Floor · relecture `spaced-capitals` : espacer les lettres d'une étiquette en capitales.

## Jetons

`font.display`, `dimension.hard-shadow-x`, `dimension.hard-shadow-y`, `shadow.hard`, `shadow.hard-success`, `color.neutral.400`, `dimension.radius-24`, `number.band-slope`, `number.band-marker-skew`, `dimension.band-marker-width`, `dimension.band-marker-height`, `dimension.band-marker-section-width` et `dimension.band-marker-section-height` vivent dans `tokens/socle.tokens.json`. Les Outils en tirent `shadow-hard-success` ; les deux Gammes, `shadow-hard`, `shadow-color` et `radius-corner` (`--ws-shadow-hard`, `--ws-radius-corner`), et les Outils la géométrie du trait devant un titre, `band-marker-width`, `band-marker-height` et `band-marker-skew` (`--ws-band-marker-*`, `WsTokens.bandMarker*`) ; la géométrie des bandes reste un primitif du Socle, que les Composants Bandes de chaque Gamme lisent dans la source. Les couleurs viennent du Thème résolu (`chrome`, `on-chrome`, `accent`, `theme-mark`).
