---
nom: Bande de chiffres
statut: Spécifiée
identifiant: [NumberBand]
plateformes: [flutter, php, react]
theme: [chrome, dérivé]
resume: La seule rangée de Cartes de chiffres d'un écran, égales entre elles, qu'on lit, qui filtre la liste qu'elle compte ou dont chaque Carte ouvre sa page.
---

# Bande de chiffres

## Usage

La Bande de chiffres porte les chiffres clés d'un écran d'ensemble, dans une rangée de [Cartes de chiffres](carte-de-chiffres.md) égales, une seule par écran : c'est la règle `key-figures-band` (ADR 0016).

Elle a trois emplois, un seul par Bande :

- **Lecture** : des chiffres qui ne se cliquent pas (présents, en attente et absents d'une Convocation ; cotisation, encaissé et programmé dans la fiche d'un licencié).
- **Accès** : chaque Carte ouvre la page de ce qu'elle compte (l'[Accueil](../modeles/accueil.md) du tableau de bord : licenciés, comptes app, encaissé, reste à encaisser ; arbitrage de Victor, #45).
- **Filtre** : le nombre d'éléments par valeur d'un critère, au-dessus de la liste qu'il filtre, en Cartes compactes (les Clubs par Étape dans Webigestion, les licences par Statut dans le tableau de bord).

- Un second groupe de chiffres appartient à un autre écran, ou à une [Table](table.md).
- Un filtre qui n'a pas de nombre à montrer (un sport, un Référent) est une [Liste de choix](liste-de-choix.md) de la [Barre de filtres](barre-de-filtres.md), ou une [Puce de filtre](puces-de-filtre.md).
- Les chiffres d'un match sont des [Boîtes de chiffres](boite-de-chiffres.md), hors de toute Bande.
- La Bande se pose sous l'[En-tête de page](en-tete-de-page.md) et l'[Avis](avis.md) qui presse, au-dessus de la Barre de filtres et de la liste. Dans une fiche en page, elle ouvre la colonne de droite.

## Anatomie

1. **Bande** : une grille de Cartes de même largeur et de même hauteur, séparées par `space-16`, sur la largeur du contenu, posée sur `background`, sans cadre ni fond propres : un cadre ferait une Carte dans une Carte (`card-kit`).
2. **Cartes** : de deux à six en Lecture et en Accès, de deux à huit en Filtre. Elles suivent l'ordre du sujet (ce qu'on a, puis ce qui reste) ou celui du critère (l'ordre des Étapes), jamais trié par le chiffre. Huit couvre les huit Étapes de Webigestion ; au-delà, les chiffres vont dans une Table (arbitrage de Victor, #24).
3. **Nom** : un nom accessible qui dit ce que la Bande compte (« Clubs par Étape »). Il n'est pas affiché quand l'En-tête de page le dit déjà ; sinon, un [Titre de section](titre-de-section.md) la précède.

Une Carte dont on n'a pas l'information ne s'affiche pas, et les autres prennent sa place. S'il n'en reste qu'une, la Bande disparaît, et le chiffre se dit dans le contenu.

## Variantes

| Variante | Cartes | Pressée |
|---|---|---|
| **Lecture** | avec pastille, filet du sujet, détail facultatif | aucune |
| **Accès** | les mêmes, avec « Voir » | aucune |
| **Filtre** | compactes, sans pastille ni détail, avec « Filtrer » | aucune au départ (la liste entière), puis une au plus, à la Teinte du Thème |

Aucune Carte n'est mise en avant : elles sont égales. Une Bande ne mêle pas ses emplois.

<!-- exemple bande-de-chiffres:acces -->

<!-- exemple bande-de-chiffres:lecture -->

<!-- exemple bande-de-chiffres:filtre -->

**Largeur** : c'est la place du contenu qui décide, pas celle de l'écran. La Bande passe sur plusieurs rangées par une requête de conteneur, quand une Carte tomberait sous 160 px, ou 120 px en Filtre. Le nombre de colonnes suit alors un diviseur du nombre de Cartes, pour des rangées pleines : six Cartes passent à trois colonnes puis à deux, huit à quatre puis à deux. Deux colonnes sont le minimum : sur un téléphone étroit, deux Cartes se partagent la largeur, même un peu sous 160 px ; il n'en reste qu'une par rangée que si un chiffre ou un libellé ne tient plus, le texte agrandi. Un nombre impair laisse sa dernière Carte à sa largeur, à gauche. L'écart reste `space-16`. Tous les chiffres restent visibles : jamais de défilement de côté (arbitrage de Victor, #24).

Sur un téléphone, dans l'app comme sur le web, les Cartes vont donc par deux. Sur un grand écran, six Cartes d'Accès demandent 1 040 px de contenu pour tenir sur une rangée ; avec moins, elles vont par trois.

<!-- exemple bande-de-chiffres:app -->

## États

La Bande n'a pas d'état propre ; ses Cartes ont les leurs (voir la [Carte de chiffres](carte-de-chiffres.md)).

- **Chargement** : chaque Carte montre un [Squelette](squelette.md) à la place de son chiffre ; la Bande garde sa place, pour que la suite ne saute pas.
- **Erreur** : si les chiffres ne se chargent pas, la Bande se retire et un [Avis](avis.md) d'erreur le dit à sa place ; jamais des Cartes à « 0 » qui mentiraient.
- **Filtre actif** : la Carte choisie à la Teinte du Thème, avec « Filtre actif ». Si un filtre de la Barre de filtres est actif aussi, les chiffres comptent la liste qu'il laisse.

<!-- exemple bande-de-chiffres:chargement -->

## Comportement

- **Filtre** : choisir une Carte filtre la liste sur sa valeur ; en choisir une autre déplace le filtre ; presser la Carte choisie le retire. La liste se met à jour sur place, et le focus reste sur la Carte.
- **Adresse** : le filtre s'écrit dans l'URL de la page, pour qu'un rechargement ou un lien partagé le garde.
- **Clavier** : chaque Carte pressable est dans l'ordre du Tab, de gauche à droite puis de haut en bas. Pas de navigation aux flèches : ce n'est pas un groupe de boutons radio, puisqu'aucune Carte n'est choisie au départ et que le filtre se retire.
- **Annonce** : après un filtre, le nombre de résultats se dit dans la région `role="status"` de la liste (« 6 Clubs »), pas dans la Bande.
- **Mouvement** : les Cartes sont là d'un coup, sans cascade, et leurs chiffres ne défilent pas (`fade-in-on-entry`).

## Rédaction

- **Règle** · Reflex · relecture : le nom accessible de la Bande dit ce qu'elle compte et selon quoi (« Clubs par Étape », « Présences à la convocation »).
- **Règle** · Reflex · relecture : les libellés d'une Bande qui filtre reprennent ceux du critère, dans son ordre, sans inventer de regroupement (« Autres »).
- **Règle** · Floor · relecture `nothing-invented` : un chiffre de la Bande est celui de la liste, recalculé avec elle.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 3.3, 7.1, 7.3, 7.5, 9.3, 10.7, 10.11, 12.8.

- **Lecture** : une liste `<ul>` nommée (`aria-label="Présences à la convocation"`), chaque Carte dans un `<li>` : le lecteur d'écran annonce la liste et le nombre de chiffres, puis « 12 Présents ».
- **Accès** : la même liste nommée (« Chiffres de la saison »), chaque Carte un `<a href>` dans son `<li>`.
- **Filtre** : un conteneur `role="group"` nommé (`aria-label="Filtrer par Étape"`), chaque Carte un `<button aria-pressed>`. Dans l'app, `Semantics(container: true, label:)` autour des Cartes.
- **Ordre** : l'ordre du Tab suit l'ordre visuel, sur une rangée comme sur plusieurs (RGAA 12.8).

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passe d'une Carte pressable à l'autre |
| Entrée | suit la Carte d'accès |
| Entrée, Espace | choisit la Carte qui filtre, ou retire le filtre |

<!-- jetons:debut bande-de-chiffres-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | repos, chiffre et libellé d'une Carte | `surface` | 4,5:1 | 17,33:1 | oui |
| `colored-text` | indication d'une Carte pressable | `surface` | 4,5:1 | 7,98:1 | oui |
| `colored-text` | Carte choisie | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `focus` | focus d'une Carte | `background` | 3:1 | 15,57:1 | oui |
<!-- jetons:fin -->

Les contrastes de chaque sujet et de chaque état sont dans la Fiche [Carte de chiffres](carte-de-chiffres.md).

## À faire / À éviter

- **À faire** · Reflex · relecture `key-figures-band` : les chiffres clés de l'Accueil dans une seule Bande, sans Carte vide.
- **À faire** · Reflex · relecture : une Bande compacte au-dessus de la liste qu'elle compte, une seule Carte choisie à la fois.
- **À éviter** · Reflex · relecture `card-kit` : une rangée de Cartes égales faites de simples arguments, une icône au-dessus d'un titre, sans chiffre.
- **À éviter** · Reflex · relecture `hard-shadow-misused` : l'ombre dure sous la rangée des chiffres clés.
- **À éviter** · Reflex · relecture : une Bande qui mêle des chiffres qui filtrent, d'autres qui mènent ailleurs et d'autres qu'on lit seulement.
- **À éviter** · Reflex · relecture `fade-in-on-entry` : des Cartes qui montent en cascade, ou un chiffre qui compte depuis zéro.
- **À éviter** · Floor · lint `deprecated-element` : `.webisport-stat-card` gardé à côté de la Bande.

## Jetons consommés

<!-- jetons:debut bande-de-chiffres-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `space-16` | 16 px | l'écart entre deux Cartes, en rangée et en grille |
| `space-24` | 24 px | l'écart entre la Bande et la suite de l'écran, sur le web |
| `background` | `#eef1f4` | le fond de l'écran sous la Bande |
<!-- jetons:fin -->

Les couleurs, le relief et la typographie sont ceux de la [Carte de chiffres](carte-de-chiffres.md). Dans l'app, l'écart avec la suite est `space-16`.

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSNumberBand` | des `WSNumberCard` de même largeur sous `Semantics(container: true)`, en rangées selon un `LayoutBuilder` | code partagé des Applications, `webisport/lib/core/widgets/` (`webisport_design` ne livre aucun widget, ADR 0011) |
| PHP | `.ws-number-band`, modificateur `--filter` | `<ul>` en lecture et en accès, `<div role="group">` de `<button aria-pressed>` en filtre, grille CSS et requête de conteneur | le plugin, tableau de bord |
| React | `NumberBand` | `<ul>` ou `<div role="group">` natifs ; ni `ToggleGroup` ni autre primitive de Base UI, puisque les Cartes sont des boutons bascule indépendants (ADR 0013) | Webigestion (le paquet ne livre aucun Composant React) |

Les conventions communes (rayons, focus, typographie, espacements) sont celles de la Fiche [Bouton](bouton.md).

## Migration

La Bande de chiffres remplace `PresenceRow` dans l'app, et `render_stat_card`, `.webisport-stat-cards-row`, `memberships-stats-grid`, `partners-kpi-row` et `museum-stat-row` dans le tableau de bord.
