---
nom: Sélecteur de jours
statut: Spécifiée
identifiant: [DayPicker]
plateformes: [flutter]
theme: [chrome, dérivé]
resume: Deux rangées discrètes, un mois puis un jour, qui mènent une liste de matchs ou d'événements de l'app à une date ; les jours sans élément sont gris.
---

# Sélecteur de jours

## Usage

Le Sélecteur de jours choisit le jour qu'une liste de l'app montre : les matchs, les convocations, le calendrier. Il est en tête de ces trois écrans, au même dessin.

- **C'est un outil de navigation, il reste discret.** L'objet de l'écran est la liste. Des Puces de filtre de 48 px, essayées à sa place, prenaient le dessus sur elle (#99) : son dessin est donc plus petit que sa zone à toucher.
- Il ne restreint pas une liste par une valeur : ce sont les [Puces de filtre](puces-de-filtre.md). Il ne saisit pas une date dans un formulaire : c'est le [Champ](champ.md).
- Sur le web, un mois entier se montre dans le [Calendrier mensuel](calendrier-mensuel.md).
- La date d'un match dans sa carte est une [Boîte de chiffres](boite-de-chiffres.md), qui ne se presse pas.

## Anatomie

1. **Rangée des mois** : une pilule par mois de la saison, séparées de `space-8`, qui défile à l'horizontale jusqu'aux bords de l'écran.
2. **Mois** : dessin de 30 px de haut au moins, rayon `radius-full`, filet de 1 px `colored-text`, retrait horizontal `space-16` ; le nom du mois en Fjalla One, `font-size-label`, capitales par le style, en `colored-text`.
3. **Année** : avant le premier mois de chaque nouvelle année, son nombre en `text-muted`, Fjalla One `font-size-label`, puis l'icône `chevron_right` de 16 px. Ce n'est pas un bouton.
4. **Rangée des jours** : tous les jours du mois choisi, qui défile de même.
5. **Jour** : une boîte de 40 × 30 px au moins, rayon `radius-control`, **ombre dure** `shadow-hard` ; le numéro en Fjalla One avec `tnum`, `font-size-body`.
6. **Zone à toucher** : `target-touch` (48 × 48 px) autour de chaque dessin, sans rien dessiner de plus. Deux zones ne se recouvrent pas.

<!-- exemple selecteur-de-jours:app -->

## Variantes

Aucune : les trois écrans ont le même dessin. Ce que compte un jour (« match », « convocation », « événement ») ne change que son nom accessible.

## États

| État | Fond | Libellé | Contour |
|---|---|---|---|
| Mois, repos | aucun | `colored-text` | 1 px `colored-text` |
| Jour qui a un élément | `surface` | `colored-text` | aucun |
| Jour sans élément | `line` | `text-muted` | aucun |
| Choisi, mois ou jour | `chrome` | `on-chrome` | 1 px `chrome` |
| Appui | `theme-tint` | `colored-text` | inchangé |
| Focus | inchangé | inchangé | l'anneau double `focus` et `focus-backing`, autour de la zone à toucher |

- **Un jour sans élément n'est pas désactivé** : on peut le choisir, et la liste montre alors son [État vide](etat-vide.md) (« Aucun match ce jour-là »). Le gris aide à viser ; il n'est jamais seul à le dire, puisque le nom du jour le dit aussi.
- Tous les jours gardent l'ombre dure, le jour choisi compris.
- **Chargement** : les mois s'affichent, puis un [Squelette](squelette.md) à la place des jours, dont on ne sait pas encore lesquels ont un élément. Un jour n'est jamais gris par défaut.

<!-- exemple selecteur-de-jours:etats -->

## Comportement

- **Toucher un mois** le choisit, et choisit son premier jour qui a un élément ; à défaut, son premier jour. La rangée des jours revient à ce jour.
- **Toucher un jour** le choisit ; la liste change tout de suite.
- **À l'ouverture**, le jour choisi est aujourd'hui, ou le prochain qui a un élément. Chaque rangée défile pour le montrer, à `space-16` du bord.
- **Défilement** : à l'horizontale, du doigt, sans flèches. La dernière pilule coupée au bord dit qu'il y en a d'autres. Rien ne défile seul ensuite.
- **Mouvement** : le choix est instantané. Le défilement vers le jour choisi dure `duration-medium` ; sous le mouvement réduit, il est instantané.

## Rédaction

- **Règle** · Floor · lint `uppercase-in-source` : « Novembre » s'écrit en casse normale dans la source ; les capitales viennent du style.
- **Règle** · Reflex · relecture : un mois s'écrit en entier, jamais abrégé (« Janvier », pas « Janv. »).
- **Règle** · Reflex · relecture : le nom accessible d'un jour dit la date, puis ce qu'il contient (« Samedi 28 novembre, 3 matchs », « Lundi 30 novembre, aucun match »).

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 3.3, 7.1, 7.3, 10.4, 10.7, 11.9 ; pour la cible, le critère 2.5.8 de WCAG 2.2.

- **Rôle** : deux groupes nommés, « Mois » et « Jours de novembre » ; chaque mois et chaque jour est un bouton à l'état sélectionné (`Semantics(button: true, selected: …)`, `aria-pressed` dans l'exemple). L'année est un texte.
- **Nom** : un jour dit sa date en entier et ce qu'il contient, jamais « 28 » seul (`composed-accessible-name`).
- **Choisi** : l'aplat de chrome tranche en clarté, pas seulement en teinte, et l'état est dit au lecteur d'écran (`meaning-by-color-alone`).
- **Cible** : 48 × 48 px, plus grande que le dessin (`touch-target-too-small`).
- **Agrandissement** : les pilules et les boîtes grandissent avec leur texte, et les rangées défilent plus loin (`text-scaling-blocked`).
- **Clavier** : Tab va d'un bouton à l'autre, Entrée ou Espace le choisit ; la rangée défile jusqu'au bouton qui a le focus. L'ombre et le chevron sont décoratifs (`decorative-not-hidden`).

<!-- jetons:debut selecteur-de-jours-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `colored-text` | mois, libellé et filet | `background` | 4,5:1 | 7,17:1 | oui |
| `colored-text` | jour qui a un élément | `surface` | 4,5:1 | 7,98:1 | oui |
| `text-muted` | jour sans élément | `line` | 4,5:1 | 4,83:1 | oui |
| `on-chrome` | choisi | `chrome` | 4,5:1 | 8,13:1 | oui |
| `colored-text` | appui | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `text-muted` | année | `background` | 4,5:1 | 5,56:1 | oui |
| `focus` | focus | `background` | 3:1 | 15,57:1 | oui |
<!-- jetons:fin -->

Le fond d'un jour n'a pas de seuil contre l'écran : son numéro suffit à le lire et à le viser.

## À faire / À éviter

- **À faire** · Reflex · relecture `hard-shadow-misused` : l'ombre dure sous les jours, par `shadow-hard`.
- **À éviter** · Reflex · relecture `hard-shadow-misused` : l'ombre dure sous les mois.
- **À éviter** · Reflex · relecture : des mois en Puces de filtre de 48 px de haut, ou des jours en Boîtes de la taille d'une date de match.
- **À faire** · Floor · test `touch-target-too-small` : une zone de 48 × 48 px autour d'un dessin de 30 px.
- **À éviter** · Reflex · relecture : un jour vide désactivé, ou gris avant que ses éléments soient chargés.
- **À éviter** · Reflex · relecture `accent-is-rare` : le jour choisi à l'accent du Club ; il est au chrome.

## Jetons consommés

<!-- jetons:debut selecteur-de-jours-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `colored-text` | `#004aad` | le mois et son filet ; un jour qui a un élément |
| `surface` | `#fcfdfe` | le fond d'un jour qui a un élément |
| `line` | `#dde2e7` | le fond d'un jour sans élément |
| `text-muted` | `#56616e` | le numéro d'un jour sans élément, l'année |
| `chrome` | `#004aad` | le fond du mois et du jour choisis |
| `on-chrome` | `#ffffff` | leur libellé |
| `theme-tint` | `#e1e7ff` | l'appui |
| `background` | `#eef1f4` | le fond de l'écran, sous les rangées |
| `shadow-hard` | `2px 3px 0 0 #aeb8c3` | l'ombre dure des jours |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `font-display` | `"Fjalla One", sans-serif` | les mois, les jours, l'année |
| `font-size-label` | 13 px | le mois, l'année |
| `line-height-label` | 16 px | le mois, l'année |
| `font-size-body` | 16 px | le jour |
| `line-height-body` | 24 px | le jour |
| `radius-full` | 9999 px | le mois |
| `radius-control` | 4 px | le jour |
| `space-8` | 8 px | l'écart entre deux mois |
| `space-16` | 16 px | le retrait d'un mois, la marge de l'écran |
| `target-touch` | 48 px | la zone à toucher |
| `duration-medium` | 180 ms | le défilement vers le jour choisi |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSDayPicker`, avec les jours, le nombre d'éléments de chacun et le mot qui les compte | deux `SingleChildScrollView` horizontaux ; chaque bouton un `InkWell` de 48 × 48 dp autour de son dessin | le code partagé des Applications (`webisport/lib`) ; `webisport_design` ne livre aucun widget (ADR 0011) |

L'app est seule à l'employer : la Fiche existe parce qu'il porte une exception à `hard-shadow-misused` et aux hauteurs communes des contrôles (amendement de l'ADR 0012, #99).

## Migration

Il remplace `MonthsSelector`, `MonthButton`, `DaysSelector` et `DayButton` des écrans de match, `EventDaysSelector` du calendrier et le `DaysSelector` d'un achat de stage. Le gris des jours vides fonce, pour se lire, et la zone à toucher passe à 48 px.
