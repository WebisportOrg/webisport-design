---
nom: Bande de chiffres
statut: Spécifiée
identifiant: [NumberBand]
plateformes: [flutter, php, react]
theme: [chrome]
resume: La seule rangée de Boîtes de chiffres d'un écran, qui en porte les chiffres clés, et qui peut filtrer la liste qu'elle compte.
---

# Bande de chiffres

## Usage

La Bande de chiffres porte les chiffres clés d'un écran, dans une seule rangée de [Boîtes de chiffres](boite-de-chiffres.md) : c'est la règle `key-figures-band` de la direction des Outils (ADR 0005), qui remplace la rangée de cartes égales à icône sur pastille du gabarit Vuexy. Elle remplace `PresenceRow`, `render_stat_card` et `.webisport-stat-cards-row`, `memberships-stats-grid`, `partners-kpi-row` et `museum-stat-row`.

Elle a trois emplois :

- **Lecture** : les chiffres d'un écran, qui ne se cliquent pas (présents, en attente et absents d'une Convocation ; licences, matchs et buts à l'accueil du tableau de bord).
- **Filtre** : le nombre d'éléments par valeur d'un critère, au-dessus de la liste qu'il filtre ; chaque Boîte est un bouton bascule. C'est le haut du Modèle « Liste et sa fiche » : le nombre de Clubs par Étape au-dessus de la table des Clubs de Webigestion (capture R2), le nombre de licences par Statut dans le tableau de bord.
- **Accès** : les chiffres d'un écran d'accueil, chacun menant à la page de ce qu'il compte ; chaque Boîte est un lien (l'accueil du tableau de bord : inscriptions non démarrées, licenciés, comptes app, encaissé ; arbitrage de Victor, #45).

- Une seule Bande par écran. Un second groupe de chiffres appartient à un autre écran, ou à une [Table](table.md).
- Un filtre qui n'a pas de nombre à montrer (un sport, un Référent) est une [Liste de choix](liste-de-choix.md) de la [Barre de filtres](barre-de-filtres.md), ou une [Puce de filtre](puces-de-filtre.md).
- La Bande se pose sous l'[En-tête de page](en-tete-de-page.md), au-dessus de la Barre de filtres et de la liste.

## Anatomie

1. **Bande** : une rangée de Boîtes de même largeur, séparées par `space-12`, de la largeur du contenu, sans cadre ni fond propres : chaque Boîte porte son cadre et son ombre dure (arbitrage de Victor, #24 ; la Signature 2 met l'ombre sous chaque Boîte, et un cadre autour de Boîtes ombrées ferait une carte dans une carte).
2. **Boîtes** : de deux à huit, dans l'ordre du critère (l'ordre des Étapes, des Statuts), jamais trié par le chiffre (arbitrage de Victor, #24 ; huit couvre les huit Étapes de Webigestion ; au-delà, les chiffres ne se lisent plus d'un coup d'œil et vont dans une Table).
3. **Nom** : un nom accessible qui dit ce que la Bande compte (« Clubs par Étape ») ; il n'est pas affiché, l'En-tête de page le dit déjà. S'il ne le dit pas, un [Titre de section](titre-de-section.md) le précède.

**Icônes** : si une Boîte porte l'icône facultative de la [Boîte de chiffres](boite-de-chiffres.md), toutes celles de la Bande en portent une ; sinon, aucune (arbitrage de Victor, #46 ; une icône sur une Boîte et pas sur sa voisine les ferait lire comme deux rangs).

Dans l'app, une Bande de trois ou quatre Boîtes tient sur la largeur ; elle se centre sous un en-tête de match, comme `PresenceRow`.

## Variantes

- **Lecture** : des Boîtes simples ; l'une peut être mise en avant (aplat de chrome) si l'écran le justifie, une seule.
- **Filtre** : des Boîtes filtre ; aucune pressée au départ (la liste entière), au plus une pressée ensuite.
- **Accès** : des Boîtes lien, aucune pressée ni mise en avant.

Une Bande est d'un seul emploi : ses Boîtes se lisent toutes, filtrent toutes ou mènent toutes ailleurs. Chaque Boîte pressable porte son indication (« Filtrer », « Filtre actif », « Voir », Repères de clic, `click-cue`).

**Largeur étroite** : quand chaque Boîte ne peut plus tenir 96 px, la Bande passe à la ligne en une grille de deux, trois ou quatre colonnes de même largeur, par une requête de conteneur ; l'écart reste `space-12` (arbitrage de Victor, #24 ; la grille montre tous les chiffres, en un seul groupe, là où un défilement de côté en cacherait et obligerait à rendre la zone atteignable au clavier).

## États

La Bande n'a pas d'état propre ; ses Boîtes ont les leurs (repos, survol, pressée, focus, chargement : voir la [Boîte de chiffres](boite-de-chiffres.md)).

- **Chargement** : chaque Boîte montre un Squelette à la place de son chiffre ; la Bande garde sa place, pour que la liste ne saute pas à l'arrivée des chiffres.
- **Erreur** : si les chiffres ne se chargent pas, la Bande se retire et un [Avis](avis.md) d'erreur le dit au-dessus de la liste ; jamais des Boîtes à « 0 » qui mentiraient.
- **Filtre actif** : la Boîte pressée en aplat de chrome. Si un autre filtre de la Barre de filtres est actif, les chiffres comptent la liste filtrée par lui.

## Comportement

- **Filtre** : presser une Boîte filtre la liste sur sa valeur ; presser une autre Boîte déplace le filtre ; presser la Boîte pressée le retire. La liste se met à jour sur place ; le focus reste sur la Boîte.
- **Adresse** : le filtre de la Bande s'écrit dans l'URL de la page (paramètre de requête) sur le web, pour qu'un rechargement ou un lien partagé le garde.
- **Clavier** : chaque Boîte est dans l'ordre du Tab, de gauche à droite puis de haut en bas dans la grille étroite. Pas de navigation aux flèches : la Bande n'est pas un groupe de boutons radio, puisqu'aucune Boîte n'est pressée au départ et que le filtre se retire.
- **Annonce** : après un filtre, le nombre de résultats de la liste se dit dans une région `aria-live="polite"` de la liste (« 6 Clubs »), pas dans la Bande.

## Rédaction

- **Règle** · Reflex · relecture : le nom accessible de la Bande dit ce qu'elle compte et selon quoi (« Clubs par Étape », « Présences à la convocation »).
- **Règle** · Reflex · relecture : les libellés des Boîtes reprennent ceux du critère, dans son ordre, sans en inventer un regroupement (« Autres »).
- **Règle** · Floor · relecture `nothing-invented` : un chiffre de la Bande est celui de la liste, recalculé avec elle.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 3.3, 7.1, 7.3, 7.5, 9.3, 10.7, 12.8.

- **Lecture** : une liste `<ul>` nommée (`aria-label="Présences à la convocation"`), chaque Boîte dans un `<li>` : le lecteur d'écran annonce la liste et le nombre de chiffres, puis « 12 Présents ».
- **Accès** : la même liste `<ul>` nommée (« Chiffres de la saison »), chaque Boîte un `<a href>` dans son `<li>`.
- **Filtre** : un conteneur `role="group"` nommé (`aria-label="Filtrer par Étape"`), chaque Boîte un `<button aria-pressed>`. Dans l'app, `Semantics(container: true, label:)` autour des Boîtes.
- **Résultat** : le nombre d'éléments de la liste filtrée est annoncé par la région `aria-live` de la liste (WCAG 4.1.3, RGAA 7.5).
- **Ordre** : l'ordre du Tab suit l'ordre visuel, grille étroite comprise (RGAA 12.8).

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passe d'une Boîte filtre ou lien à l'autre |
| Entrée, Espace sur une Boîte filtre | presse la Boîte, ou retire le filtre si elle est pressée |
| Entrée sur une Boîte lien | suit le lien |

<!-- jetons:debut bande-de-chiffres-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | chiffre, repos | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | libellé, repos | `surface` | 4,5:1 | 6,19:1 | oui |
| `on-chrome` | Boîte pressée | `chrome` | 4,5:1 | 8,13:1 | oui |
| `colored-text` | indication d'une Boîte pressable | `surface` | 4,5:1 | 7,98:1 | oui |
| `chrome` | Boîte pressée, sur le fond de l'écran | `background` | 3:1 | 7,17:1 | oui |
<!-- jetons:fin -->

Les contrastes de chaque état de Boîte sont mesurés dans la Fiche [Boîte de chiffres](boite-de-chiffres.md) ; ceux-ci sont ceux de la Bande posée sur le fond de l'écran.

## À faire / À éviter

- **À faire** · Reflex · relecture `key-figures-band` : les chiffres clés de l'accueil du tableau de bord dans une seule Bande.
- **À faire** · Reflex · relecture : une Bande filtre au-dessus de la liste qu'elle compte, une seule Boîte pressée à la fois.
- **À éviter** · Reflex · relecture : une Bande dont une partie des Boîtes seulement porte une icône.
- **À éviter** · Floor · relecture `card-kit` : une rangée de cartes égales à icône au-dessus d'un titre et d'un chiffre, comme `.webisport-stat-cards-row`.
- **À éviter** · Floor · relecture `hard-shadow-misused` : une ombre sous la Bande entière, ou sous un cadre qui l'entoure.
- **À éviter** · Reflex · relecture : deux Bandes sur le même écran, ou une Bande qui mêle des emplois : des chiffres qui filtrent, d'autres qui mènent ailleurs ou qui se lisent seulement.
- **À éviter** · Floor · lint `deprecated-element` : `.webisport-stat-card` ou `memberships-stats-grid` gardés à côté de la Bande.

## Jetons consommés

<!-- jetons:debut bande-de-chiffres-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `space-12` | 12 px | l'écart entre deux Boîtes, en rangée et en grille |
| `space-16` | 16 px | l'écart entre la Bande et la Barre de filtres |
| `background` | `#eef1f4` | le fond de l'écran sous la Bande |
| `chrome` | `#004aad` | la Boîte pressée (par la Boîte de chiffres) |
| `on-chrome` | `#ffffff` | le texte de la Boîte pressée (par la Boîte de chiffres) |
| `shadow-hard` | `2px 3px 0 0 #aeb8c3` | l'ombre de chaque Boîte (par la Boîte de chiffres) |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSNumberBand` | une `Row` de `WSNumberBox` sous `Semantics(container: true)`, en `Wrap` sous la largeur minimale ; elle remplace `PresenceRow` | code partagé des Applications, `webisport/lib/core/widgets/` (`webisport_design` ne livre aucun widget, ADR 0011) |
| PHP | `.ws-number-band` | `<ul>` en lecture, `<ul>` de `<a href>` en accès, `<div role="group">` de `<button aria-pressed>` en filtre, grille CSS et requête de conteneur ; elle remplace `render_stat_card`, `.webisport-stat-cards-row`, `memberships-stats-grid`, `partners-kpi-row`, `museum-stat-row` | le plugin, tableau de bord |
| React | `NumberBand` | `<ul>` ou `<div role="group">` natifs ; ni `ToggleGroup` ni autre primitive de Base UI, puisque les Boîtes sont des boutons bascule indépendants dans l'ordre du Tab (ADR 0013) | Webigestion (le paquet ne livre aucun Composant React) |

Les conventions communes (rayons, focus, typographie, espacements) sont celles de la Fiche [Bouton](bouton.md).
