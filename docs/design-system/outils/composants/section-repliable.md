---
nom: Section repliable
statut: Spécifiée
identifiant: [Disclosure]
plateformes: [flutter, php, react]
theme: []
resume: Un titre et un résumé d'une ligne qui se déplient sur un contenu secondaire, sur details et summary au web, ExpansionTile habillé dans l'app.
---

# Section repliable

## Usage

La Section repliable cache un contenu secondaire derrière un titre et un résumé d'une ligne, qu'on déplie quand on en a besoin : une fiche de préparation dans le fil d'un Club (capture A2), les versions d'une œuvre et le détail technique du Musée, les réglages avancés d'un formulaire, une question d'aide.

- Ce qu'il faut lire pour agir reste déplié, hors d'une Section repliable : une erreur, une Prochaine action, un champ obligatoire.
- Des contenus de même rang entre lesquels on passe sont des [Onglets](onglets.md).
- Un contenu qui s'ouvre par-dessus l'écran est une [Fenêtre](fenetre.md). Un message posé au-dessus d'un contenu est un [Avis](avis.md).
- Une Section repliable n'est pas un titre de page : un contenu qu'on doit pouvoir atteindre par les titres reste déplié, sous un [Titre de section](titre-de-section.md).

## Anatomie

1. **En-tête** (`<summary>`) : toute la rangée est la cible, de la hauteur d'un contrôle au moins (même hauteur que le [Bouton](bouton.md) : `control-height`, 40 px, sur le web ; `target-touch`, 48 px, dans l'app), retrait `space-12` à gauche et à droite, `space-8` en haut et en bas.
2. **Chevron** : en tête de l'en-tête, Material Symbols Rounded `chevron_right`, 20 px, `text-muted` ; il tourne d'un quart de tour vers le bas quand la Section est dépliée. En tête, comme le marqueur natif de `<details>`<!-- provenance:debut --> et la capture A2<!-- provenance:fin -->, plutôt qu'en fin de rangée comme l'`ExpansionTile` de Material.
3. **Titre** : DM Sans `font-size-body-dense` (14 px) sur le web, `font-size-body` (16 px) dans l'app, `font-weight-semibold`, `text`, sur une ou deux lignes.
4. **Résumé** : une ligne sous le titre, `font-weight-regular`, `text-muted`, même taille que le titre, tronquée par des points de suspension au-delà d'une ligne ; il dit ce qu'il y a dedans ou d'où cela vient (« Agent de Farid, 14 déc., interne »). Facultatif.
5. **Contenu** : sous l'en-tête, aligné sur le titre (décalé de la largeur du chevron et de son écart `space-8`), retrait `space-12` en bas.

<!-- exemple section-repliable:encadree -->

## Variantes

- **Encadrée** (défaut) : le cadre d'une [Carte](carte.md), `surface`, relief `shadow-soft`, rayon `radius-card`, sans filet (#73) ; pour une Section posée à même la page, ou dans un Fil daté posé à même la page (capture A2). En contraste forcé, elle reçoit un filet de 1 px, comme la Carte.
- **Simple** : sans cadre, fond ni relief, dans une Carte (Fil daté d'une Carte compris) ou un formulaire, pour ne pas faire une carte dans une carte. Plusieurs Sections simples empilées sont séparées par un filet `line`.

Le **résumé** reste affiché quand la Section est dépliée (arbitrage de Victor, #24 ; il porte souvent l'auteur et la date, qui servent encore une fois le contenu ouvert).

Pas d'accordéon exclusif en v1 : ouvrir une Section ne ferme pas sa voisine, et l'attribut `name` de `<details>` ne s'emploie pas (arbitrage de Victor, #24 ; fermer une Section que la personne n'a pas touchée déplace le contenu sous ses yeux ; un accordéon exclusif reste possible si un écran le demande).

<!-- exemple section-repliable:simple -->

## États

| État | Rendu |
|---|---|
| Repliée, repos | le cadre ou le fond de son conteneur ; chevron vers la droite |
| Survol | fond de l'en-tête `background` ; le contenu ne change pas |
| Focus | anneau double `focus` et `focus-backing` autour de l'en-tête, instantané, à l'intérieur du cadre arrondi |
| Appui | comme le survol ; pas d'ondulation de Material dans l'app (`splashFactory: NoSplash.splashFactory`) |
| Dépliée | chevron vers le bas, le contenu affiché sous l'en-tête |
| Désactivée | aucune : une Section dont le contenu est vide ne s'affiche pas |

Le contenu déplié n'a pas d'état propre : ses Composants ont les leurs.

<!-- exemple section-repliable:etats -->

<!-- exemple section-repliable:app -->

## Comportement

- **Ouverture** : un clic ou un toucher sur toute la rangée de l'en-tête, Entrée ou Espace au clavier. L'état se garde tant que l'écran reste ouvert ; il ne s'enregistre pas.
- **Ouverte d'office** : une Section s'ouvre seule au chargement quand son contenu porte une erreur de formulaire ; c'est le seul cas.
- **Recherche dans la page** : sur le web, `<details>` s'ouvre de lui-même quand la recherche du navigateur trouve un mot de son contenu.
- **Mouvement** : le contenu paraît d'un coup, sans dépliement animé de sa hauteur (`transition-properties`). Le chevron tourne par une transformation en `duration-fast`, courbe `easing-enter` à l'ouverture et `easing-exit` à la fermeture ; sous le mouvement réduit, il tourne d'un coup. Dans l'app, l'`ExpansionTile` prend `expansionAnimationStyle: AnimationStyle.noAnimation`.

## Rédaction

- **Règle** · Reflex · relecture : le titre nomme le contenu par un nom (« Préparation : rendez-vous du 17 décembre », « Réglages avancés »), jamais « Voir plus » ni « Détails » seul.
- **Règle** · Reflex · relecture : le résumé tient sur une ligne et dit ce qu'il y a dedans ou d'où cela vient, sans répéter le titre.
- **Règle** · Reflex · relecture `template-arrow` : ni flèche ni « ▸ » tapés dans le titre : le chevron est une icône du Composant.
- **Règle** · Floor · lint `uppercase-in-source` : le titre s'écrit en casse normale ; une Section repliable n'est pas en capitales.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 7.1, 7.3, 10.7, 10.13, 12.8.

- **Nom et rôle** : sur le web, `<details>` et `<summary>` natifs. Le `<summary>` est annoncé comme un bouton, développé ou réduit, nommé par son texte : le titre puis le résumé. Aucun ARIA ajouté : `aria-expanded` sur un `<summary>` ferait double emploi.
- **Titre** : pas d'élément de titre (`<h3>`) dans le `<summary>`, dont le rôle de bouton efface celui du titre pour certains lecteurs d'écran ; une Section repliable n'entre pas dans le plan des titres.
- **Chevron** : décoratif (`aria-hidden="true"`), l'état est annoncé par le rôle ; à l'écran, il est doublé par le contenu qui paraît. Le marqueur natif est retiré (`list-style: none`, `::-webkit-details-marker`) au profit du chevron de Material Symbols.
- **App** : l'`ExpansionTile` annonce son état (« développé », « réduit ») ; le résumé est son `subtitle`, lu avec le titre.
- **Contenu caché** : replié, le contenu n'est ni lu ni atteint au clavier ; déplié, il suit l'en-tête dans l'ordre du Tab (RGAA 10.13).

| Touche | Effet |
|---|---|
| Tab | atteint l'en-tête, puis le contenu s'il est déplié |
| Entrée, Espace | déplie ou replie la Section |

<!-- jetons:debut section-repliable-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | titre, repos | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | résumé, repos | `surface` | 4,5:1 | 6,19:1 | oui |
| `text-muted` | chevron, repos | `surface` | 3:1 | 6,19:1 | oui |
| `text` | titre, survol | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | résumé, survol | `background` | 4,5:1 | 5,56:1 | oui |
| `text-muted` | chevron, survol | `background` | 3:1 | 5,56:1 | oui |
| `focus` | anneau de focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Le relief du cadre est décoratif : la cible est l'en-tête, nommée et annoncée, et le chevron en tient lieu de signe à 3:1.

## À faire / À éviter

- **À faire** · Reflex · relecture : `<details>` et `<summary>` natifs, avec un titre et un résumé d'une ligne.
- **À faire** · Reflex · relecture : la variante simple dans une Carte, l'encadrée à même la page.
- **À faire** · Floor · relecture `reduced-motion-ignored` : un chevron qui tourne d'un coup sous le mouvement réduit.
- **À éviter** · Reflex · relecture `transition-properties` : une animation de la hauteur du contenu à l'ouverture.
- **À éviter** · Reflex · relecture : une erreur, ou ce qu'il faut faire maintenant, caché dans une Section repliée.
- **À éviter** · Reflex · relecture `card-kit` : une Section encadrée dans une Carte.

## Jetons consommés

<!-- jetons:debut section-repliable-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond de la variante encadrée |
| `background` | `#eef1f4` | le fond de l'en-tête au survol |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief de la variante encadrée |
| `line` | `#dde2e7` | le filet entre Sections simples |
| `text` | `#15191e` | le titre |
| `text-muted` | `#56616e` | le résumé, le chevron |
| `radius-card` | 8 px | le rayon de la variante encadrée |
| `font-text` | `"DM Sans", sans-serif` | le titre et le résumé |
| `font-weight-semibold` | 600 | le titre |
| `font-weight-regular` | 400 | le résumé |
| `font-size-body-dense` | 14 px | le titre et le résumé sur le web |
| `line-height-body-dense` | 20 px | leur interligne sur le web |
| `font-size-body` | 16 px | le titre et le résumé dans l'app |
| `line-height-body` | 24 px | leur interligne dans l'app |
| `space-8` | 8 px | le retrait vertical de l'en-tête, l'écart du chevron |
| `space-12` | 12 px | le retrait horizontal, le retrait sous le contenu |
| `control-height` | 40 px | la hauteur minimale de l'en-tête sur le web |
| `target-touch` | 48 px | la hauteur minimale de l'en-tête dans l'app |
| `target-pointer` | 24 px | la cible minimale sur le web |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
| `duration-fast` | 100 ms | la rotation du chevron |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | la rotation à l'ouverture |
| `easing-exit` | `cubic-bezier(0.4, 0, 1, 1)` | la rotation à la fermeture |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSDisclosure` | l'`ExpansionTile` de Material habillé : `controlAffinity: ListTileControlAffinity.leading`, `shape` et `collapsedShape` au rayon `radius-card` et sans filet, dans un `DecoratedBox` qui porte `WsTokens.shadowSoft` (variante encadrée), `subtitle` pour le résumé, `minTileHeight` à `target-touch`, `expansionAnimationStyle: AnimationStyle.noAnimation` | code partagé des Applications, `webisport/lib/core/widgets/` (`webisport_design` ne livre aucun widget, ADR 0011) |
| PHP | `.ws-disclosure` | `<details>` et `<summary>` natifs | le plugin, tableau de bord |
| React | `Disclosure` | `<details>` et `<summary>` natifs, aucune primitive de Base UI (ADR 0013, qui cite la Section repliable parmi ce que le natif tient déjà) | Webigestion (le paquet ne livre aucun Composant React) |

Les conventions communes (rayons, focus, typographie, espacements) sont celles de la Fiche [Bouton](bouton.md).

## Migration

La Section repliable remplace les `<details>` bruts et `museum-disclosure` du tableau de bord, et les `ExpansionTile` bruts de l'app.
