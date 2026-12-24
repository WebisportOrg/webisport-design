---
nom: Table
statut: Spécifiée
identifiant: [Table]
plateformes: [php, react]
theme: [dérivé]
resume: Une liste de fiches à comparer en colonnes, dans sa Carte, où le nom ressort avec son information secondaire dessous ; triable au clavier, elle devient une liste d'éléments quand la place manque.
---

# Table

## Usage

La Table montre une liste de fiches à comparer en colonnes : les Clubs suivis dans Webigestion, les Membres ou les inscriptions d'un Club dans le tableau de bord. On y trouve vite une personne ou un Club, parce que son nom est le plus grand texte de la ligne (ADR 0016, #63).

- Une ligne par fiche, une cellule par donnée. Une cellule garde le Composant de sa donnée : un état reste un [Statut](statut.md), un classement une [Étiquette](etiquette.md), un nom de Club un [Lien](lien.md).
- Elle se pose dans le Modèle [Liste et sa fiche](../modeles/liste-et-sa-fiche.md) : la [Bande de chiffres](bande-de-chiffres.md) et la [Barre de filtres](barre-de-filtres.md) au-dessus, la [Pagination](pagination.md) dessous.
- Une rangée de cartes égales à la place d'une Table est une dérive (`card-kit`) ; sur téléphone, la Table passe elle-même en liste (voir Variantes), sans devenir une grille de Cartes.
- **Elle n'a qu'une densité**, sans variante compacte : pour montrer plus de lignes, on pagine ou on filtre.
- Quelques paires libellé-valeur d'une seule fiche ne font pas une Table : c'est une [Liste de définitions](liste-de-definitions.md).
- Elle n'existe pas dans l'app : une liste de l'app se compose de lignes, hors de cette Fiche.

## Anatomie

1. **Cadre** : la [Carte](carte.md) où la Table se pose, sans retrait : fond `surface`, rayon `radius-card`, relief `shadow-soft`, sans filet de contour. Les lignes vont d'un bord à l'autre. Le cadre défile à l'horizontale si les colonnes dépassent. Dans une Carte à titre (« Derniers paiements » à l'Accueil), la Table prend le cadre de cette Carte et n'en ajoute pas (`card-kit`).
2. **Légende** : le nom de la Table (`<caption>`), visible, ou seulement lu quand l'[En-tête de page](en-tete-de-page.md) le dit déjà (« Clubs »).
3. **En-tête** : une ligne de cellules d'en-tête en Fjalla One (`font-display`), `font-size-label` et `line-height-label`, en capitales par le style, `text-muted`, au retrait des cellules ; un filet `line-strong` dessous. Un en-tête triable porte un bouton de tri (voir Comportement).
4. **Ligne** : un filet `line` entre deux lignes, aucun sous la dernière, aucun fond alterné ; sa hauteur suit son contenu, jamais fixée.
5. **Cellule** : DM Sans (`font-text`), `font-size-table` et `line-height-table`, `text` ; retrait de `space-12` en haut et en bas, et à gauche et à droite ; `space-24` au bord gauche de la première colonne et au bord droit de la dernière (`space-16` sous 640 px de fenêtre), comme l'intérieur d'une Carte. Une ligne qui porte un nom et un numéro fait environ 65 px.
6. **Information secondaire** (facultative) : dans toute cellule, une ligne sous la principale, en `font-size-detail` et `line-height-detail`, `text-muted` (le numéro d'une personne sous son nom, le mode sous un montant). Une seule par cellule, et jamais une information décisive.
7. **Cellule d'identité** : la première colonne. Le nom de la fiche en [Lien](lien.md) (`colored-text`, `font-weight-semibold`), à `font-size-body` et `line-height-body` (16 px), plus grand que le reste de la ligne, et dessous son information secondaire (le numéro d'un licencié, la commune d'un Club). À gauche, à `space-12`, le [Portrait](portrait.md) de 32 px d'une personne ; pour un Club sur un écran Webisport, son Écusson ou ses initiales, à la taille de liste de la Fondation [Écusson](../../socle/fondations/ecusson.md) (24 px). Ils sont décoratifs à côté du nom.
8. **Cellule de chiffres** : alignée à droite, en Fjalla One (`font-display`) avec `tnum`, `font-size-table` (`aligned-figures`).
9. **Colonne d'action** : la dernière colonne, sans libellé visible (son en-tête est seulement lu : « Actions »). Elle porte le [Menu](menu.md) d'actions de la ligne, ouvert par un Bouton secondaire compact libellé « Actions », suivi de l'icône `expand_more` (Repères de clic, arbitrage de Victor, [#45](https://github.com/WebisportOrg/webisport-design/issues/45)) ; ou un seul [Bouton](bouton.md) discret, nommé par son verbe, quand la ligne n'a qu'une action. **Quand des lignes attendent un geste précis** (« Vérifier ») parmi d'autres actions, le Menu seul le cacherait : la colonne porte ce geste en Bouton secondaire, puis le Menu « Actions » en Bouton discret, à `space-8`, pour que le geste ressorte ; un seul geste par ligne, jamais en Bouton principal. Dans cette Table, « Actions » reste discret sur toutes les lignes, même celles sans geste attendu (arbitrage de Victor, #73). Les contrôles d'une ligne sont compacts, à `control-height-compact` (32 px).

<!-- exemple table:simple -->

<!-- exemple table:geste-attendu -->

<!-- exemple table:dans-une-carte -->

## Variantes

- **Simple** : des colonnes et des lignes.
- **Triable** : certaines colonnes portent un bouton de tri dans leur en-tête. Le tri se fait chez l'appelant (côté serveur dans le tableau de bord, puisque la Table est paginée).
- **Avec cases** : une première colonne de [Cases à cocher](case-a-cocher.md), avant la cellule d'identité, pour les actions groupées (aujourd'hui les licenciés de Footclub). La case d'en-tête coche tout ou rien parmi les lignes affichées, et passe à l'indéterminé quand une partie est cochée ; une barre au-dessus de la Table dit le compte (« 3 Clubs cochés ») et porte les Boutons des actions groupées. Cocher n'ouvre rien et ne change pas le fond de la ligne.
- **En liste** : quand la largeur de la Table passe sous 640 px, mesurée par une requête de conteneur et non par la taille de l'écran, le seuil de ce qui change de structure (arbitrage de Victor, #24<!-- provenance:debut --> ; le prototype basculait à 860 px de fenêtre, Barre latérale comprise<!-- provenance:fin -->), chaque ligne devient un élément d'une liste :
  - l'en-tête est masqué à l'œil, et reste lu ;
  - **la colonne d'action passe en tête de l'élément**, à droite de la cellule d'identité, sur la même ligne : l'action reste à portée sans parcourir l'élément. Quand elle porte un geste et un Menu, la paire ne tient plus à côté du nom : elle se pose sous la cellule d'identité, alignée à gauche, avant les autres cellules, sur toutes les lignes de la Table ;
  - les autres cellules suivent, dans l'ordre des colonnes, à la ligne si elles ne tiennent pas, séparées de `space-8` à l'horizontale et de `space-4` à la verticale ;
  - une cellule dont la valeur ne se comprend pas seule garde son libellé de colonne devant elle (« Licenciés : 395 ») ; un Statut, une Étiquette ou une date se lisent seuls ;
  - une colonne déclarée secondaire n'est pas montrée en liste (elle reste dans la fiche), et une cellule sans valeur non plus ;
  - l'information secondaire reste sous sa principale ;
  - l'élément garde le filet `line` qui le sépare du suivant, `space-12` en haut et en bas et `space-16` sur les côtés.
- **En chargement** : l'en-tête reste, des lignes de [Squelette](squelette.md) occupent le corps (cinq par défaut), et la Table se dit occupée (`aria-busy="true"`).
- **Vide** : sans ligne, un [État vide](etat-vide.md) se pose dans le cadre, sous l'en-tête, sur toute la largeur, avec sa pastille. Quand des filtres sont actifs, il dit qu'aucune fiche ne leur correspond et porte « Effacer les filtres ».

<!-- exemple table:triable -->

<!-- exemple table:avec-cases -->

<!-- exemple table:en-liste -->

<!-- exemple table:chargement -->

<!-- exemple table:vide -->

## États

| Élément | État | Rendu |
|---|---|---|
| Ligne | repos | fond `surface`, filet `line` avant la suivante ; aucun survol, car la ligne n'est pas une cible |
| Lien du nom | repos, survol, focus | ceux du [Lien](lien.md) |
| En-tête triable | non trié | libellé en `colored-text`, icône `unfold_more` en `text-muted` |
| En-tête triable | trié | libellé en `colored-text`, icône `arrow_upward` (croissant) ou `arrow_downward` (décroissant) en `colored-text` |
| En-tête triable | survol | libellé souligné |
| En-tête triable | focus | anneau double `focus` et `focus-backing` autour du bouton, instantané |
| Ligne cochée | cochée | sa Case cochée ; le fond ne change pas |
| Cellule sans valeur | — | « — » en `text-muted`, lu « non renseigné » ; en liste, la cellule n'est pas montrée |
| Table | chargement | lignes de Squelette, case d'en-tête désactivée |

Le tri ne se dit pas par la couleur seule : l'icône change de forme, et `aria-sort` le dit au lecteur d'écran (`meaning-by-color-alone`). La Table n'a pas d'état désactivé : une ligne qu'on ne peut pas traiter le dit dans une colonne (un Statut), et sa Case, s'il y en a une, est désactivée.

## Comportement

- **Tri** : le bouton d'un en-tête triable trie dans l'ordre croissant (dates de la plus proche à la plus lointaine, noms de A à Z) ; pressé de nouveau, il inverse l'ordre. Trier une autre colonne repart dans l'ordre croissant. Une seule colonne est triée à la fois, et une Table triable l'est toujours par une colonne (l'échéance, dans le suivi des Clubs). Le tri ramène à la première page et vit dans l'URL, avec la page et les filtres (`orderby`, `order`).
- **Annonce** : après un tri ou un filtre, une zone `role="status"` hors de la Table dit le résultat (« 146 Clubs, triés par échéance ») ; le focus reste sur le bouton pressé. Après un changement de page, le focus et l'annonce suivent la règle de la [Pagination](pagination.md).
- **Ligne** : la ligne n'est pas une cible. On ouvre la fiche par le Lien du nom, la seule entrée de la ligne dans l'ordre de tabulation avec la colonne d'action et la Case (arbitrage de Victor, #24 ; le nom est un Lien, et une ligne cliquable entière imbriquerait des éléments interactifs).
- **Défilement** : un cadre qui défile à l'horizontale est focalisable (`tabindex="0"`), nommé par la légende, pour que le clavier le fasse défiler.
- **Passage en liste** : une requête de conteneur (`@container`) change la mise en page ; le contenu, son ordre dans le code et son ordre de tabulation ne changent pas. La colonne d'action, dernière dans le code et première à l'œil en liste, reste juste après la cellule d'identité dans l'ordre de tabulation, parce qu'aucune cellule entre les deux ne porte d'élément interactif ; si l'une en porte, la colonne d'action se place dans le code juste après la cellule d'identité.
- **Mouvement** : aucun. Le tri et le chargement remplacent les lignes sans transition (`fade-in-on-entry`).
- **Agrandissement** : à 200 %, la Table passe en liste avant de défiler dans deux directions.

<!-- exemple table:defilement -->

## Rédaction

- **Règle** · Reflex · relecture : un en-tête de colonne est un nom court, sans l'unité répétée dans les cellules (« Licenciés », pas « Nombre de licenciés »).
- **Règle** · Reflex · relecture : une valeur absente s'écrit « — », jamais une cellule vide ni « N/A ».
- **Règle** · Reflex · relecture : une information secondaire précise la ligne sans répéter une colonne (le numéro sous le nom, pas la catégorie déjà dite à côté).
- **Règle** · Reflex · relecture `aligned-figures` : les chiffres d'une colonne sont en Fjalla One avec `tnum`, alignés à droite.
- **Règle** · Floor · lint `uppercase-in-source` : les en-têtes s'écrivent en casse normale (« Échéance ») ; les capitales viennent du style.
- **Règle** · Floor · lint `narrow-nbsp-unreplaced` : un nombre formaté (« 1 284 ») sépare ses milliers par U+00A0, jamais U+202F.
- **Règle** · Reflex · relecture `empty-state-message` : une Table vide dit ce qui manque, puis l'action qui le remplit (« Aucun Club ne correspond à ces filtres. » et « Effacer les filtres »).
- **Règle** · Reflex · relecture : la Case d'une ligne se nomme par la fiche (« Cocher A.S. Port-Lavande »), et le compte des lignes cochées dit l'objet (« 3 Clubs cochés »).

## Accessibilité

**Critères RGAA** (4.1.2) : 5.4, 5.6, 5.7 (titre et en-têtes des tableaux de données), 3.1, 3.2 (couleur et contraste), 6.1 (liens explicites), 7.1, 7.3 (scripts et clavier), 7.5 (messages de statut), 10.7 (focus visible), 10.11 (pas de défilement dans deux directions), 11.1 (cases étiquetées).

- **Structure** : une vraie `<table>`, nommée par sa `<caption>`, à en-têtes `<th scope="col">`. La cellule d'identité est l'en-tête de sa ligne (`<th scope="row">`), pour que le lecteur d'écran annonce le Club avec chaque valeur.
- **Tri** : un `<button type="button">` dans le `<th>`, nommé par le libellé de la colonne ; la colonne triée porte `aria-sort="ascending"` ou `"descending"`, les autres rien. Les icônes de tri sont décoratives (`aria-hidden="true"`).
- **En liste** : changer le `display` d'une table retire sa sémantique dans certains navigateurs. La Table en liste rend donc ses rôles explicites (`role="table"`, `rowgroup`, `row`, `columnheader`, `rowheader`, `cell`), et ses en-têtes restent lus, masqués à l'œil par un `clip-path` et non par `display: none` (arbitrage de Victor, #24 ; la même `<table>` est mise en liste par le style, et aucune seconde structure rendue à part ne dédouble le contenu).
- **Colonne d'action** : son en-tête est lu « Actions » ; le bouton « Actions » du Menu garde son texte visible en tête de son nom et y ajoute la ligne (« Actions pour FC Exemple », par `aria-label`, WCAG 2.5.3), pour que vingt boutons « Actions » ne se confondent pas dans la liste des boutons d'un lecteur d'écran.
- **Geste attendu** : son Bouton garde son verbe pour nom, et `aria-describedby` le relie au nom de sa ligne, pour qu'on sache laquelle il traite (RGAA 11.9).
- **Chargement** : `aria-busy="true"` sur la Table, et la zone `role="status"` dit la fin du chargement.
- **Cibles** : le bouton de tri, le Lien du nom et la Case font au moins `target-pointer` (24 × 24 px), par leur dessin ou une zone élargie.

| Touche | Effet |
|---|---|
| Tab | passe d'un bouton de tri à l'autre, puis, ligne après ligne, à la Case, au Lien du nom et à la colonne d'action |
| Entrée, Espace | sur un bouton de tri, trie la colonne, ou inverse l'ordre |
| Entrée | sur le Lien du nom, ouvre la fiche |
| Flèches | dans un cadre focalisé qui défile, le font défiler |

<!-- jetons:debut table-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | cellule, repos | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | en-tête, information secondaire, « — » | `surface` | 4,5:1 | 6,19:1 | oui |
| `colored-text` | Lien du nom, bouton de tri, repos et trié | `surface` | 4,5:1 | 7,98:1 | oui |
| `colored-text` | icône de tri, trié | `surface` | 3:1 | 7,98:1 | oui |
| `text-muted` | icône de tri, non trié | `surface` | 3:1 | 6,19:1 | oui |
| `focus` | focus du bouton de tri, du Lien, de la Case | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les filets `line` et `line-strong` sont décoratifs : ils séparent les lignes, ils ne limitent aucun contrôle, et n'ont pas de seuil. La Case à cocher, le Statut, l'Étiquette et le Menu tiennent leurs paires dans leur Fiche. Le passage au lecteur d'écran (VoiceOver, NVDA) est exigé pour que la Fiche passe Prête, en grand comme en liste.

## À faire / À éviter

- **À faire** · Reflex · relecture `aligned-figures` : composer la colonne « Licenciés » en Fjalla One avec `tnum`, alignée à droite.
- **À faire** · Reflex · relecture : le nom à 16 px, son numéro dessous à 13 px en `text-muted`.
- **À éviter** · Reflex · relecture : resserrer les lignes d'une Table longue, ou ajouter une variante compacte.
- **À éviter** · Reflex · relecture `card-kit` : remplacer la Table par une grille de Cartes égales, sur ordinateur comme sur téléphone.
- **À faire** · Floor · relecture `colored-text-role` : écrire le nom du Club en Lien `colored-text`, jamais à l'accent du Thème.
- **À éviter** · Reflex · relecture : un tri posé sur tout le `<th>` par un `onClick`, sans bouton ni `aria-sort`.
- **À faire** · Reflex · relecture : mettre la colonne d'action en tête de chaque élément quand la Table passe en liste.
- **À éviter** · Reflex · relecture `click-cue` : un Bouton d'icône seule « ⋮ » (`more_vert`) pour ouvrir le Menu d'une ligne ; il prend le Bouton compact « Actions », secondaire, ou discret dans une Table qui montre un geste attendu.
- **À faire** · Reflex · relecture `click-cue` : « Vérifier » en Bouton secondaire compact, puis « Actions » en discret, sur une ligne qui attend une vérification.
- **À éviter** · Reflex · relecture : ranger dans le Menu le geste que la ligne attend, ou aligner plus d'un Bouton à côté du Menu.
- **À éviter** · Reflex · relecture : une ligne entière cliquable qui contient déjà un Lien, une Case ou un Menu.
- **À faire** · Reflex · relecture : une hauteur de ligne qui suit son contenu, pour que le texte agrandi tienne.
- **À éviter** · Floor · lint `deprecated-element` : garder `.webisport-table` ou `render_badge` dans une cellule au lieu de `.ws-table` et d'un Statut.

## Jetons consommés

<!-- jetons:debut table-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond du cadre et des lignes |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief du cadre |
| `line` | `#dde2e7` | le filet entre deux lignes |
| `line-strong` | `#b9c2cc` | le filet sous l'en-tête |
| `text` | `#15191e` | les cellules |
| `text-muted` | `#56616e` | l'en-tête, l'information secondaire, « — », l'icône de tri au repos |
| `colored-text` | `#004aad` | le Lien du nom, le bouton de tri et son icône une fois trié |
| `font-display` | `"Fjalla One", sans-serif` | l'en-tête, les chiffres (avec `tnum`) |
| `font-text` | `"DM Sans", sans-serif` | les cellules |
| `font-size-label` | 13 px | l'en-tête |
| `line-height-label` | 16 px | l'en-tête |
| `font-size-table` | 14 px | les cellules et leurs chiffres |
| `line-height-table` | 20 px | les cellules |
| `font-size-body` | 16 px | le nom de la fiche |
| `line-height-body` | 24 px | le nom de la fiche |
| `font-size-detail` | 13 px | l'information secondaire |
| `line-height-detail` | 18 px | l'information secondaire |
| `font-weight-semibold` | 600 | le nom de la fiche |
| `space-4` | 4 px | l'écart vertical entre les cellules d'un élément en liste |
| `space-8` | 8 px | l'écart horizontal entre les cellules d'un élément en liste, entre le geste attendu et le Menu |
| `space-12` | 12 px | le retrait d'une cellule, l'écart entre le Portrait ou l'Écusson et le nom |
| `space-16` | 16 px | le retrait des bords sous 640 px de fenêtre, et d'un élément en liste |
| `space-24` | 24 px | le retrait des bords gauche et droit de la Table |
| `radius-card` | 8 px | le cadre |
| `control-height-compact` | 32 px | la hauteur des contrôles d'une ligne |
| `target-pointer` | 24 px | la cible du bouton de tri, du Lien et de la Case |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Sur quoi il repose |
|---|---|---|---|
| React | `Table` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | `<table>` natif ; `<button>` natif pour le tri ; la [Case à cocher](case-a-cocher.md) sur `<input type="checkbox">` ; le [Menu](menu.md) de la colonne d'action sur le `Menu` de Base UI (ADR 0013) |
| PHP | `.ws-table` | le plugin | le même balisage, rendu en PHP ou en JS ; le tri par lien ou par bouton qui recharge la page dans l'URL ; le Menu de la colonne d'action écrit au clavier sur `<button>` et `popover`, selon la Fiche du Menu |

La Table n'existe pas dans Flutter (`webisport_design` ne livre aucun widget, ADR 0011) : les listes de l'app sont des lignes, hors de cette Fiche. Le passage en liste repose sur une requête de conteneur CSS sur les deux plateformes web.

## Migration

La Table remplace `render_table`, `render_sortable_table`, les dix-sept `renderTable` du tableau de bord (dans `core.js` et les sections) et les tables propres à un écran. Le Bouton compact « Actions » remplace un Bouton d'icône seule « ⋮ », qui passait inaperçu.
