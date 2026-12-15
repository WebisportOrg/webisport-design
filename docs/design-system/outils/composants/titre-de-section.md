---
nom: Titre de section
statut: Brouillon
identifiant: [SectionTitle]
plateformes: [flutter, php, react]
theme: [accent]
resume: Le titre d'une section d'un écran ou d'une Carte, en capitales Fjalla One, précédé du trait oblique à l'accent.
---

# Titre de section

## Usage

Le Titre de section nomme une partie d'un écran (« En retard », « Cette semaine ») ou d'une [Carte](carte.md) (« Interlocuteurs », « Prochaine action »). Il porte le **trait oblique** à l'accent de la Signature 4, qui remplace le filet vertical devant un titre (ADR 0005). Il remplace `ChapterWidget` et son filet de 7 px, `MuseumHeading` hors de la visite spatiale, et les filets verticaux du tableau de bord.

- Le titre de la page est l'[En-tête de page](en-tete-de-page.md) sur le web, le chrome de l'Enveloppe dans l'app : le Titre de section vient dessous.
- Le titre d'un groupe de la [Barre latérale](barre-laterale.md) ou d'un groupe de [Menu](menu.md) n'en est pas un : ni trait, ni niveau de titre.
- Dans la visite spatiale du Musée, le Décor garde ses titres.
- La Gamme Publication a son propre Titre de section, avec sa Fiche (ADR 0012) ; le trait commun reste dans la Fondation [Signatures](../../socle/fondations/signatures.md).

## Anatomie

1. **Trait oblique** : un trait de 16 × 6 px, cisaillé de -24°, en aplat `accent`, centré sur la hauteur des capitales de la première ligne. Sa géométrie est celle de la Fondation Signatures (primitifs `dimension.band-marker-width`, `dimension.band-marker-height` et `number.band-marker-skew`), jamais redessinée. Écart de `space-12` avec le titre.
2. **Titre** : en Fjalla One (`font-display`), capitales par le style, interlettrage nul, en `text` ; sa taille dépend de la variante. Il passe à la ligne sous lui-même, jamais sous le trait.
3. **Complément** (facultatif) : à droite, aligné sur la première ligne, un compte de ce que contient la section (« 5 »), en Fjalla One avec `tnum`, à la taille du titre, en `text` (règle `aligned-figures`).
4. **Action** (facultative) : à droite, à la place du compte ou après lui, un [Lien](lien.md), un [Bouton](bouton.md) secondaire ou discret, ou le déclencheur d'un [Menu](menu.md) (« Gérer la Demo »). Jamais un Bouton principal.

## Variantes

| Variante | Où | Taille | Marges |
|---|---|---|---|
| D'écran (défaut) | dans le contenu d'un écran, entre des Cartes ou des listes | `font-size-title-2`, `line-height-title-2` | `space-32` au-dessus, `space-12` dessous ; aucune marge au-dessus en tête du contenu |
| De Carte | en tête d'une Carte | `font-size-title-3`, `line-height-title-3` | `space-12` dessous |

(à arbitrer : 22 px dans un écran et 17 px dans une Carte, les Titres 2 et 3 de la Fondation Typographie ; le prototype les fait égaux, autour de 20 px, hors de l'échelle.)

Le niveau du titre ne dépend pas de la variante : l'appelant le donne (`h2` sous l'En-tête de page, `h3` dans une Carte d'une section), sans sauter de niveau.

## États

Le Titre de section n'est pas interactif : il n'a qu'un état, le repos, mesuré ci-dessous sur ses deux fonds. Son action garde les états de son Composant.

## Comportement

- Le trait et le titre ne bougent jamais ; aucune entrée animée (`fade-in-on-entry`).
- Le titre passe à la ligne autant qu'il le faut, à toute taille de texte ; le compte et l'action restent alignés sur sa première ligne.
- En colonne étroite, l'action passe sous le titre, par la requête de conteneur de la Carte ou de la section.

## Rédaction

- **Règle** · Reflex · relecture : un titre de section nomme ce que la section contient, en un à trois mots, sans verbe (« Interlocuteurs », « Prochaine action »).
- **Règle** · Floor · lint `uppercase-in-source` : le titre s'écrit en casse normale dans la source ; le `toUpperCase()` de `ChapterWidget` disparaît au profit du style.
- **Règle** · Floor · relecture `colored-title-word` : aucun mot du titre mis en valeur par la couleur, la graisse ou un surlignage.
- **Règle** · Floor · relecture `spaced-capitals` : les capitales du titre gardent un interlettrage nul.
- **Règle** · Reflex · relecture : le compte se lit avec ce qu'il compte (« 5 actions ») par un texte masqué, sans l'écrire à l'écran.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.2, 9.1, 10.1.

- Un vrai titre : `h2` ou `h3` sur le web, `Semantics(header: true)` dans Flutter.
- Le trait oblique est décoratif : `aria-hidden="true"` (ou un pseudo-élément sans texte) sur le web, `ExcludeSemantics` dans Flutter (règle `decorative-not-hidden`). Il n'est jamais un caractère tapé dans le titre (« / », « — »).
- Le trait étant décoratif, il n'a pas de seuil de contraste (WCAG 1.4.11). Sous un Thème dont l'accent est pâle (« Jaune et ciel », « Deux couleurs claires »), il se voit à peine sur `surface` ; le titre porte seul le sens (à arbitrer : garder l'accent sous tout Thème, fidèle au Club et à la Signature, ou passer le trait au `chrome` quand l'accent ne tient pas 3:1 sur le fond ; proposition : garder l'accent, la règle de dérivation n'ayant qu'une source).
- Les capitales viennent du style : un lecteur d'écran lit le texte d'origine.

<!-- jetons:debut titre-de-section-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | repos, titre et compte d'écran | `background` | 4,5:1 | 15,57:1 | oui |
| `text` | repos, titre et compte de Carte | `surface` | 4,5:1 | 17,33:1 | oui |
<!-- jetons:fin -->

## À faire / À éviter

- **À faire** · Reflex · relecture : un trait oblique d'accent devant un titre de section, à la place du filet vertical.
- **À éviter** · Floor · lint `uppercase-in-source` : `title.toUpperCase()` dans le widget, comme `ChapterWidget` aujourd'hui.
- **À faire** · Floor · relecture `decorative-not-hidden` : masquer le trait aux technologies d'assistance.
- **À éviter** · Floor · relecture `bands-misused` : un groupe de bandes à la place du trait, ou sous le titre.
- **À faire** · Finish · relecture `heading-levels` : un `h2` sous l'En-tête de page, un `h3` dans une Carte de cette section.
- **À éviter** · Reflex · relecture : changer la couleur du trait pour dire un état (« En retard » en `error`) ; l'état passe par un Statut.

## Jetons consommés

<!-- jetons:debut titre-de-section-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `accent` | `#da1212` | le trait oblique |
| `text` | `#15191e` | le titre, le compte |
| `background` | `#eef1f4` | le fond d'un titre d'écran |
| `surface` | `#fcfdfe` | le fond d'un titre de Carte |
| `font-display` | `"Fjalla One", sans-serif` | le titre, le compte |
| `font-size-title-2` | 22 px | le titre d'écran |
| `line-height-title-2` | 28 px | le titre d'écran |
| `font-size-title-3` | 17 px | le titre de Carte |
| `line-height-title-3` | 22 px | le titre de Carte |
| `space-12` | 12 px | entre le trait et le titre, sous le titre |
| `space-32` | 32 px | au-dessus d'un titre d'écran |
<!-- jetons:fin -->

La géométrie du trait n'a pas de rôle de Gamme : elle se lit dans les primitifs du Socle, constantes Dart pour Flutter et source des jetons pour le web (Fondation Signatures).

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSSectionTitle` | un `Text` dans le style de titre du `TextTheme`, `Semantics(header: true)`, et le trait peint d'après les constantes de `webisport_design`, sous `ExcludeSemantics` | le code partagé des apps (`webisport/lib`), à la place de `core/widgets/chapter_widget.dart` et de `MuseumHeading` hors de la visite |
| React | `SectionTitle` | un `<h2>` ou `<h3>` (prop de niveau) et le trait en `<span aria-hidden="true">` ; aucune primitive de Base UI (ADR 0013) | Webigestion |
| PHP | `.ws-section-title` | le même HTML, le trait en pseudo-élément, à la place des filets verticaux du tableau de bord | `plugin-webisport` |

(à arbitrer : la géométrie du trait n'est exportée qu'en Dart ; le web n'a pas de variable `--ws-*` pour sa largeur, sa hauteur et son inclinaison, et devrait les écrire en dur, ce que `hardcoded-spacing` refuse. Proposition : ajouter ces trois primitifs aux sorties CSS des Outils.)
