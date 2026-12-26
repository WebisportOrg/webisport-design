---
nom: Titre de section
statut: Spécifiée
identifiant: [SectionTitle]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: Le titre d'une section d'un écran ou d'une Carte, en capitales Fjalla One, précédé du trait oblique debout à la couleur du Club.
---

# Titre de section

## Usage

Le Titre de section nomme une partie d'un écran (« En retard », « Cette semaine ») ou d'une [Carte](carte.md) (« Interlocuteurs », « Prochaine action »). Il porte le **trait oblique** de la Signature 4 (ADR 0005).

- Le titre de la page est l'[En-tête de page](en-tete-de-page.md) sur le web, le chrome de l'Enveloppe dans l'app : le Titre de section vient dessous.
- Le titre d'un groupe de la [Barre latérale](barre-laterale.md) ou d'un groupe de [Menu](menu.md) n'en est pas un : ni trait, ni niveau de titre.
- Dans la visite spatiale du Musée, le Décor garde ses titres.
- La Gamme Publication a son propre Titre de section, avec sa Fiche (ADR 0012) ; le trait commun reste dans la Fondation [Signatures](../../socle/fondations/signatures.md).

## Anatomie

1. **Trait oblique** : un trait debout de 5 × 16 px, incliné de 18°, en aplat `theme-mark`, centré sur la hauteur des capitales de la première ligne. Sa géométrie est celle de la Fondation Signatures (rôles `band-marker-width`, `band-marker-height` et `band-marker-skew`), jamais redessinée. Écart de `space-8` avec le titre.
2. **Titre** : en Fjalla One (`font-display`), capitales par le style, interlettrage nul, en `text` ; sa taille dépend de la variante. Il passe à la ligne sous lui-même, jamais sous le trait.
3. **Complément** (facultatif) : à droite, aligné sur la première ligne, un compte de ce que contient la section (« 5 »), en Fjalla One avec `tnum`, à la taille du titre, en `text` (règle `aligned-figures`).
4. **Action** (facultative) : à droite, à la place du compte ou après lui. C'est un petit [Bouton](bouton.md) secondaire, compact sur le web (« Modifier »), un [Lien](lien.md) si elle mène ailleurs (« Voir tous les paiements »), ou le déclencheur d'un [Menu](menu.md) (« Gérer la Demo »). Jamais un Bouton principal. **Dans l'app**, ce qui mène à la suite de la section est « Voir plus », un Bouton secondaire de 48 px, sur la ligne du titre (#99) ; sur le web, c'est toujours un Lien.
5. **Numéro** (facultatif) : devant le trait, à `space-8`, le repère de l'étape, un disque de 28 px à `theme-tint` avec le numéro en `colored-text`, Fjalla One `font-size-label`. Seulement devant les sections d'un [Formulaire en sections](../modeles/formulaire-en-sections.md), où il répond à la liste des [Étapes](etapes.md).

<!-- exemple titre-de-section:ecran -->

<!-- exemple titre-de-section:actions -->

<!-- exemple titre-de-section:voir-plus -->

<!-- exemple titre-de-section:numero -->

## Variantes

| Variante | Où | Taille | Marges |
|---|---|---|---|
| D'écran (défaut) | dans le contenu d'un écran, entre des Cartes ou des listes | `font-size-title-2`, `line-height-title-2` | `space-32` au-dessus, `space-12` dessous ; aucune marge au-dessus en tête du contenu |
| De Carte | en tête d'une Carte | `font-size-title-3`, `line-height-title-3` | `space-12` dessous |

<!-- exemple titre-de-section:carte -->

Le titre fait 22 px dans un écran et 19 px dans une Carte, les Titres 2 et 3 de la Fondation Typographie : assez grand pour qu'on repère le bon bloc d'un coup d'œil.

Le niveau du titre ne dépend pas de la variante : l'appelant le donne (`h2` sous l'En-tête de page, `h3` dans une Carte d'une section), sans sauter de niveau.

## États

Le Titre de section n'est pas interactif : il n'a qu'un état, le repos, mesuré ci-dessous sur ses deux fonds. Son action garde les états de son Composant.

## Comportement

- Le trait et le titre ne bougent jamais ; aucune entrée en scène (`fade-in-on-entry`).
- Le titre passe à la ligne autant qu'il le faut, à toute taille de texte ; le compte et l'action restent alignés sur sa première ligne.
- En colonne étroite, l'action passe sous le titre, par la requête de conteneur de la Carte ou de la section. **« Voir plus », dans l'app, y reste** : le titre long passe à la ligne à côté de lui. Le Bouton se centre sur la première ligne du titre, sans la pousser.

<!-- exemple titre-de-section:app -->

## Rédaction

- **Règle** · Reflex · relecture : un titre de section nomme ce que la section contient, en un à trois mots, sans verbe (« Interlocuteurs », « Prochaine action »).
- **Règle** · Floor · lint `uppercase-in-source` : le titre s'écrit en casse normale dans la source ; les capitales viennent du style.
- **Règle** · Reflex · relecture `colored-title-word` : aucun mot du titre mis en valeur par la couleur, la graisse ou un surlignage.
- **Règle** · Floor · relecture `spaced-capitals` : les capitales du titre gardent un interlettrage nul.
- **Règle** · Reflex · relecture `button-label` : « Voir plus » s'écrit seul, et son nom accessible commence par lui puis reprend le titre (« Voir plus : Projets solidaires »).
- **Règle** · Reflex · relecture : le compte se lit avec ce qu'il compte (« 5 actions ») par un texte masqué, sans l'écrire à l'écran.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.2, 9.1, 10.1.

- Un vrai titre : `h2` ou `h3` sur le web, `Semantics(header: true)` dans Flutter.
- Le trait oblique est décoratif : `aria-hidden="true"` (ou un pseudo-élément sans texte) sur le web, `ExcludeSemantics` dans Flutter (règle `decorative-not-hidden`). Il n'est jamais un caractère tapé dans le titre (« / », « — »).
- Le trait étant décoratif, il n'a pas de seuil de contraste (WCAG 1.4.11). Il prend `theme-mark` : l'accent du Club, ou son chrome quand l'accent est quasi blanc, pour qu'un Club « Rouge foncé et blanc » voie son trait. Sous un accent clair sans être blanc (le jaune de « Jaune et ciel »), il reste pâle sur `surface` ; le titre porte seul le sens.
- Le numéro est décoratif : l'état et le rang de l'étape se lisent dans la liste des Étapes.
- Les capitales viennent du style : un lecteur d'écran lit le texte d'origine.

<!-- jetons:debut titre-de-section-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | repos, titre et compte d'écran | `background` | 4,5:1 | 15,57:1 | oui |
| `text` | repos, titre et compte de Carte | `surface` | 4,5:1 | 17,33:1 | oui |
| `colored-text` | repos, numéro | `theme-tint` | 4,5:1 | 6,61:1 | oui |
<!-- jetons:fin -->

## À faire / À éviter

- **À faire** · Reflex · relecture : un trait oblique debout, à `theme-mark`, devant un titre de section, à la place du filet vertical.
- **À éviter** · Floor · lint `uppercase-in-source` : `title.toUpperCase()` dans le widget, comme `ChapterWidget` aujourd'hui.
- **À faire** · Floor · relecture `decorative-not-hidden` : masquer le trait aux technologies d'assistance.
- **À éviter** · Reflex · relecture `bands-misused` : un groupe de bandes à la place du trait, ou sous le titre.
- **À éviter** · Reflex · relecture `button-or-link` : « Voir plus » en Bouton dans le tableau de bord ; c'est un Lien, qui nomme ce qu'il ouvre (« Voir tous les paiements »).
- **À faire** · Finish · relecture `heading-levels` : un `h2` sous l'En-tête de page, un `h3` dans une Carte de cette section.
- **À éviter** · Reflex · relecture `accent-is-rare` : le trait à `accent` sur un fond clair ; un accent quasi blanc y disparaît, `theme-mark` règle le cas.
- **À éviter** · Reflex · relecture : changer la couleur du trait pour dire un état (« En retard » en `error`) ; l'état passe par un Statut.

## Jetons consommés

<!-- jetons:debut titre-de-section-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `theme-mark` | `#da1212` | le trait oblique |
| `theme-tint` | `#e1e7ff` | le disque du numéro |
| `colored-text` | `#004aad` | le numéro |
| `text` | `#15191e` | le titre, le compte |
| `background` | `#eef1f4` | le fond d'un titre d'écran |
| `surface` | `#fcfdfe` | le fond d'un titre de Carte |
| `font-display` | `"Fjalla One", sans-serif` | le titre, le compte |
| `font-size-title-2` | 22 px | le titre d'écran |
| `line-height-title-2` | 28 px | le titre d'écran |
| `font-size-title-3` | 19 px | le titre de Carte |
| `line-height-title-3` | 24 px | le titre de Carte |
| `font-size-label` | 13 px | le numéro |
| `line-height-label` | 16 px | le numéro |
| `radius-full` | 9999 px | le disque du numéro |
| `band-marker-width` | 5 px | la largeur du trait |
| `band-marker-height` | 16 px | la hauteur du trait |
| `band-marker-skew` | -18 | l'inclinaison du trait, en degrés |
| `target-touch` | 48 px | la hauteur de « Voir plus », dans l'app |
| `space-8` | 8 px | entre le numéro, le trait et le titre |
| `space-12` | 12 px | sous le titre |
| `space-32` | 32 px | au-dessus d'un titre d'écran |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSSectionTitle` | un `Text` dans le style de titre du `TextTheme`, `Semantics(header: true)`, et le trait peint d'après les constantes de `webisport_design`, en `themeMark`, sous `ExcludeSemantics` | le code partagé des apps (`webisport/lib`) |
| React | `SectionTitle` | un `<h2>` ou `<h3>` (prop de niveau) et le trait en `<span aria-hidden="true">` ; aucune primitive de Base UI (ADR 0013) | Webigestion |
| PHP | `.ws-section-title` | le même HTML, le trait en pseudo-élément | `plugin-webisport` |

La géométrie du trait sort en trois rôles des Outils (arbitrage de Victor, #24 ; livrés avec #73) :

- **web** : `--ws-band-marker-width`, `--ws-band-marker-height` et `--ws-band-marker-skew` dans `outils.css`. L'inclinaison porte son unité (`-18deg`) et se pose telle quelle : `transform: skewX(var(--ws-band-marker-skew))`. Le pont Tailwind n'a pas de classe à leur nom : on les lit entre parenthèses (`w-(--ws-band-marker-width)`, `h-(--ws-band-marker-height)`, `skew-x-(--ws-band-marker-skew)`) ;
- **Flutter** : `WsTokens.bandMarkerWidth`, `WsTokens.bandMarkerHeight` et `WsTokens.bandMarkerSkew`, un nombre de degrés à convertir en radians.

## Migration

Le Titre de section remplace `ChapterWidget` (`core/widgets/chapter_widget.dart`) et son filet de 7 px, `MuseumHeading` hors de la visite spatiale, et les filets verticaux du tableau de bord : le trait oblique remplace le filet vertical devant un titre.

Disparaît à la migration : le `toUpperCase()` de `ChapterWidget`, au profit du style.
