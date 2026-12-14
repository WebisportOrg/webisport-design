# Le Socle

Ce qui vaut pour tout Support, quelle que soit sa Gamme : identité, jetons primitifs, Signatures, accessibilité, règles et E-mails du club. Le Socle n'a aucun Composant (ADR 0003). Ses règles sont dans [`regles.md`](regles.md) ; ses Fiches de Fondation dans `fondations/`, écrites depuis le [gabarit](_gabarits/fiche-fondation.md).

Les Fiches du premier lot (Couleur, Typographie, Écusson, Règles, Accessibilité, Rédaction, Signatures) sont écrites au ticket #18, celles du second lot avant la v1.

## Valeurs à arbitrer

Les valeurs fixées par les ADR 0002 et 0005 sont dans la source telles quelles. Les autres sont des **propositions** relevées dans les prototypes (`proto/direction-outils` au commit `2f78a3e`, `proto/direction-publication` au commit `eef04fe`) ou reprises de Katalyx, marquées « à arbitrer » dans la source avec leur provenance (`fichier:ligne` du prototype). Le conseil d'agents les tranche au ticket #18, et les désaccords reviennent à Victor.

La liste ci-dessous est générée par `pnpm design:tokens` depuis la source : la modifier ici ne sert à rien.

<!-- arbitrage:debut -->
| Jeton | Valeur proposée | Provenance | Note |
|---|---|---|---|
| `color.webisport.light` | `#f4f8fb` | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:149 (WS.clair) | Absent des ADR ; aussi le surface actuel de l’app et le blanc cassé du kit de marque. |
| `color.ink.light` | `#ffffff` | ADR 0002 (« le blanc y tient 8,1:1 et 5,2:1 ») | Le prototype emploie #fcfdfe (proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:143, proto/direction-publication eef04fe, prototypes/direction-publication/index.html:138) : 7,98:1 et 5,06:1. Constat 1 de socle/README.md : le contrôle « ni noir ni blanc purs » de Katalyx n’est pas repris tant que #18 n’a pas tranché. |
| `color.ink.dark` | `#15191e` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:143 (INK_D), proto/direction-publication eef04fe, prototypes/direction-publication/index.html:138 | — |
| `color.neutral.0` | `#fcfdfe` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:158 (card) | — |
| `color.neutral.50` | `#f6f7f9` | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:439 (pied de l’e-mail) | — |
| `color.neutral.100` | `#eef1f4` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:158 (surface) | — |
| `color.neutral.200` | `#dde2e7` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:158 (line) | — |
| `color.neutral.300` | `#b9c2cc` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:158 (lineStrong) | Constat 3 de socle/README.md : 1,77:1 sur la carte, sous les 3:1 de WCAG 1.4.11 si ce filet est la seule limite d’un champ. |
| `color.neutral.400` | `#aeb8c3` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:158 (shadow), proto/direction-publication eef04fe, prototypes/direction-publication/index.html:147 | — |
| `color.neutral.600` | `#56616e` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:158 (muted) | — |
| `color.fallback-chrome` | `#1d2530` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:163, proto/direction-publication eef04fe, prototypes/direction-publication/index.html:148 (CHROME_NEUTRE) | L’ADR 0004 dit « un neutre foncé du Socle » sans valeur. |
| `color.success` | `#136f45` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:158-161 | — |
| `color.success-tint` | `#deebe6` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:190 (mix(état, card, 0,13)) | — |
| `color.warning` | `#975a06` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:158-161 | 4,57:1 sur son lavis : marge faible. |
| `color.warning-tint` | `#efe8de` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:190 (mix(état, card, 0,13)) | — |
| `color.error` | `#b01048` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:158-161 | Constat 4 de socle/README.md : teinte HCT à 8°, à 15–18° seulement du rouge #da1212 (26°) ; récit 42. |
| `color.error-tint` | `#f2dee6` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:190 (mix(état, card, 0,13)) | — |
| `font-weight.semibold` | 600 | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:70 (Statut), proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:75 (Lien) | — |
| `font-weight.bold` | 700 | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:430 (bouton de l’e-mail) | — |
| `dimension.font-size-publication-76` | 76 px | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:284 (Affiche) | Échelle de la Publication par rendu très partielle : Site public seulement, rien pour la vidéo 1080p, l’A4 ni la diapositive (constat 5 de socle/README.md). |
| `dimension.font-size-publication-52` | 52 px | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:262 (titre de page) | Échelle de la Publication par rendu très partielle : Site public seulement, rien pour la vidéo 1080p, l’A4 ni la diapositive (constat 5 de socle/README.md). |
| `dimension.font-size-publication-26` | 26 px | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:238 (titre de section du Site) | Échelle de la Publication par rendu très partielle : Site public seulement, rien pour la vidéo 1080p, l’A4 ni la diapositive (constat 5 de socle/README.md). |
| `dimension.font-size-publication-18` | 18 px | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:267 | Échelle de la Publication par rendu très partielle : Site public seulement, rien pour la vidéo 1080p, l’A4 ni la diapositive (constat 5 de socle/README.md). |
| `dimension.font-size-publication-15` | 15 px | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:62 (corps de page) | Échelle de la Publication par rendu très partielle : Site public seulement, rien pour la vidéo 1080p, l’A4 ni la diapositive (constat 5 de socle/README.md). |
| `dimension.line-height-48` | 48 px | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:466 (Propositions de Fondations) | — |
| `dimension.line-height-36` | 36 px | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:466 (Propositions de Fondations) | — |
| `dimension.line-height-28` | 28 px | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:466 (Propositions de Fondations) | — |
| `dimension.line-height-22` | 22 px | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:466 (Propositions de Fondations) | — |
| `dimension.line-height-16` | 16 px | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:466 (Propositions de Fondations) | — |
| `dimension.line-height-24` | 24 px | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:466 (Propositions de Fondations) | — |
| `dimension.line-height-20` | 20 px | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:466 (Propositions de Fondations) | — |
| `dimension.line-height-18` | 18 px | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:466 (Propositions de Fondations) | — |
| `dimension.line-height-22-5` | 22,5 px | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:62 (corps 15 px, interligne 1,5) | — |
| `dimension.email-rule` | 6 px | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:428 (filet de l’en-tête) | — |
| `dimension.band-marker-width` | 16 px | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:236 (marker) | La Publication emploie 18 × 7 px (proto/direction-publication eef04fe, prototypes/direction-publication/index.html:76). |
| `dimension.band-marker-height` | 6 px | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:236 (marker) | — |
| `number.band-slope` | 0,3 | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:226-235, proto/direction-publication eef04fe, prototypes/direction-publication/index.html:178-187 (bands()) | Pente d’environ 16,7° ; le trait oblique devant un titre est incliné à 24° : à harmoniser ou à justifier. |
| `number.band-marker-skew` | -24 | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:236, proto/direction-publication eef04fe, prototypes/direction-publication/index.html:76 (skewX(-24deg)) | — |
| `duration.fast` | 100 ms | Katalyx (duree.rapide) | Aucun relevé dans les prototypes (constat 5 de socle/README.md). |
| `duration.medium` | 180 ms | Katalyx (duree.moyenne) | Aucun relevé dans les prototypes (constat 5 de socle/README.md). |
| `duration.slow` | 280 ms | Katalyx (duree.lente) | Aucun relevé dans les prototypes (constat 5 de socle/README.md). |
| `easing.enter` | `cubic-bezier(0.2, 0, 0, 1)` | Katalyx (courbe.entree) | — |
| `easing.exit` | `cubic-bezier(0.4, 0, 1, 1)` | Katalyx (courbe.sortie) | — |
| `on-chrome` | `#ffffff` | ADR 0002 | Constat 1 de socle/README.md (encres) : blanc pur de l’ADR 0002 ou #fcfdfe du prototype ; calculée par la règle de dérivation (#17). |
| `on-accent` | `#ffffff` | ADR 0002 | Constat 1 de socle/README.md (encres), comme on-chrome. |
| `colored-text` | `#004aad` | ADR 0004 (le chrome tient déjà 4,5:1 sur les fonds clairs) | Constat 2 de socle/README.md (dérivation) : le prototype garde la couleur quand elle tient l’AA ; SchemeFidelity donnerait primary #00357f. La règle de #17 tranche. |
<!-- arbitrage:fin -->

## Constats ouverts pour le conseil

Relevés pendant l'exploration du lot et laissés ouverts : la source porte une proposition, la décision revient au conseil du ticket #18.

1. **Encres.** L'ADR 0002 cite le blanc pur (8,1:1 sur le bleu, 5,2:1 sur le rouge) ; les prototypes emploient `#fcfdfe` (7,98:1 et 5,06:1) et `#15191e`. La source porte le blanc pur pour `on-chrome` et `on-accent`. Le contrôle « ni noir ni blanc purs » de Katalyx n'est pas repris en attendant.
2. **Dérivation du texte coloré.** Le prototype garde la couleur du chrome quand elle tient l'AA, et descend sinon le ton HCT jusqu'à 4,5:1 à partir de la couleur la plus foncée ; `SchemeFidelity` de Material donne `#00357f` pour le bleu de Webisport. La source porte `#004aad` ; la règle de dérivation (ticket #17) tranche et fige ses vecteurs.
3. **Filets sous le seuil.** Le filet appuyé `color.neutral.300` (`#b9c2cc`) fait 1,77:1 sur la carte, sous les 3:1 de WCAG 1.4.11 s'il est la seule limite d'un champ : le rôle `line-strong` ne déclare donc aucune paire. Le pied d'e-mail du prototype (`#6b7480` sur `#f6f7f9`) fait 4,42:1 : la table des E-mails emploie `color.neutral.600` (5,88:1) en attendant.
4. **Erreur proche de l'accent.** L'erreur du prototype (`#b01048`) est à 15 à 18° de teinte HCT du rouge `#da1212` et du rouge de la Démo foot : à la limite de l'avertissement « teinte proche de l'erreur » (récit 42).
5. **Valeurs sans relevé.** Aucun prototype ne fixe la couleur du focus, le désactivé, les durées de mouvement, l'échelle de la Publication pour la vidéo 1080p, l'A4 et la diapositive, ni une couleur `info`. Les durées et les courbes proposées sont celles de Katalyx ; le focus et le désactivé n'ont pas encore de jeton de couleur.
