---
nom: Typographie
statut: Brouillon
resume: Les deux familles du Socle (Fjalla One, DM Sans), la pile du système des E-mails, les graisses, et les tailles et interlignes que les Gammes choisissent par rôle.
---

# Typographie

## Rôle

La Typographie fixe les familles, les graisses, les tailles et les interlignes de Webisport. **Fjalla One** porte la Signature 1 : les titres, les noms et les chiffres, en capitales condensées données par le style. **DM Sans** porte le texte. Les E-mails du club gardent la pile du système, parce que Gmail supprime `@font-face` (ADR 0001).

- Un Club n'a pas de police à lui (ADR 0004).
- Fjalla One a des chiffres tabulaires (`tnum`), DM Sans non : **tout chiffre qui s'aligne passe en Fjalla One** avec `tnum` (ADR 0005).
- DM Sans n'a pas l'espace fine insécable U+202F : les formats de nombre du Socle la remplacent par U+00A0 (récit 36).
- Les polices viennent du paquet (`@webisport/design/polices/`, TTF embarqués dans `webisport_design`), jamais de Google Fonts.

Elle ne fixe pas : l'interlettrage des capitales, toujours nul ([Signatures](signatures.md)), ni la composition de chaque Composant. Les tailles des Outils sont celles de l'ADR 0005 ; les interlignes des Outils et l'échelle du Site public, relevés dans les prototypes, ont été tranchés par le conseil d'agents du ticket #18, sauf le corps et le titre de section du Site public et les échelles de la vidéo, de l'A4 et de la diapositive, qui restent **à arbitrer** par Victor (#21).

## Règles

- **Règle** · Floor · lint `foreign-font` : aucune police hors de Fjalla One et DM Sans, servies par le paquet ; les E-mails gardent la pile du système.
- **Règle** · Floor · lint `uppercase-in-source` : les capitales viennent du style, jamais de `toUpperCase()` ni de capitales tapées dans la source.
- **Règle** · Floor · relecture `spaced-capitals` : les capitales de Fjalla One gardent un interlettrage nul.
- **Règle** · Floor · lint `narrow-nbsp-unreplaced` : un nombre formaté remplace U+202F par U+00A0.
- **Règle** · Reflex · relecture `aligned-figures` : un chiffre qui s'aligne est en Fjalla One avec `tnum`.
- **Règle** · Floor · test `email-web-font` : un e-mail n'emploie que la pile du système.
- **Règle** · Reflex · relecture : Fjalla One ne compose jamais un paragraphe ; au-delà d'une ligne et demie, le texte passe en DM Sans.
- **Règle** · Reflex · relecture : une taille vient d'un rôle de la Gamme ; une taille hors de l'échelle (10, 11, 15, 18 px dans un écran des Outils) ne s'emploie pas.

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
| `dimension.font-size-display-17` | 17 px | Titre 3, nom d'équipe | ADR 0005 |
| `dimension.font-size-display-13` | 13 px | Étiquette, en-tête de table | ADR 0005 |
| `dimension.font-size-text-16` | 16 px | Corps (DM Sans) | ADR 0005 |
| `dimension.font-size-text-14` | 14 px | Corps dense du tableau de bord | ADR 0005 |
| `dimension.font-size-text-13` | 13 px | Table | ADR 0005 |
| `dimension.font-size-text-12` | 12 px | Légende | ADR 0005 |
<!-- jetons:fin -->

<!-- jetons:debut typographie-interlignes -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.line-height-48` | 48 px | Affiche, 44 px | O:l.466 |
| `dimension.line-height-36` | 36 px | Titre 1, 30 px | O:l.466 |
| `dimension.line-height-28` | 28 px | Titre 2, 22 px | O:l.466 |
| `dimension.line-height-22` | 22 px | Titre 3, 17 px | O:l.466 |
| `dimension.line-height-16` | 16 px | Étiquette, 13 px ; Légende, 12 px | O:l.466 |
| `dimension.line-height-24` | 24 px | Corps, 16 px | O:l.466 |
| `dimension.line-height-20` | 20 px | Corps dense, 14 px | O:l.466 |
| `dimension.line-height-18` | 18 px | Table, 13 px | O:l.466 |
<!-- jetons:fin -->

### L'échelle de la Publication

La source ne porte encore que l'échelle du Site public, relevée dans P. Sous 600 px de large, le titre du bloc en Affiche passe à 44 px (`dimension.font-size-display-44`), le titre de page à 30 px. Deux valeurs restent **à arbitrer** : le corps (15 px de P, gardé par GPT 6.1 Sol ; 16 px et 24 px d'interligne, comme les Outils, pour Opus et Gemini Neon) et le titre de section (26 px, que Gemini Neon retire parce que 30, 26 et 22 px se distinguent mal).

<!-- jetons:debut typographie-publication -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.font-size-publication-76` | 76 px | titre du bloc en Affiche (Site public) | P:l.284 |
| `dimension.font-size-publication-52` | 52 px | titre de page | P:l.262 |
| `dimension.font-size-publication-26` | 26 px | titre de section du Site (à arbitrer) | P:l.238 |
| `dimension.font-size-publication-18` | 18 px | chapeau | P:l.267 |
| `dimension.font-size-publication-15` | 15 px | corps de page (à arbitrer) | P:l.62 |
| `dimension.line-height-22-5` | 22,5 px | corps de page, 15 px à l'interligne 1,5 (à arbitrer) | P:l.62 |
<!-- jetons:fin -->

### Vidéo 1080p, A4, diapositive : à arbitrer

La spec #15 demande une échelle par rendu. Les maquettes de P (640 × 360, soit le 1080p au tiers) donnent des pistes (P:l.455-475), aucune pour l'A4. Les trois membres du conseil ont proposé des échelles différentes ; Victor tranche (#21). Aucune n'entre dans la source en attendant.

| Rendu | Opus 5.5 | GPT 6.1 Sol | Gemini Neon |
|---|---|---|---|
| vidéo 1080p | carton 144 (Affiche) ou 120 (Programme), surtitre 48, chiffre clé 288, nom de vignette 72 et rôle 48, sous-titres 48, mention 36 | carton 192 (Affiche), 156 (Programme) ou 120 (Journal), chiffre clé 288, nom 72, rôle et sous-titres 48, surtitre 54, mention 36 | Affiche 144, carton 96, chiffre clé 192, nom 56, surtitre et rôle 40, sous-titres 44, mention 28 |
| A4 | titre 28 pt, section 18 pt, corps 10,5 / 15 pt, légende 8,5 pt | titre 28 pt, section 18 pt, sous-section 14 pt, corps 11 / 16 pt, tableau 10 pt, légende 9 pt | en px à 96 dpi : couverture 48, titre 30, 22, 17, chapeau 16, corps 13, tableau 12, légende 11 |
| diapositive | 1920 × 1080 : titre 72, sous-titre 40, corps 32, note 24 | 1920 × 1080 : titre 90, section 66, chiffre clé 192, corps 48, légende 36 | 1280 × 720 : section 76, titre 52, chapeau 28, corps 24, tableau 20, numéro 16 |

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2 (contraste selon la taille), 10.4 (texte agrandi à 200 %), 10.5 (déclarations de couleur et de fond), 8.3 (langue par défaut).

- Les tailles des Gammes sortent en `rem` sur le web, pour suivre la taille de texte du navigateur ; l'agrandissement par le système n'est jamais bloqué (`text-scaling-blocked`).
- Fjalla One en capitales se lit mal en paragraphe : elle ne compose qu'un titre, un nom ou un chiffre.
- Le seuil de 3:1 du « grand texte » ne vaut qu'à partir de 24 px (ou 18,5 px gras) : un titre de 22 px, 17 px ou 13 px suit le seuil de 4,5:1.

## À faire / À éviter

- **À faire** · Floor · lint `uppercase-in-source` : écrire « Prochain match » dans la source et laisser le style le mettre en capitales.
- **À éviter** · Floor · lint `foreign-font` : charger Fjalla One depuis Google Fonts ou `google_fonts`.
- **À faire** · Reflex · relecture `aligned-figures` : composer la colonne des montants en Fjalla One avec `tnum`.
- **À éviter** · Floor · relecture `spaced-capitals` : espacer les lettres d'un titre en capitales.
- **À faire** · Reflex · relecture : garder le corps du tableau de bord à 13 px au moins.
- **À éviter** · Reflex · relecture : composer un paragraphe en Fjalla One.

## Jetons

Les primitifs vivent dans `tokens/socle.tokens.json`. Les Outils les choisissent par `font-display`, `font-text`, `font-weight-*`, `font-size-display`, `font-size-title-1` à `-3`, `font-size-label`, `font-size-body`, `font-size-body-dense`, `font-size-table`, `font-size-caption` et leurs `line-height-*` ; la Publication par `font-size-display`, `font-size-title-1` à `-4`, `font-size-body`, `font-size-caption` et `line-height-body`.

- **Web** : variables `--ws-font-*` et `--ws-line-height-*` (en `rem`), `@font-face` vers les woff2 du paquet.
- **Flutter** : constantes de `tokens.g.dart` et `TextTheme` du `ThemeData` ; Fjalla One et DM Sans en TTF embarqués.
- **E-mails du club** : `font`, `fontSize`, `lineHeight` et `fontSizeFooter` de la table des E-mails.
