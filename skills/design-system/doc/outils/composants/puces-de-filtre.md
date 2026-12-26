---
nom: Puces de filtre
statut: Spécifiée
identifiant: [FilterChips]
plateformes: [flutter, php, react]
theme: [chrome]
resume: Un groupe de boutons bascule qui restreint une liste à une ou plusieurs valeurs d'un même filtre, la valeur choisie en aplat de chrome.
---

# Puces de filtre

## Usage

Les Puces de filtre restreignent une liste par les valeurs d'un seul filtre, toutes visibles d'un coup : les licences payées ou en cours, les secteurs des partenaires, les statuts des inscriptions. On les bascule souvent, d'un doigt ou d'un clic.

- Peu de valeurs, au plus six (arbitrage de Victor, #24 ; six Puces tiennent sur une ligne de téléphone et restent courtes au clavier, où chaque Puce est un arrêt de tabulation) ; au-delà, une [Liste de choix](liste-de-choix.md) pour une valeur, un [Choix multiple](choix-multiple.md) pour plusieurs.
- Elles filtrent ce qui est affiché. Un choix qui s'enregistre dans un formulaire (une réponse dans la contribution au Musée) est un [Choix unique](choix-unique.md) ou une [Case à cocher](case-a-cocher.md), pas une Puce.
- Dans le web, elles vivent dans la [Barre de filtres](barre-de-filtres.md), un seul groupe par Barre : les autres filtres à plusieurs valeurs y prennent un Choix multiple ; dans l'app, au-dessus de la liste qu'elles filtrent.
- Une Puce ne dit pas un état (c'est un [Statut](statut.md)) et ne classe pas (c'est une [Étiquette](etiquette.md)) : elle se presse.
- Les chiffres clés qui filtrent une liste sont une [Bande de chiffres](bande-de-chiffres.md), pas des Puces portant un compte.

## Anatomie

1. **Groupe** : une rangée de Puces, nommée par un libellé visible (« Statut ») ou par le titre de la liste qu'elle filtre, séparées de `space-8`.
2. **Puce** : un bouton bascule à rayon `radius-control`, de la hauteur du Bouton (`control-height`, 40 px, sur le web ; `control-height-compact`, 32 px, en compact dans la Barre de filtres ; `target-touch`, 48 px, dans l'app : voir [Bouton](bouton.md)), retrait horizontal `space-12`.
3. **Libellé** : DM Sans (`font-text`), `font-size-body-dense` et `line-height-body-dense`, `font-weight-semibold`, en casse normale (le libellé d'un contrôle, arbitrage de Victor, #24).
4. **Coche** : l'icône `check` de Material Symbols Rounded, devant le libellé, sur une Puce choisie seulement. Une Puce qui a sa propre icône (au contour) la cède à la coche une fois choisie.
5. **Compte** (facultatif) : le nombre de lignes de la valeur, après le libellé, en Fjalla One avec `tnum`, à la taille du libellé (« En cours 3 »).
6. **Retrait** (variante retirable) : un bouton `close` à droite du libellé.

<!-- exemple puces-de-filtre:choix-unique -->

<!-- exemple puces-de-filtre:icone -->

<!-- exemple puces-de-filtre:compacte -->

## Variantes

- **Choix unique** : une seule valeur à la fois. La première Puce est « Tous » ou « Toutes », choisie par défaut ; choisir une valeur retire la précédente ; presser la Puce choisie la laisse choisie.
- **Choix multiple** : plusieurs valeurs à la fois, sans Puce « Tous » : aucune Puce choisie veut dire toutes les valeurs. Presser une Puce choisie la retire.
- **Retirable** : une valeur déjà choisie ailleurs (les Filtres actifs de la Barre de filtres, choisis dans un Choix multiple) ou saisie (des codes postaux), qu'on retire par son bouton `close`. Elle n'est pas un bouton bascule : elle a un fond `surface` et un filet `field-border`, et seul son bouton de retrait est interactif.

<!-- exemple puces-de-filtre:choix-multiple -->

<!-- exemple puces-de-filtre:retirable -->

Dans l'app, un groupe plus large que l'écran défile à l'horizontale sur une ligne, la dernière Puce coupée au bord pour dire qu'il y en a d'autres. Sur le web, les Puces passent à la ligne.

<!-- exemple puces-de-filtre:app -->

## États

| État | Fond | Libellé | Contour | Repère sans la couleur |
|---|---|---|---|---|
| Non choisie, repos | `surface` | `text` | 1 px `field-border` | — |
| Non choisie, survol (web) | `background` | `text` | 1 px `text` | — |
| Non choisie, appui | `background` | `text` | 1 px `text` | — |
| Choisie | `chrome` | `on-chrome` | 1 px `chrome` | la coche `check` devant le libellé |
| Choisie, survol (web) | `chrome` | `on-chrome`, souligné | 1 px `chrome` | la coche |
| Focus | inchangé | inchangé | inchangé | anneau double `focus` et `focus-backing`, instantané |
| Désactivée | `background` | `text-muted` | 1 px tireté `field-border` | le tireté |

<!-- exemple puces-de-filtre:etats -->

Une valeur sans ligne n'est pas désactivée : elle reste pressable et mène à l'[État vide](etat-vide.md), ou disparaît du groupe si elle n'a jamais de ligne (« Payées » et « En cours » ne se montrent que si l'on a des unes et des autres). Le désactivé suit la Fondation [Couleur](../../socle/fondations/couleur.md) : jamais d'opacité globale.

## Comportement

- **Pointeur et toucher** : un clic ou un toucher bascule la Puce ; la liste se filtre tout de suite, sans bouton « Appliquer ». Dans l'app, la cible fait `target-touch` (48 × 48 dp) ; sur le web, au moins `target-pointer`.
- **Clavier** : chaque Puce est un arrêt de tabulation ; Entrée ou Espace la bascule. Le focus reste sur la Puce pressée.
- **Retirable** : retirer une Puce donne le focus à la Puce suivante du groupe, ou, s'il n'y en a plus, au contrôle d'où venait la valeur.
- **Dans l'URL** (web) : la valeur choisie est un paramètre de l'URL, comme les autres filtres de la Barre.
- **Annonce** : le nombre de résultats est annoncé par la zone `role="status"` de la [Table](table.md) ou de la liste de l'app (`SemanticsService.announce`).
- **Mouvement** : le passage au choisi est instantané, sans fondu de fond. Le défilement d'un groupe de l'app ne bouge jamais seul.

## Rédaction

- **Règle** · Reflex · relecture : le libellé d'une Puce est la valeur filtrée, un ou deux mots (« Payées », « En cours »), sans verbe ni « Filtrer par ».
- **Règle** · Reflex · relecture : la Puce par défaut d'un choix unique dit « Tous » ou « Toutes », accordée au nom des fiches filtrées.
- **Règle** · Floor · lint `uppercase-in-source` : le libellé s'écrit en casse normale, et reste en casse normale à l'écran.
- **Règle** · Reflex · relecture : le bouton de retrait d'une Puce retirable se nomme par la valeur (« Retirer le filtre Football »).
- **Règle** · Reflex · lint `context-vocabulary` : une valeur prend le mot de `webisport-context/GLOSSARY.md` (« Plateau », pas « site »).

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 3.3 (couleur et contrastes), 7.1, 7.3 (scripts et clavier), 7.5 (messages de statut), 10.7 (focus visible), 11.2 (étiquettes), 11.5 (regroupement), 11.9 (intitulé des boutons) ; pour les cibles, le critère 2.5.8 de WCAG 2.2.

- **Rôle** : chaque Puce est un bouton bascule, `<button type="button" aria-pressed="true|false">`, comme une Carte de chiffres qui filtre (Modèle [Liste et sa fiche](../modeles/liste-et-sa-fiche.md)). En choix unique aussi : le lecteur d'écran dit « Payées, bouton bascule, activé ». Dans Flutter, `Semantics(button: true, toggled: …)`, que `FilterChip` et `ChoiceChip` donnent déjà.
- **Groupe** : `role="group"`, nommé par le libellé visible (`aria-labelledby`) ; dans Flutter, un `Semantics(container: true, label: …)`.
- **Choisie sans la couleur** : la coche `check` et `aria-pressed` disent le choix ; le passage du `surface` au `chrome` le double à l'œil (`meaning-by-color-alone`). La coche est décorative (`aria-hidden="true"`).
- **Retirable** : seul le bouton `close` est interactif, nommé « Retirer le filtre Football » (`icon-button-without-name`) ; le libellé est du texte.
- **Agrandissement** : à 200 %, les Puces passent à la ligne sur le web ; dans l'app, le groupe défile et chaque Puce grandit avec son texte, jamais tronquée.

| Touche | Effet |
|---|---|
| Tab, Maj+Tab | passe d'une Puce à l'autre, puis sort du groupe |
| Entrée, Espace | bascule la Puce ; sur un bouton de retrait, retire la valeur |

<!-- jetons:debut puces-de-filtre-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | non choisie, repos | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | non choisie, survol et appui | `background` | 4,5:1 | 15,57:1 | oui |
| `field-border` | non choisie, contour | `surface` | 3:1 | 3,59:1 | oui |
| `field-border` | non choisie, contour, sur le fond de l'écran | `background` | 3:1 | 3,23:1 | oui |
| `on-chrome` | choisie | `chrome` | 4,5:1 | 8,13:1 | oui |
| `chrome` | choisie, limite de la Puce | `surface` | 3:1 | 7,98:1 | oui |
| `chrome` | choisie, limite de la Puce, sur le fond de l'écran | `background` | 3:1 | 7,17:1 | oui |
| `text-muted` | désactivée | `background` | 4,5:1 | 5,56:1 | oui |
| `focus` | focus | `background` | 3:1 | 15,57:1 | oui |
| `focus-backing` | focus, choisie | `chrome` | 3:1 | 8,13:1 | oui |
<!-- jetons:fin -->

Le texte d'une Puce désactivée est exempt de contraste (WCAG 1.4.3) ; il tient pourtant 4,5:1, et le tireté le distingue sans la couleur. La paire `on-chrome` sur `chrome` tient par construction sous tout Thème : la règle de dérivation pose sur le chrome l'encre qui contraste le plus (ADR 0004). Le passage au lecteur d'écran (TalkBack ou VoiceOver dans l'app, NVDA sur le web) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : poser « Toutes » en première Puce d'un choix unique, choisie par défaut.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : une Puce choisie qui ne se distingue que par sa couleur, sans coche ni `aria-pressed`.
- **À faire** · Floor · test `touch-target-too-small` : une Puce de l'app de 48 × 48 dp au moins, par son dessin ou sa zone de toucher.
- **À éviter** · Reflex · relecture : colorer une Puce choisie à l'accent du Thème ou à la couleur d'un secteur ; elle prend l'aplat de `chrome`.
- **À faire** · Reflex · relecture : passer à une Liste de choix ou à un Choix multiple au-delà de six valeurs.
- **À éviter** · Reflex · relecture `card-kit` : des Puces faites d'une icône au-dessus d'un libellé, rangées comme des cartes égales.

## Jetons consommés

<!-- jetons:debut puces-de-filtre-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond d'une Puce non choisie, d'une Puce retirable |
| `background` | `#eef1f4` | le fond au survol et à l'appui, le fond désactivé |
| `text` | `#15191e` | le libellé non choisi, le contour au survol |
| `text-muted` | `#56616e` | le libellé désactivé |
| `field-border` | `#7a8796` | le contour non choisi, le tireté désactivé |
| `chrome` | `#004aad` | le fond et le contour d'une Puce choisie |
| `on-chrome` | `#ffffff` | le libellé et la coche d'une Puce choisie |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-display` | `"Fjalla One", sans-serif` | le compte, avec `tnum` |
| `font-size-body-dense` | 14 px | le libellé et le compte |
| `line-height-body-dense` | 20 px | le libellé et le compte |
| `font-weight-semibold` | 600 | le libellé |
| `space-4` | 4 px | l'écart entre la coche, le libellé, le compte et le retrait |
| `space-8` | 8 px | l'écart entre deux Puces |
| `space-12` | 12 px | le retrait horizontal d'une Puce |
| `radius-control` | 4 px | la forme d'une Puce |
| `control-height` | 40 px | la hauteur sur le web |
| `control-height-compact` | 32 px | la hauteur dans la Barre de filtres |
| `target-touch` | 48 px | la hauteur et la cible dans l'app |
| `target-pointer` | 24 px | la cible sur le web |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Sur quoi il repose |
|---|---|---|---|
| Flutter | `WSFilterChips` | le code partagé des Applications (`webisport/lib/core/widgets/`), pas `webisport_design`, qui ne livre aucun widget (ADR 0011) | `FilterChip` de Material, habillé par le `ThemeData` du paquet (`chipTheme`), en `ListView` horizontale |
| React | `FilterChips` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | `<button type="button" aria-pressed>` natifs dans un `role="group"` (ADR 0013) |
| PHP | `.ws-filter-chips` | le plugin, rendu par la Barre de filtres | le même balisage ; sans script, chaque Puce est un lien qui pose sa valeur dans l'URL ; avec script, un bouton bascule (arbitrage de Victor, #24) |

## Migration

Les Puces de filtre remplacent `LeagueFilter`, `MyLicencesFilterChips`, `PurchaseFilterChips`, `InscriptionStatusFiltersRow`, `PartnerSectorChipBar`, `WikiCategoryFilterBar` et `MuseumChoiceChips` dans l'app, `pr-chip` (ses codes postaux deviennent des Puces retirables) et les puces de `table-toolbar.js` dans le tableau de bord.

- `MuseumChoiceChips` passe à un [Choix unique](choix-unique.md) ou à une [Case à cocher](case-a-cocher.md) à sa migration : il figure dans cette liste, mais c'est une réponse de formulaire.
- Les six groupes de l'app sont aujourd'hui à choix unique, et défilent déjà à l'horizontale.
- `MyLicencesFilterChips` ne se montre que si l'on a à la fois des licences payées et en cours : c'est gardé.
- `PartnerSectorChipBar` passe ses secteurs en capitales par `toUpperCase()` : cela disparaît, le libellé reste en casse normale.
