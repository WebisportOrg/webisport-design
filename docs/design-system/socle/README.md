# Le Socle

Ce qui vaut pour tout Support, quelle que soit sa Gamme : identité, jetons primitifs, Signatures, accessibilité, règles et E-mails du club. Le Socle n'a aucun Composant (ADR 0003). Ses règles sont dans [`regles.md`](regles.md) ; ses Fiches de Fondation dans `fondations/`, écrites depuis le [gabarit](_gabarits/fiche-fondation.md).

Les Fiches du premier lot, Spécifiées avant tout code de Pilote : [Couleur](fondations/couleur.md), [Typographie](fondations/typographie.md), [Écusson](fondations/ecusson.md), [Règles](fondations/regles.md), [Accessibilité](fondations/accessibilite.md), [Rédaction](fondations/redaction.md) et [Signatures](fondations/signatures.md). Celles du second lot (Espacement, Rayon, Élévation, Mouvement, Icônes, E-mails du club, Emblème et Néo, Assistant) le seront avant la v1.

Les **Planches** montrent ces Fiches rendues depuis les sorties de la chaîne, sous l'identité Webisport et sous chaque Thème de référence : `pnpm planches` les écrit dans `node_modules/.cache/planches/` (`--captures` ajoute une capture PNG par page). Elles servent au conseil d'agents et aux validations de Victor, et ne sont jamais comparées par capture.

## Valeurs à arbitrer

Les valeurs fixées par les ADR 0002 et 0005 sont dans la source telles quelles. Les autres, relevées dans les prototypes (`proto/direction-outils` au commit `2f78a3e`, `proto/direction-publication` au commit `eef04fe`) ou reprises de Katalyx, ont été tranchées par le conseil d'agents du ticket #18 : Opus 5.5, GPT 6.1 Sol et Gemini Neon ont proposé chacun de leur côté, sur les Planches et les prototypes, puis Opus a arbitré. Une valeur tranchée garde sa provenance dans la source (`source`, « arbitré par le conseil du ticket #18 »).

Restent « à arbitrer » les valeurs sur lesquelles un membre au moins s'est opposé sur le fond : elles portent une valeur provisoire, et Victor les tranche (#21). La liste ci-dessous est générée par `pnpm design:tokens` depuis la source : la modifier ici ne sert à rien.

<!-- arbitrage:debut -->
| Jeton | Valeur proposée | Provenance | Note |
|---|---|---|---|
| `dimension.font-size-publication-26` | 26 px | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:238 (titre de section du Site) | Désaccord du conseil (ticket #18) : GPT 6.1 Sol et Opus gardent 26 px, Gemini Neon le retire (30, 26 et 22 px trop proches). Valeur provisoire, à trancher par Victor (#21). |
| `dimension.font-size-publication-15` | 15 px | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:62 (corps de page) | Désaccord du conseil (ticket #18) : Opus et Gemini Neon passent le corps du Site public à 16 px (dimension.font-size-text-16), GPT 6.1 Sol garde 15 px. Valeur provisoire, à trancher par Victor (#21). |
| `dimension.line-height-22-5` | 22,5 px | proto/direction-publication eef04fe, prototypes/direction-publication/index.html:62 (corps 15 px, interligne 1,5) | Désaccord du conseil (ticket #18), lié au corps du Site public : 24 px (dimension.line-height-24) si le corps passe à 16 px, 22,5 px sinon. Valeur provisoire, à trancher par Victor (#21). |
| `club.demo-foot` | `#1b32b5` et `#dd3333` | proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:120 (FC MONCLUB, fictif) | Désaccord du conseil (ticket #18) : Opus et GPT 6.1 Sol gardent la paire du prototype ; Gemini Neon propose #14532d et #e8b923 (trop proche de l’identité Webisport, avertissement à 2,11:1). Valeur provisoire, à trancher par Victor (#21). |
<!-- arbitrage:fin -->

## Ce que le conseil a tranché

- **Couleur** : les encres `#ffffff` (ADR 0002) et `#15191e`, sans le contrôle « ni noir ni blanc purs » de Katalyx ; les neutres et le chrome de repli des prototypes ; `color.neutral.500` (`#7a8796`), bordure de champ à 3:1 ; l'attention assombrie (`#8a4f00`) ; l'erreur framboise foncé (`#ad2762`, 0° de teinte HCT), loin des rouges ; aucune couleur d'information en v1 ; le focus en anneau double, `#15191e` et contre-anneau `#ffffff`.
- **Typographie** : les graisses 600 et 700, les interlignes des Outils, l'Affiche (76 px, 44 px sous 600 px), le titre de page (52 px) et le chapeau (18 px) du Site public.
- **Signatures** : la pente des bandes (0,3) et l'inclinaison du trait oblique (−24°), deux grandeurs différentes ; le trait de 16 × 6 px dans les deux Gammes ; le petit groupe de 3 bandes ; les grandes bandes (5, épaisseur 46, réduites à 300 × 220 et 20 px sous 600 px) ; la languette (filet de 4 px, Fjalla One 13 px, marges 4 et 16 px, coins de 8 px).
- **Écusson** : 24 px au moins, une zone d'un quart de sa largeur.
- **Mouvement** : 100, 180 et 280 ms, et les deux courbes de Katalyx.
- **Règle de dérivation** : le texte coloré du ticket #17, dérivé du chrome : le chrome tel quel s'il tient 4,5:1 sur chaque fond clair, sinon son ton HCT descendu par demi-ton à teinte et chroma constants, jusqu'au premier hex qui tient l'AA (`constat.2`, unanime ; le `primary` de `SchemeFidelity`, au ton 40 fixe, assombrirait un chrome déjà lisible) ; l'avertissement « proche de l'erreur » à moins de 20° ; l'avertissement « moins de 3:1 » gardé, son message précisé (l'accent se pose sur le chrome en aplat) ; le noir pur en encre de repli d’un aplat qu’aucune des deux encres ne tient ; le Thème de webivolley (`#0b4f5c`, `#f28c28`).

## Désaccords, pour Victor (#21)

Les options des trois membres sont dans [#21](https://github.com/WebisportOrg/webisport-design/issues/21) et dans les Fiches concernées : le corps du Site public (15 ou 16 px) et son interligne ; le titre de section du Site public (26 px) ; le Thème de la Démo foot ; le désactivé ; l'échelle de la Publication pour la vidéo 1080p, l'A4 et la diapositive ; le côté du coin de 24 du contenu ; la pastille de l'Écusson ; les ajouts à la liste des mots creux ; la borne de chroma du « quasi blanc » ; le rôle de la seconde couleur quand le chrome passe au repli.

Tranché par le conseil, mais à valider par Victor parce qu'il s'écarte de la lettre de la spec : le texte coloré ne prend pas le `primary` de Material `SchemeFidelity` que nomment le récit 22 et l'ADR 0004, mais le chrome, assombri seulement s'il le faut, à teinte et chroma HCT constants (`constat.2`).
