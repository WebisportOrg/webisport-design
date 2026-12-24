---
nom: Liste de définitions
statut: Spécifiée
identifiant: [DefinitionList]
plateformes: [flutter, php, react]
theme: []
resume: Les données d'une fiche, en paires terme et valeur, une paire par ligne, séparées par un filet.
---

# Liste de définitions

## Usage

La Liste de définitions montre les données d'une fiche, une paire par donnée : l'identité d'un Club dans Webigestion (Identifiant, Nom d'usage, Ville, Site, Référent), le détail d'une inscription ou d'un paiement dans le tableau de bord, les informations d'un événement dans l'app.

- Elle se pose dans une [Carte](carte.md), sous un [Titre de section](titre-de-section.md), ou à même la page. La Liste ne porte pas de titre : plusieurs groupes de données font plusieurs Listes, chacune sous son Titre de section.
- Une valeur peut être un texte, un [Lien](lien.md) (un site, une adresse e-mail, un numéro de téléphone), un [Statut](statut.md) ou une [Étiquette](etiquette.md).
- Des données à comparer d'une fiche à l'autre vont dans une [Table](table.md). Une donnée à modifier sur place est un [Champ](champ.md), dans un formulaire.
- Les chiffres clés d'un écran vont dans une [Bande de chiffres](bande-de-chiffres.md), pas dans une Liste.

## Anatomie

1. **Liste** : un `<dl>` sur le web, une colonne de paires dans l'app. Aucun fond ni cadre propre : elle prend celui de son conteneur.
2. **Paire** : une ligne, séparée de la suivante par un filet de 1 px `line` ; pas de filet sous la dernière. Retrait vertical `space-12` au-dessus et au-dessous du texte ; la première paire n'en a pas au-dessus, ni la dernière au-dessous, quand la Liste ouvre ou ferme une Carte.
3. **Terme** (`<dt>`) : DM Sans, `text-muted`, `font-weight-regular`.
4. **Valeur** (`<dd>`) : DM Sans, `text`, `font-weight-regular` ; coupée aux mots longs (une adresse e-mail, une URL), jamais tronquée.

Le corps suit le Support : `font-size-body-dense` et `line-height-body-dense` (14 px) dans le tableau de bord et Webigestion, `font-size-body` et `line-height-body` (16 px) dans l'app. L'écart entre le terme et la valeur est `space-16`.

## Variantes

- **En ligne** (défaut) : le terme à gauche, la valeur à droite. La colonne des termes prend la largeur du plus long terme, au plus 40 % de la Liste ; au-delà, le terme passe à la ligne (arbitrage de Victor, #24 ; 40 % tient « Nom d'usage » et « Licenciés » dans une Carte de 280 px<!-- provenance:debut --> comme dans la capture A2<!-- provenance:fin -->, sans écraser les valeurs).
- **Empilée** : le terme au-dessus de sa valeur, avec un écart `space-4`. Elle s'applique d'elle-même quand la Liste dispose de moins de 480 px, par une requête de conteneur, pas d'écran, comme l'Avis : c'est le seuil de ce qui seulement s'empile (arbitrage de Victor, #24). Dans l'app, sur un téléphone, la Liste est en ligne tant qu'elle tient, empilée sous 320 dp.
- **Code** : une valeur qui est un code ou un numéro à lire caractère par caractère (identifiant d'un Club, numéro d'affiliation) passe en Fjalla One avec `tnum`<!-- provenance:debut -->, comme dans la capture A2<!-- provenance:fin --> (arbitrage de Victor, #24 ; ces codes ne s'alignent pas d'une ligne à l'autre, et la règle `aligned-figures` ne les exige pas ; Fjalla One les distingue du texte et rend les chiffres tabulaires). Pas de capitales forcées : le code s'écrit tel qu'il est.

<!-- exemple liste-de-definitions:en-ligne -->

<!-- exemple liste-de-definitions:empilee -->

<!-- exemple liste-de-definitions:app -->

## États

La Liste n'a pas d'état interactif. Ses valeurs gardent le leur : un Lien a son survol et son focus, un Statut son ton.

- **Valeur absente** : un tiret cadratin « — » en `text-muted`, lu « Non renseigné » par les technologies d'assistance (arbitrage de Victor, #24 ; le tiret garde la colonne lisible d'un coup d'œil ; seul, un lecteur d'écran le lit « tiret » ou le tait). Jamais une case vide, ni « N/A ».
- **Chargement** : la Liste prend un [Squelette](squelette.md) par valeur, les termes restent affichés.

<!-- exemple liste-de-definitions:chargement -->

## Comportement

Aucun : l'appelant fournit les paires et les met à jour. L'ordre des paires est celui de l'appelant, du plus utile au moins utile ; il ne change pas d'une fiche à l'autre du même genre.

Sous 200 % d'agrandissement du texte, la variante en ligne passe d'elle-même à l'empilée (requête de conteneur), et rien n'est tronqué.

## Rédaction

- **Règle** · Reflex · relecture : un terme est un nom court, sans deux-points final (« Téléphone », pas « Téléphone : »).
- **Règle** · Reflex · relecture : une valeur absente s'écrit « — », jamais « N/A », « null », « 0 » ni une case vide.
- **Règle** · Reflex · relecture : un terme reprend le vocabulaire du Support (« Référent », « Interlocuteur principal » dans Webigestion ; « Parent » dans un Club), jamais un nom de champ de la base.
- **Règle** · Floor · lint `uppercase-in-source` : un code s'écrit tel qu'il est dans la source ; aucune capitale n'est forcée par le code.
- **Règle** · Floor · lint `narrow-nbsp-unreplaced` : un nombre formaté (licenciés, montant) remplace U+202F par U+00A0.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 8.9, 9.3, 10.4, 10.11.

- **Nom et structure** : sur le web, un vrai `<dl>`, chaque paire dans un `<div>` (HTML permis), sans rôle ajouté : le lecteur d'écran annonce la liste, le terme puis la valeur. Dans l'app, chaque paire est fusionnée (`MergeSemantics`) pour être lue d'un seul tenant, « Ville, Valbourg (06) ».
- **Valeur absente** : le « — » est `aria-hidden="true"`, suivi d'un texte masqué visuellement « Non renseigné » (`Semantics(label: 'Non renseigné')` dans l'app).
- **Distinction** : le terme précède la valeur et en est séparé par sa place, pas seulement par sa couleur (WCAG 1.4.1).
- **Clavier** : la Liste n'est pas interactive ; seules ses valeurs interactives (Lien, Bouton) entrent dans l'ordre du Tab, dans l'ordre de lecture.
- **Agrandissement** : rien n'est tronqué à 200 %, et la variante empilée prend le relais sous la largeur minimale (WCAG 1.4.10).

<!-- jetons:debut liste-de-definitions-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | valeur, dans une Carte | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | terme, dans une Carte | `surface` | 4,5:1 | 6,19:1 | oui |
| `text` | valeur, à même la page | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | terme, à même la page | `background` | 4,5:1 | 5,56:1 | oui |
| `colored-text` | valeur en Lien, dans une Carte | `surface` | 4,5:1 | 7,98:1 | oui |
<!-- jetons:fin -->

Le filet `line` entre les paires est décoratif : il ne délimite aucun composant d'interface, et n'est pas tenu à 3:1.

## À faire / À éviter

- **À faire** · Reflex · relecture : un `<dl>` pour l'identité d'un Club, sous le Titre de section « Identité ».
- **À faire** · Reflex · relecture : la variante empilée dans une colonne étroite, par requête de conteneur.
- **À éviter** · Reflex · relecture `card-kit` : une Carte par donnée, ou une rangée de Cartes pour montrer les données d'une fiche.
- **À éviter** · Reflex · relecture `icon-on-tinted-disc` : une icône sur une pastille colorée devant chaque terme, comme `render_info_grid`.
- **À éviter** · Floor · lint `deprecated-element` : une classe `.webisport-info-grid` ou `.webisport-spec-list` recopiée.
- **À faire** · Floor · relecture `meaning-by-color-alone` : un état en valeur porté par un Statut, avec son icône et son libellé, jamais par la seule couleur du texte.

## Jetons consommés

<!-- jetons:debut liste-de-definitions-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `text` | `#15191e` | la valeur |
| `text-muted` | `#56616e` | le terme, le tiret d'une valeur absente |
| `line` | `#dde2e7` | le filet entre deux paires |
| `font-text` | `"DM Sans", sans-serif` | le terme et la valeur |
| `font-display` | `"Fjalla One", sans-serif` | la valeur de la variante code |
| `font-weight-regular` | 400 | le terme et la valeur |
| `font-size-body-dense` | 14 px | le corps, dans le tableau de bord et Webigestion |
| `line-height-body-dense` | 20 px | l'interligne, dans le tableau de bord et Webigestion |
| `font-size-body` | 16 px | le corps, dans l'app |
| `line-height-body` | 24 px | l'interligne, dans l'app |
| `space-4` | 4 px | l'écart entre terme et valeur, variante empilée |
| `space-12` | 12 px | le retrait vertical d'une paire |
| `space-16` | 16 px | l'écart entre terme et valeur, variante en ligne |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSDefinitionList` | une `Column` de paires `MergeSemantics`, en `Row` ou en `Column` selon un `LayoutBuilder` | code partagé des Applications, `webisport/lib/core/widgets/` (`webisport_design` ne livre aucun widget, ADR 0011) |
| PHP | `.ws-definition-list` | `<dl>` natif, requête de conteneur pour l'empilée | le plugin, tableau de bord |
| React | `DefinitionList` | `<dl>` natif, aucune primitive de Base UI (ADR 0013) | Webigestion (le paquet ne livre aucun Composant React) |

Les conventions communes (rayons, focus, typographie, espacements) sont celles de la Fiche [Bouton](bouton.md).

## Migration

La Liste de définitions remplace `render_spec_panel` et `render_info_grid` (par une méthode de rendu), et « Info List ». Les groupes de `render_spec_panel` deviennent plusieurs Listes, chacune sous son Titre de section.
