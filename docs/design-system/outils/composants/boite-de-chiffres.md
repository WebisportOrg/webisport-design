---
nom: Boîte de chiffres
statut: Spécifiée
identifiant: [NumberBox]
plateformes: [flutter, php, react]
theme: [chrome]
resume: Le cadre qui porte un chiffre d'un match (score, date, heure) ou le seul chiffre qu'un écran met en avant, en Fjalla One à chiffres tabulaires ; le score porte l'ombre dure, comme les dates dans l'app, et le gagnant l'aplat de chrome.
---

# Boîte de chiffres

## Usage

La Boîte de chiffres porte **un chiffre d'un match** (le score, la date, l'heure, le jour) ou **le seul chiffre qu'un écran met en avant** (le total d'une commande, l'heure d'un rendez-vous). C'est la surface de l'ombre dure (Signature 2, ADR 0016) ; dans l'app, le [Sélecteur de jours](selecteur-de-jours.md) et les deux Boutons de réponse ([Bouton](bouton.md)) la portent aussi.

- **Elle ne filtre rien et ne mène nulle part** : c'est le rôle de la [Carte de chiffres](carte-de-chiffres.md).
- **Les chiffres clés d'un écran d'ensemble**, qui se comptent et se comparent, sont des Cartes de chiffres dans une [Bande de chiffres](bande-de-chiffres.md). Une Boîte n'entre pas dans une Bande.
- Un nombre dans une ligne de Table reste dans sa cellule, sans Boîte. Un petit nombre à côté d'un libellé de navigation est un [Compteur](compteur.md).
- Les écrans de match de l'app restent hors inventaire : ils posent des Boîtes selon cette Fiche. Les jours d'un mois, qui se pressent, sont le [Sélecteur de jours](selecteur-de-jours.md).

## Anatomie

1. **Cadre** : rayon `radius-control`, retrait `space-8` en haut et en bas, `space-12` sur les côtés. Son fond, son filet et son ombre dépendent de la variante.
2. **Chiffre** : Fjalla One (`font-display`), `tnum`, en `text`, sur une ligne, avec une unité courte au besoin (« 1 280 € », « 18 h 30 »). Sa taille dépend de l'emploi, ci-dessous.
3. **Libellé** (facultatif) : au-dessous, en DM Sans `font-size-body-dense` et `line-height-body-dense`, en `text-muted`, jamais tronqué (« Total de la commande »). Un score n'en a pas : les noms des équipes sont à côté.

Tout est centré dans la Boîte. Elle n'a ni pastille, ni icône, ni filet de couleur : ce sont les marques de la Carte de chiffres.

| Emploi | Taille du chiffre |
|---|---|
| le score ; le seul chiffre mis en avant | `font-size-title-1`, `line-height-title-1` |
| le numéro du jour, dans la date d'un match | `font-size-title-2`, `line-height-title-2` |
| l'heure sous la date | `font-size-title-3`, `line-height-title-3` |
| le jour de la semaine sous le numéro (« dim. ») ; la date et l'heure d'une vignette (« sam. 12 déc. », « 8 h ») | `font-size-label`, `line-height-label` |

La date d'un match est une seule Boîte : le numéro, le jour, l'heure, l'un sous l'autre.

<!-- exemple boite-de-chiffres:score -->

<!-- exemple boite-de-chiffres:mis-en-avant -->

<!-- exemple boite-de-chiffres:date -->

## Variantes

| Variante | Fond | Filet | Ombre dure | Pour |
|---|---|---|---|---|
| **Ombrée** | `surface` | 1 px `line` | oui | le score ; le seul chiffre mis en avant |
| **Date de l'app** | `background` dans une Carte ; `surface` sur l'image d'une vignette | aucun dans une Carte, 1 px `line` sur une image | oui | la date d'une carte de match ou d'événement, et celle d'une vignette de l'Accueil |
| **En aplat** | `background` dans une Carte, `surface` sur le fond de l'écran | aucun | non | la date et l'heure sur le web ; dans l'app, l'heure d'un match à venir, entre les deux équipes |
| **Au chrome** | `chrome`, contenu en `on-chrome` | aucun | comme la Boîte qu'elle distingue | le score gagnant, avec son ombre |

- **Dans l'app, l'ombre dure va sous le score et sous les dates** : c'est ce qu'on cherche des yeux dans une liste de matchs (ADR 0016, amendement, #99). Sur l'image d'une vignette, la date chevauche son bord bas de `space-24`.
- **Dans le tableau de bord et Webigestion**, une date ou une heure de match peut la porter aussi, hors d'une liste. Elle n'est jamais obligatoire.
- **Le seul chiffre mis en avant** : un par écran, jamais à côté d'une Bande de chiffres.
- La Boîte ne porte jamais le relief doux : les deux ombres ne se cumulent pas. Elle peut se poser dans une Carte, qui garde le sien.

Pas de ton d'état : le chiffre ne prend aucune Couleur de sujet. L'issue d'un match se dit en mots ou par un [Statut](statut.md) (« Terminé », « Forfait »).

<!-- exemple boite-de-chiffres:app -->

## États

La Boîte n'est pas interactive : ni survol, ni focus, ni appui, ni désactivé.

- **Chargement** : un [Squelette](squelette.md) de sa taille.
- **Score inconnu** : « – » dans la Boîte, lu « Score non renseigné », jamais « 0 ».
- **Match nul** : aucune Boîte au chrome, puisqu'aucune équipe ne gagne.

<!-- exemple boite-de-chiffres:etats -->

## Comportement

Aucun : l'appelant fournit le chiffre et dit s'il est mis en avant. Un score qui change se remplace d'un coup, sans défiler ni rebondir. La Boîte grandit avec le texte et ne tronque rien.

## Rédaction

- **Règle** · Reflex · relecture : un libellé tient en un à quatre mots, sans verbe ni deux-points (« Total de la commande »).
- **Règle** · Floor · lint `uppercase-in-source` : « dim. » et le libellé s'écrivent en casse normale dans la source.
- **Règle** · Floor · lint `narrow-nbsp-unreplaced` : un nombre formaté remplace U+202F par U+00A0 (« 1 280 € »).
- **Règle** · Floor · relecture `nothing-invented` : un chiffre est celui de la base, jamais une valeur d'exemple publiée.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.1, 3.2, 3.3, 10.4.

- **Nom** : un texte, sans rôle. Le score se lit d'un seul tenant avec les équipes (« FC Exemple 4, A.S. Port-Lavande 1 »), la date en entier (« Dimanche 20 décembre, 12 h 30 »). Ce texte est unique et masqué visuellement ; les Boîtes visibles sont masquées aux technologies d'assistance (`composed-accessible-name`). Dans l'app, `Semantics(label:)` et `ExcludeSemantics`.
- **Gagnant** : l'aplat de chrome n'est jamais seul à dire qui gagne ; les deux chiffres le disent (`meaning-by-color-alone`).
- **Ombre** : décorative, posée par le style, jamais par un élément du DOM (`decorative-not-hidden`).
- **Clavier** : aucune touche.

<!-- jetons:debut boite-de-chiffres-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | chiffre, ombrée | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | chiffre, en aplat dans une Carte | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | libellé | `surface` | 4,5:1 | 6,19:1 | oui |
| `on-chrome` | chiffre et libellé, au chrome | `chrome` | 4,5:1 | 8,13:1 | oui |
<!-- jetons:fin -->

L'ombre `shadow-hard` et le filet `line` sont décoratifs et ne sont pas tenus à 3:1 : la Boîte n'est pas un contrôle.

## À faire / À éviter

- **À faire** · Reflex · relecture `hard-shadow-misused` : dans l'app, l'ombre dure sous les deux Boîtes du score et sous la date de chaque carte.
- **À éviter** · Reflex · relecture `hard-shadow-misused` : l'ombre dure sous chaque date d'une liste du tableau de bord, ou sous une Carte.
- **À faire** · Reflex · relecture `aligned-figures` : le chiffre en Fjalla One avec `tnum`.
- **À éviter** · Reflex · relecture : une Boîte qui filtre une liste ou ouvre une page ; c'est une Carte de chiffres.
- **À éviter** · Floor · lint `gradient-or-glow` : une ombre floue sous le score.
- **À éviter** · Reflex · relecture `soft-relief-misused` : `shadow-soft` sous une Boîte, avec ou sans l'ombre dure.

## Jetons consommés

<!-- jetons:debut boite-de-chiffres-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond de la Boîte ombrée ; en aplat, sur le fond de l'écran ; la date d'une vignette |
| `background` | `#eef1f4` | le fond en aplat, et celui d'une date de l'app, dans une Carte |
| `line` | `#dde2e7` | le filet de la Boîte ombrée |
| `chrome` | `#004aad` | l'aplat du score gagnant |
| `on-chrome` | `#ffffff` | le contenu sur cet aplat |
| `text` | `#15191e` | le chiffre |
| `text-muted` | `#56616e` | le libellé |
| `shadow-hard` | `2px 3px 0 0 #aeb8c3` | l'ombre dure (Signature 2) |
| `radius-control` | 4 px | le rayon |
| `font-display` | `"Fjalla One", sans-serif` | le chiffre |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-size-title-1` | 30 px | le score, le seul chiffre mis en avant |
| `line-height-title-1` | 36 px | son interligne |
| `font-size-title-2` | 22 px | le numéro du jour d'un match |
| `line-height-title-2` | 28 px | son interligne |
| `font-size-title-3` | 19 px | l'heure |
| `line-height-title-3` | 24 px | son interligne |
| `font-size-label` | 13 px | le jour de la semaine ; la date d'une vignette |
| `line-height-label` | 16 px | son interligne |
| `font-size-body-dense` | 14 px | le libellé |
| `line-height-body-dense` | 20 px | son interligne |
| `space-4` | 4 px | le retrait vertical sur une vignette |
| `space-8` | 8 px | le retrait vertical |
| `space-12` | 12 px | le retrait horizontal |
| `space-24` | 24 px | ce que la date d'une vignette couvre de son image |
<!-- jetons:fin -->

La géométrie de l'ombre dure n'est pas redéfinie ici : elle est dans la Fondation [Signatures](../../socle/fondations/signatures.md).

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSNumberBox` | un `Container` à `BoxShadow` sans flou (`blurRadius: 0`) | code partagé des Applications, `webisport/lib/core/widgets/` (`webisport_design` ne livre aucun widget, ADR 0011) |
| PHP | `.ws-number-box`, modificateurs `--flat`, `--chrome` ; `--date` et `--thumbnail` n'existent que dans l'app | un `<div>` | le plugin, tableau de bord |
| React | `NumberBox` | un `<div>`, aucune primitive de Base UI (ADR 0013) | Webigestion (le paquet ne livre aucun Composant React) |

Les conventions communes (rayons, typographie, espacements) sont celles de la Fiche [Bouton](bouton.md).

## Migration

La Boîte de chiffres remplace `NumberSquare` et `LabelSquare` de l'app. Elle a perdu ses variantes Filtre et Lien, passées à la [Carte de chiffres](carte-de-chiffres.md). Les chiffres d'une Convocation (`convocation-detail-stat`) passent à la [Bande de chiffres](bande-de-chiffres.md).
