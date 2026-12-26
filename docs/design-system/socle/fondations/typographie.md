---
nom: Typographie
statut: Spécifiée
resume: Les deux familles du Socle (Fjalla One, DM Sans), la pile du système des E-mails, les graisses, et les tailles et interlignes que les Gammes choisissent par rôle.
---

# Typographie

## Rôle

La Typographie fixe les familles, les graisses, les tailles et les interlignes de Webisport. **Fjalla One** porte la Signature 1 : les titres, les noms et les chiffres, en capitales condensées données par le style. **DM Sans** porte le texte. Les E-mails du club gardent la pile du système, parce que Gmail supprime `@font-face` (ADR 0001).

- Un Club n'a pas de police à lui (ADR 0004).
- Fjalla One a des chiffres tabulaires (`tnum`), DM Sans non : **tout chiffre qui s'aligne passe en Fjalla One** avec `tnum` (ADR 0005).
- DM Sans n'a pas l'espace fine insécable U+202F : les formats de nombre du Socle la remplacent par U+00A0 (récit 36).
- Les polices viennent du paquet (`@webisport/design/polices/`, TTF embarqués dans `webisport_design`), jamais de Google Fonts.

Elle ne fixe pas : l'interlettrage des capitales, toujours nul ([Signatures](signatures.md)), ni la composition de chaque Composant.<!-- provenance:debut --> Les tailles des Outils sont celles de l'ADR 0005, sauf le Titre 3, passé de 17 à 19 px, et le texte de Table, de 13 à 14 px (#63) ; les interlignes des Outils et l'échelle du Site public, relevés dans les prototypes, ont été tranchés par le conseil d'agents du ticket #18 ; le corps et le titre de section du Site public et les échelles de la vidéo, de l'A4 et de la diapositive, où le conseil s'est divisé, ont été tranchés par Victor (#21).<!-- provenance:fin -->

## Règles

- **Règle** · Floor · lint `foreign-font` : aucune police hors de Fjalla One et DM Sans, servies par le paquet ; les E-mails gardent la pile du système.
- **Règle** · Floor · lint `uppercase-in-source` : les capitales viennent du style, jamais de `toUpperCase()` ni de capitales tapées dans la source.
- **Règle** · Floor · relecture `spaced-capitals` : les capitales de Fjalla One gardent un interlettrage nul.
- **Règle** · Floor · lint `narrow-nbsp-unreplaced` : un nombre formaté remplace U+202F par U+00A0.
- **Règle** · Reflex · relecture `aligned-figures` : un chiffre qui s'aligne est en Fjalla One avec `tnum`.
- **Règle** · Floor · test `email-web-font` : un e-mail n'emploie que la pile du système.
- **Règle** · Reflex · relecture : Fjalla One ne compose jamais un paragraphe ; au-delà d'une ligne et demie, le texte passe en DM Sans.
- **Règle** · Reflex · relecture : une taille vient d'un rôle de la Gamme ; une taille hors de l'échelle (10, 11, 15, 17, 18 px dans un écran des Outils) ne s'emploie pas.

## Échelle ou valeurs

### Les familles et les graisses

<!-- jetons:debut typographie-familles -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `font.display` | `"Fjalla One", sans-serif` | titres, noms, chiffres, en capitales par le style | ADR 0002 |
| `font.text` | `"DM Sans", sans-serif` | le texte | ADR 0002 |
| `font.system` | `-apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` | les E-mails du club | ADR 0002 ; P:l.25 |
| `font-weight.regular` | 400 | le texte, Fjalla One (graisse unique) | ADR 0002 |
| `font-weight.semibold` | 600 | le Statut, le lien | O:l.70, O:l.75 |
| `font-weight.bold` | 700 | le bouton et le nom du Club des E-mails | P:l.430 |
<!-- jetons:fin -->

### L'échelle des Outils

Les tailles sont celles de l'ADR 0005. Dans le tableau de bord, le corps fait au moins 13 px, le 12 px est réservé aux légendes.

<!-- jetons:debut typographie-outils -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.font-size-display-44` | 44 px | Affiche (Fjalla One) | ADR 0005 |
| `dimension.font-size-display-30` | 30 px | Titre 1 | ADR 0005 |
| `dimension.font-size-display-22` | 22 px | Titre 2 | ADR 0005 |
| `dimension.font-size-display-19` | 19 px | Titre 3, nom d'équipe | #63 |
| `dimension.font-size-display-13` | 13 px | Petites capitales : en-tête de Table, titre de groupe, Compteur | ADR 0005 |
| `dimension.font-size-text-16` | 16 px | Corps (DM Sans) | ADR 0005 |
| `dimension.font-size-text-14` | 14 px | Corps dense du tableau de bord, Table | ADR 0005 ; #63 |
| `dimension.font-size-text-13` | 13 px | Information secondaire d'une cellule | ADR 0005 ; #63 |
| `dimension.font-size-text-12` | 12 px | Légende | ADR 0005 |
<!-- jetons:fin -->

<!-- jetons:debut typographie-interlignes -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.line-height-48` | 48 px | Affiche, 44 px | O:l.466 |
| `dimension.line-height-36` | 36 px | Titre 1, 30 px | O:l.466 |
| `dimension.line-height-28` | 28 px | Titre 2, 22 px | O:l.466 |
| `dimension.line-height-16` | 16 px | Petites capitales, 13 px ; Légende, 12 px | O:l.466 |
| `dimension.line-height-24` | 24 px | Corps, 16 px ; Titre 3, 19 px | O:l.466 ; #63 |
| `dimension.line-height-20` | 20 px | Corps dense et Table, 14 px | O:l.466 ; #63 |
| `dimension.line-height-18` | 18 px | Information secondaire d'une cellule, 13 px | O:l.466 ; #63 |
<!-- jetons:fin -->

Qui prend quoi, dans les Outils :

| Texte | Style |
|---|---|
| Titre d'écran ; chiffre clé | Titre 1, 30/36 px |
| Titre de l'en-tête d'un formulaire long | Affiche, 44/48 px |
| Titre de section | Titre 2, 22/28 px |
| Titre de Carte, nom d'équipe, question d'une Confirmation, titre d'un État vide | Titre 3, 19/24 px, partout<!-- provenance:debut --> : le 17 px n'existe plus<!-- provenance:fin --> |
| En-tête de Table, titre de groupe, Compteur | petites capitales, Fjalla One 13/16 px |
| Libellé d'un contrôle, d'un Statut ou d'une Étiquette | DM Sans 14/20 px, en casse normale |
| Libellé d'une destination de l'app | Fjalla One 13/16 px, en casse normale : la police étroite fait tenir six destinations |
| « Présent » et « Absent », dans l'app | Fjalla One 19/24 px, en casse normale : les seuls Boutons hors de DM Sans |
| Entrée du Menu de l'app | Titre 3, 19/24 px |
| Mois et jour du Sélecteur de jours de l'app | Fjalla One, 13/16 px en capitales pour le mois ; 16/24 px pour le jour, à la taille du corps |
| Texte d'une Table | DM Sans 14/20 px |
| Nom d'une personne dans une Table | le corps, DM Sans 16/24 px |
| Information secondaire sous ce nom (un numéro, une date) | DM Sans 13/18 px |
| Corps | 16/24 px dans l'app ; 14/20 px dans le tableau de bord et Webigestion |

### L'échelle de la Publication

La source ne porte encore que l'échelle du Site public<!-- provenance:debut -->, relevée dans P<!-- provenance:fin -->. Sous 600 px de large, le titre du bloc en Affiche passe à 44 px (`dimension.font-size-display-44`), le titre de page à 30 px. Le corps de page est celui des Outils, 16 px à l'interligne de 24 px (`dimension.font-size-text-16`, `dimension.line-height-24`)<!-- provenance:debut -->, et non les 15 px de P<!-- provenance:fin --> ; le titre de section garde ses 26 px<!-- provenance:debut -->, que Gemini Neon retirait (30, 26 et 22 px se distinguent mal) : tranché par Victor, #21<!-- provenance:fin -->.

<!-- jetons:debut typographie-publication -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.font-size-publication-76` | 76 px | titre du bloc en Affiche (Site public) | P:l.284 |
| `dimension.font-size-publication-52` | 52 px | titre de page | P:l.262 |
| `dimension.font-size-publication-26` | 26 px | titre de section du Site | P:l.238 |
| `dimension.font-size-publication-18` | 18 px | chapeau | P:l.267 |
<!-- jetons:fin -->

### Vidéo 1080p, A4, diapositive

La spec #15 demande une échelle par rendu.<!-- provenance:debut --> Les maquettes de P (640 × 360, soit le 1080p au tiers) donnent des pistes (P:l.455-475), aucune pour l'A4. Les trois membres du conseil ont proposé des échelles différentes ; Victor a retenu celle d'Opus pour la vidéo, celles de GPT 6.1 Sol pour l'A4 et la diapositive (#21).<!-- provenance:fin --> Elles n'entrent dans la source qu'avec le premier Support qui les rend (les contenus de `webisport-studio`) : la source n'a pas encore d'unité en points.

**Vidéo 1080p** (1920 × 1080 px<!-- provenance:debut -->, Opus<!-- provenance:fin -->) :<!-- provenance:debut --> les relevés de P multipliés par 3,<!-- provenance:fin --> arrondis au cran de 12, sauf les sous-titres, tenus lisibles sur un téléphone. Fjalla One sauf mention.

| Rôle | Taille |
|---|---|
| carton de titre, Affiche | 144 px |
| carton de titre, Programme | 120 px |
| surtitre | 48 px |
| chiffre clé | 288 px, légende DM Sans 96 px |
| bas de vignette : nom | 72 px |
| bas de vignette : rôle | 48 px |
| sous-titres (DM Sans, deux lignes au plus) | 48 px |
| mention | 36 px |

**A4** (210 × 297 mm, en points<!-- provenance:debut -->, GPT 6.1 Sol<!-- provenance:fin -->) : une échelle de document, sans conversion des pixels du web ; marge de page 18 mm, colonne de lecture de 60 à 75 caractères. À vérifier sur une impression à 100 % avant la Gamme Prête.

| Rôle | Famille | Taille / interligne |
|---|---|---|
| titre | Fjalla One | 28 / 32 pt |
| titre de section | Fjalla One | 18 / 23 pt |
| titre de sous-section | Fjalla One | 14 / 18 pt |
| chiffres alignés | Fjalla One, `tnum` | 12 / 16 pt |
| corps | DM Sans | 11 / 16 pt |
| tableau | DM Sans | 10 / 14 pt |
| légende, pied de page | DM Sans | 9 / 12 pt |

**Diapositive** (1920 × 1080 px<!-- provenance:debut -->, GPT 6.1 Sol<!-- provenance:fin -->) :<!-- provenance:debut --> la maquette 640 × 360 de P multipliée par 3,<!-- provenance:fin --> l'interligne des listes ramené de 1,7 à 1,5. Un contenu trop long se réduit avant la police ; une présentation en PDF garde ces proportions en 16:9.

| Rôle | Famille | Taille / interligne |
|---|---|---|
| titre | Fjalla One | 90 / 108 px |
| titre de section | Fjalla One | 66 / 84 px |
| chiffre clé | Fjalla One | 192 / 204 px |
| corps | DM Sans | 48 / 72 px |
| légende | DM Sans | 36 / 48 px |
| numéro de page | DM Sans | 33 / 42 px |

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2 (contraste selon la taille), 10.4 (texte agrandi à 200 %), 10.5 (déclarations de couleur et de fond), 8.3 (langue par défaut).

- Les tailles des Gammes sortent en `rem` sur le web, pour suivre la taille de texte du navigateur ; l'agrandissement par le système n'est jamais bloqué (`text-scaling-blocked`).
- Fjalla One en capitales se lit mal en paragraphe : elle ne compose qu'un titre, un nom ou un chiffre.
- Le seuil de 3:1 du « grand texte » ne vaut qu'à partir de 24 px (ou 18,5 px gras) : un titre de 22 px, 19 px ou 13 px suit le seuil de 4,5:1.

## À faire / À éviter

- **À faire** · Floor · lint `uppercase-in-source` : écrire « Prochain match » dans la source et laisser le style le mettre en capitales.
- **À éviter** · Floor · lint `foreign-font` : charger Fjalla One depuis Google Fonts ou `google_fonts`.
- **À faire** · Reflex · relecture `aligned-figures` : composer la colonne des montants en Fjalla One avec `tnum`.
- **À éviter** · Floor · relecture `spaced-capitals` : espacer les lettres d'un titre en capitales.
- **À faire** · Reflex · relecture : dans une Table, le nom à 16 px, et son numéro dessous à 13 px, en texte secondaire.
- **À faire** · Reflex · relecture : garder le corps du tableau de bord à 13 px au moins.
- **À éviter** · Reflex · relecture : composer un paragraphe en Fjalla One.

## Jetons

Les primitifs vivent dans `tokens/socle.tokens.json`. Les Outils les choisissent par `font-display`, `font-text`, `font-weight-*`, `font-size-display`, `font-size-title-1` à `-3`, `font-size-label`, `font-size-body`, `font-size-body-dense`, `font-size-table`, `font-size-detail`, `font-size-caption` et leurs `line-height-*` ; la Publication par `font-size-display`, `font-size-title-1` à `-4`, `font-size-body`, `font-size-caption` et `line-height-body`.

- **Web** : variables `--ws-font-*` et `--ws-line-height-*` (en `rem`), `@font-face` vers les woff2 du paquet.
- **Flutter** : constantes de `tokens.g.dart` et `TextTheme` du `ThemeData` ; Fjalla One et DM Sans en TTF embarqués.
- **E-mails du club** : `font`, `fontSize`, `lineHeight` et `fontSizeFooter` de la table des E-mails.
