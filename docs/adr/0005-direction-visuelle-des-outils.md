# Direction visuelle des Outils

Les écrans de match sont les seuls de Webisport à avoir une signature : capitales Fjalla One, boîtes de chiffres à ombre dure, chrome foncé et contenu clair. Le reste de l'app les suit à moitié, et le tableau de bord porte le gabarit Vuexy. La Gamme Outils **généralise les écrans de match** à toute l'app et au tableau de bord, sous le Thème de chaque Club.

Décidé à la Question [Direction visuelle des Outils : apps et tableau de bord sous le Thème d'un Club](https://github.com/WebisportOrg/webisport-design/issues/7), sur un prototype de trois directions (branche `proto/direction-outils`).

**Amendement ([ADR 0016](0016-direction-club-house.md)).** La direction « Programme » est remplacée dans les Outils par « Club-house », claire, colorée et aérée. Ne valent plus pour les Outils : la section « Direction « Programme » » pour le tableau de bord (contenu dense, Boîtes de chiffres), l'emplacement des bandes et « aucune ombre floue ». Le reste tient.

## Direction « Programme »

- **App** : un grand chrome porte l'Écusson à cheval sur le contenu. Le contenu est clair, avec un coin arrondi de 24 sur le chrome. On garde la languette de journée et les boîtes de chiffres à ombre dure. La navigation basse est au chrome, et l'onglet actif en aplat d'accent.
- **Tableau de bord** : la barre latérale est au chrome, avec l'Écusson. Le contenu est dense, en listes et tableaux à filets. Les chiffres clés tiennent dans une seule bande de Boîtes de chiffres, et non dans une rangée de cartes égales.

## Bandes diagonales (Signature 4)

Chaque écran porte au plus **un petit groupe de bandes**, dans le chrome. On en met aussi dans les états vides. Devant un titre de section, un **trait oblique** à l'accent remplace le filet vertical. Les grandes bandes aux deux couleurs reviennent à la Publication et à l'écran de démarrage.

## Texte coloré sous le Thème de Club

Les liens, l'onglet actif, les filets et tout texte coloré sur fond clair prennent le **rôle dérivé du chrome**. La couleur la plus foncée du Club garde sa teinte en texte. Le rôle dérivé de l'accent tombait sur de l'olive (`#897400` pour un Club jaune) ou du gris (pour un Club vert et blanc). L'accent sert aux aplats exacts, avec leur encre calculée. Cette décision précise l'ADR 0004.

**Amendement (ADR 0015).** Cette décision est confirmée : le texte coloré ne vient jamais de l'accent. La couleur du Club teinte en plus des fonds, et l'accent est réservé aux touches que nomme l'ADR 0015.

## Pas de thème sombre en v1

Les apps et le tableau de bord restent en thème clair. En sombre, le chrome foncé ne se détache plus du contenu (Signature 3), et chaque Thème de Club demanderait une seconde vérification des contrastes. La question se rouvrira si un besoin se présente.

## Chiffres et petites tailles

Le DM Sans embarqué (v4.004, celui de Google Fonts) n'a pas de chiffres tabulaires : il n'a pas de `tnum`, et le 1 y est deux fois plus étroit que le 0. **Tout chiffre qui s'aligne passe en Fjalla One avec `tnum`** : montants, scores, colonnes de tableau, Boîtes de chiffres. Cela prolonge la Signature 1. DM Sans reste la police du texte, ce qui lève la condition de l'ADR 0002.

Dans le tableau de bord, le corps de texte fait au moins 13 px. Le 12 px est réservé aux légendes.

DM Sans n'a pas non plus l'espace fine insécable U+202F. Or `Intl` (web) et `intl` (Dart) l'emploient en français comme séparateur de milliers. On la remplace à l'affichage par une espace insécable U+00A0, sans modifier le fichier de la police.

## Icônes

Le Socle prend une seule famille, **Material Symbols Rounded** : graisse 400, contour, plein pour l'état actif seulement. Les glyphes métier de `WebisportIcons` (score, classement, convocation…) sont redessinés : ils gardent leur esprit, sur la grille et le trait de Material Symbols Rounded. Tabler, Dashicons, Lucide, Octicons et `Webi2` sortent.

## Musée

Les pages classiques du Musée suivent les rôles de l'app. Les jetons matière (chêne, plâtre, papier, encre, dorure, lampe) forment le **Décor** du Musée. Ce Décor ne vit que dans la visite spatiale peinte.

## Fondations proposées

Ce sont des propositions, à reprendre dans la spec.

- **Espacements** sur une base de 4 : 2, 4, 8, 12, 16, 24, 32, 48.
- **Rayons** : 4 (champs, pastilles, Boîtes de chiffres, boutons), 8 (cartes, panneaux), 24 (coin du contenu sur le chrome), plein (pilules).
- **Élévation** : aucune ombre floue. L'ombre dure décalée de 2/3 est réservée aux Boîtes de chiffres. Les dialogues se posent sur un voile, avec un filet.
- **Échelle** : Fjalla One en 44, 30, 22, 17 et 13 px ; DM Sans en 16, 14, 13 et 12 px.

## Pistes écartées

- **Direction « Bord de terrain »** (chrome réduit à une barre) : elle affaiblit la Signature 3 dans l'app. On ne garde que sa densité, pour le tableau de bord.
- **Direction « Affiche »** (chrome en fond, grandes bandes) : c'est un registre de Publication. Il fatigue dans un outil qu'on ouvre tous les jours.
- **Texte dérivé de l'accent** : il tombe sur de l'olive ou du gris.
- **Chiffres en DM Mono**, ou **rouvrir le choix de la police de texte** : on ajouterait une famille, alors que Fjalla One a déjà des chiffres tabulaires.
- **Lucide, Tabler ou Phosphor** pour les icônes : Lucide n'a pas de ballon de football, et Tabler ou Phosphor seraient une huitième famille à intégrer dans Flutter.
- **Le Décor du Musée sur ses pages** : ses cadres chêne et sa dorure s'approchent de la décoration que le principe « dense et calme » exclut, et la dorure tient à peine le texte (4,4:1 sur papier).

## Conséquences

- Le tableau de bord quitte Vuexy : barre latérale au chrome, plus de cartes à icône sur pastille, plus de couleurs d'état Vuexy.
- Les formats de nombre du Socle remplacent U+202F par U+00A0, sur le web comme en Dart.
- Les cinq jeux d'icônes de l'app et les deux du tableau de bord se ramènent à un seul. Les glyphes métier sont à redessiner.
- Les captures stores et les visuels qui montrent l'app devront suivre la nouvelle direction.
