# Le Socle

Ce qui vaut pour tout Support, quelle que soit sa Gamme : identité, jetons primitifs, Signatures, accessibilité, règles et E-mails du club. Le Socle n'a aucun Composant (ADR 0003). Ses règles sont dans [`regles.md`](regles.md) ; ses Fiches de Fondation dans `fondations/`, écrites depuis le [gabarit](_gabarits/fiche-fondation.md).

Les Fiches du premier lot, Spécifiées avant tout code de Pilote (#21) : [Couleur](fondations/couleur.md), [Typographie](fondations/typographie.md), [Écusson](fondations/ecusson.md), [Règles](fondations/regles.md), [Accessibilité](fondations/accessibilite.md), [Rédaction](fondations/redaction.md) et [Signatures](fondations/signatures.md). La [Hiérarchie](fondations/hierarchie.md) (ADR 0014) et l'[Élévation](fondations/elevation.md) les ont rejointes, puis l'[Espacement](fondations/espacement.md) et le [Mouvement](fondations/mouvement.md), écrits pour « Club-house » (#67). Les arrondis sont dans l'Espacement (#86). Restent à écrire avant la v1 : Icônes, E-mails du club, Emblème et Néo, Assistant.

**La direction dépend de la Gamme** : « Club-house » dans les Outils (ADR 0016), « Programme » dans la Publication (ADR 0010) jusqu'à un chantier propre. Le Socle vaut pour les deux ; ce qui ne vaut que pour l'une le dit.

Les **Planches** montrent ces Fiches rendues depuis les sorties de la chaîne, sous l'identité Webisport et sous chaque Thème de référence : `pnpm planches` les écrit dans `node_modules/.cache/planches/` (`--captures` ajoute une capture PNG par page). Elles servent au conseil d'agents et aux validations de Victor, et ne sont jamais comparées par capture.

## Valeurs à arbitrer

Les valeurs fixées par les ADR 0002 et 0005 sont dans la source telles quelles. Les autres, relevées dans les prototypes (`proto/direction-outils` au commit `2f78a3e`, `proto/direction-publication` au commit `eef04fe`) ou reprises de Katalyx, ont été tranchées par le conseil d'agents du ticket #18 : Opus 5.5, GPT 6.1 Sol et Gemini Neon ont proposé chacun de leur côté, sur les Planches et les prototypes, puis Opus a arbitré. Les ADR 0015 et 0016 et la Question #63 en ont depuis remplacé ou ajouté, pour « Club-house ». Une valeur tranchée garde sa provenance dans la source (`source`, « arbitré par le conseil du ticket #18 »).

Les valeurs sur lesquelles un membre au moins s'est opposé sur le fond sont restées « à arbitrer », avec une valeur provisoire, jusqu'à ce que Victor les tranche (#21, voir plus bas). Une valeur qui entrerait dans la source sans être tranchée serait listée ci-dessous ; la liste est générée par `pnpm design:tokens` depuis la source : la modifier ici ne sert à rien.

<!-- arbitrage:debut -->
Aucune valeur de la source ne reste à arbitrer.
<!-- arbitrage:fin -->

## Ce que le conseil a tranché

L'histoire des valeurs, au ticket #18. Depuis « Club-house », trois points ne valent plus : les couleurs d'état (chacune a désormais une encre, un Lavis et un aplat, et `#ad2762` est l'aplat de l'erreur), le trait oblique (debout, 5 × 16 px, incliné de 18°) et la règle de dérivation (version 4). Les Fiches font foi.

- **Couleur** : les encres `#ffffff` (ADR 0002) et `#15191e`, sans le contrôle « ni noir ni blanc purs » de Katalyx ; les neutres et le chrome de repli des prototypes ; `color.neutral.500` (`#7a8796`), bordure de champ à 3:1 ; l'attention assombrie (`#8a4f00`) ; l'erreur framboise foncé (`#ad2762`, 0° de teinte HCT), loin des rouges ; aucune couleur d'information en v1 ; le focus en anneau double, `#15191e` et contre-anneau `#ffffff`.
- **Typographie** : les graisses 600 et 700, les interlignes des Outils, l'Affiche (76 px, 44 px sous 600 px), le titre de page (52 px) et le chapeau (18 px) du Site public.
- **Signatures** : la pente des bandes (0,3) et l'inclinaison du trait oblique, deux grandeurs différentes, et un même trait dans les deux Gammes (alors couché, 16 × 6 px à −24° ; depuis « Club-house », debout, 5 × 16 px à −18°) ; le petit groupe de 3 bandes ; les grandes bandes (5, épaisseur 46, réduites à 300 × 220 et 20 px sous 600 px) ; la languette (filet de 4 px, Fjalla One 13 px, marges 4 et 16 px, coins de 8 px).
- **Écusson** : 24 px au moins, une zone d'un quart de sa largeur.
- **Mouvement** : 100, 180 et 280 ms, et les deux courbes de Katalyx.
- **Règle de dérivation** : le texte coloré du ticket #17, dérivé du chrome : le chrome tel quel s'il tient 4,5:1 sur chaque fond clair, sinon son ton HCT descendu par demi-ton à teinte et chroma constants, jusqu'au premier hex qui tient l'AA (`constat.2`, unanime ; le `primary` de `SchemeFidelity`, au ton 40 fixe, assombrirait un chrome déjà lisible) ; l'avertissement « proche de l'erreur » à moins de 20° ; l'avertissement « moins de 3:1 » gardé, son message précisé (l'accent se pose sur le chrome en aplat) ; le noir pur en encre de repli d’un aplat qu’aucune des deux encres ne tient ; le Thème de webivolley (`#0b4f5c`, `#f28c28`).

## Ce que Victor a tranché (#21)

Les treize désaccords du conseil, dont les options des trois membres sont dans [#21](https://github.com/WebisportOrg/webisport-design/issues/21) :

1. **Corps du Site public** : 16 px, interligne 24 px, comme les Outils ; les jetons de 15 et 22,5 px sont retirés.
2. **Titre de section du Site public** : 26 px, gardé.
3. **Démo foot** : `#1b32b5` et `#dd3333`, gardés.
4. **Désactivé** : texte `color.neutral.600`, fond `color.neutral.100`, bordure tiretée `color.neutral.500`, sans opacité, aplat retiré.
5. **Vidéo 1080p** : l'échelle d'Opus (carton 144 en Affiche ou 120 en Programme, chiffre clé 288, nom 72, rôle 48, sous-titres 48, mention 36).
6. **A4** : l'échelle de GPT 6.1 Sol (titre 28 pt, section 18, sous-section 14, corps 11 / 16, tableau 10, légende 9).
7. **Diapositive** : l'échelle de GPT 6.1 Sol (1920 × 1080 : titre 90, section 66, chiffre clé 192, corps 48, légende 36).
8. **Coin de 24 du contenu sur le chrome** : à droite partout, à l'opposé de l'Écusson.
9. **Pastille de l'Écusson** : fond `color.neutral.0`, marge 4 px, 8 px au-delà de 40 px ; rayon plein, anneau de 1 px en `color.neutral.200`.
10. **Mots creux** : la liste de la Fiche, plus `incontournable`, `en un clic`, `révolutionnaires`, `boostez`, `tout-en-un`, `clé en main`, `à portée de main`, `dans un contexte de`, `il est essentiel de noter`, `plongeons` et `en conclusion` ; pas `découvre`.
11. **« Quasi blanche »** : un ton HCT de 90 au moins, sans borne de chroma.
12. **Accent au repli du chrome** : celle des deux couleurs qui contraste le plus avec le chrome de repli, et non plus la plus foncée ; la règle de dérivation passe en version 2.
13. **Fiches du premier lot** : Spécifiées.

## Validé ensuite par Victor (#71)

Tranché par le conseil, puis validé par Victor le 22 décembre 2026, bien qu'il s'écarte de la lettre de la spec : le texte coloré ne prend pas le `primary` de Material `SchemeFidelity` que nomment le récit 22 et l'ADR 0004, mais le chrome, assombri seulement s'il le faut, à teinte et chroma HCT constants (`constat.2`).
