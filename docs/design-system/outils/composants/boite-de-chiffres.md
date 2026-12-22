---
nom: Boîte de chiffres
statut: Spécifiée
identifiant: [NumberBox]
plateformes: [flutter, php, react]
theme: [chrome]
resume: Le cadre qui porte un chiffre et son libellé en Fjalla One à chiffres tabulaires, sous l'ombre dure de la Signature 2 ; en aplat de chrome quand il est mis en avant ou qu'il filtre, avec son indication quand il se clique.
---

# Boîte de chiffres

## Usage

La Boîte de chiffres porte un chiffre qui compte sur l'écran : un nombre de Clubs dans une Étape, de présents à une Convocation, un montant clé, une date ou une heure. C'est la Signature 2 (ADR 0001, 0005) : la seule surface des Outils qui porte l'ombre dure. Elle remplace `NumberSquare`, `LabelSquare` et `convocation-detail-stat`.

- Plusieurs chiffres clés d'un même écran se rangent dans une seule [Bande de chiffres](bande-de-chiffres.md) (`key-figures-band`) : une Boîte seule est rare (le total d'une commande, l'heure d'un rendez-vous).
- Une Boîte qui filtre une liste (« 6 À contacter » filtre la table des Clubs) est un bouton bascule ; elle vit toujours dans une Bande.
- Une Boîte qui mène à la page de ce qu'elle compte (« 12 Inscriptions non démarrées » ouvre les inscriptions, filtrées) est un lien ; elle vit elle aussi dans une Bande.
- Une Boîte qui se clique, filtre ou lien, le dit par son indication : c'est un des Repères de clic des Outils (`click-cue`).
- Un nombre dans une ligne de Table reste dans sa cellule, en Fjalla One `tnum`, sans Boîte. Un petit nombre à côté d'un libellé de navigation est un [Compteur](compteur.md).
- Le score et les écrans de match restent hors inventaire, dans l'app : ils suivent la même Signature sans cette Fiche.

La géométrie de l'ombre dure n'est pas redéfinie ici : elle est dans la Fondation [Signatures](../../socle/fondations/signatures.md).

## Anatomie

1. **Cadre** : fond `surface`, filet de 1 px `line`, rayon `radius-control`, ombre `shadow-hard` (2 px, 3 px, sans flou), retrait `space-8` en haut et en bas, `space-12` sur les côtés.
2. **Chiffre** : Fjalla One (`font-display`), chiffres tabulaires (`tnum`), `font-size-title-2` et `line-height-title-2`, `text`. Un chiffre peut porter une unité courte (« 412 », « 1 280 € », « 18 h 30 »).
3. **Libellé** : sous le chiffre, aligné à gauche avec lui ; DM Sans `font-size-body-dense` et `line-height-body-dense`, `text-muted`, sur une ligne, puis à la ligne s'il le faut, jamais tronqué (comme dans la capture R2 ; DM Sans se lit mieux à 14 px et garde les capitales pour le chiffre).
4. **Icône** (facultative) : une icône Material Symbols Rounded de 20 px, au contour, en `colored-text`, en haut à droite du cadre, centrée sur la ligne du chiffre ; décorative. Elle aide à reconnaître un chiffre d'un coup d'œil dans une Bande qui en compte plusieurs de natures différentes (l'accueil du tableau de bord : licenciés, comptes app, encaissé, reste à encaisser). Sur l'aplat (Mise en avant, Filtre pressé), elle passe en `on-chrome`. Elle nomme ce que compte le chiffre, jamais son état : jamais sur une pastille (`icon-on-tinted-disc`), jamais au ton d'état (`success`, `warning`, `error`), jamais au plein. Dans une Bande, toutes les Boîtes en portent une, ou aucune (arbitrage de Victor, [#46](https://github.com/WebisportOrg/webisport-design/issues/46), d'après le prototype de la coquille du tableau de bord, plugin-webisport#142). Dans l'app, où le chiffre est centré, l'icône reste en haut à droite du cadre.
5. **Indication** (Boîte pressable seulement : Filtre et Lien) : sous le libellé, à `space-4`, ce que fait le clic, en `colored-text`, DM Sans `font-weight-semibold`, `font-size-body-dense` et `line-height-body-dense`, précédé de son icône Material Symbols Rounded de 18 px, à `space-4` : « Filtrer » (`filter_alt`) sur un Filtre au repos, « Filtre actif » (`check`) sur un Filtre pressé, « Voir » (`arrow_forward`) sur un Lien. Sur l'aplat, elle passe en `on-chrome`. Le libellé d'un contrôle garde la taille de celui du Bouton : `font-size-label` reste à Fjalla One (Fiche [Bouton](bouton.md), conventions communes). La flèche est une icône à part, décorative, pas une flèche tapée (`template-arrow`). (Repères de clic, arbitrage de Victor, [#45](https://github.com/WebisportOrg/webisport-design/issues/45) ; une Boîte pressable ressemblait à une Boîte qu'on lit, et le tableau de bord sert à des bénévoles peu à l'aise avec l'informatique.)

Le chiffre et le libellé sont alignés à gauche dans le tableau de bord et Webigestion (capture R2), centrés dans l'app comme `NumberSquare` (arbitrage de Victor, #24 ; l'app range ses Boîtes en petites rangées centrées sous un en-tête de match, le web les range en bande de la largeur du contenu, où l'alignement à gauche suit la lecture).

## Variantes

- **Simple** (défaut) : le cadre sur `surface`.
- **Mise en avant** : aplat de `chrome`, chiffre et libellé en `on-chrome`, filet de la couleur du chrome ; elle garde son ombre (Signature 2). Pour une valeur qui se distingue des autres et ne filtre rien : le jour sélectionné d'un sélecteur de l'app, le total d'une commande.
- **Filtre** : un bouton bascule (`aria-pressed`), dans une Bande. Au repos, le cadre simple au filet `line-strong` et son indication « Filtrer », qui le font reconnaître comme un contrôle ; pressée, l'aplat de la Mise en avant et l'indication « Filtre actif ». Une seule Boîte pressée à la fois dans sa Bande.
- **Lien** : un lien (`<a href>`) vers la page de ce que compte le chiffre, dans une Bande d'accès. Le cadre du Filtre au repos, au filet `line-strong`, et l'indication « Voir » ; jamais pressée, jamais en aplat (arbitrage de Victor, [#45](https://github.com/WebisportOrg/webisport-design/issues/45)).
- **Taille** : `font-size-title-2` (22 px) par défaut ; `font-size-title-1` (30 px) pour une Boîte seule qui porte le chiffre principal d'un écran de l'app (arbitrage de Victor, #24 ; 22 px gardent la Bande compacte dans le tableau de bord, et les 24 px de `headlineSmall`, qu'employait `NumberSquare`, ne sont pas dans l'échelle).

L'icône facultative (4) s'ajoute à chacune de ces variantes ; elle ne fait pas une variante à elle seule.

Pas de ton d'état : le chiffre ne prend ni `success`, ni `warning`, ni `error`, comme le faisait `NumberSquare` pour les présents et les absents. L'état se dit par le libellé (« Présents », « Absents »), et, si l'écran le demande, par l'icône du [Statut](statut.md) devant le libellé, en `text-muted` (arbitrage de Victor, #24 ; le vert et le rouge de part et d'autre d'une Bande porteraient un sens par la couleur, et la Signature 2 n'a que le chrome comme couleur).

## États

| État | Simple | Filtre | Lien |
|---|---|---|---|
| Repos | `surface`, filet `line`, ombre | `surface`, filet `line-strong`, ombre, « Filtrer » | `surface`, filet `line-strong`, ombre, « Voir » |
| Survol | sans objet | fond `background`, filet `colored-text`, ombre | fond `background`, filet `colored-text`, ombre |
| Pressée (le filtre) | sans objet | aplat `chrome`, `on-chrome`, filet `chrome`, ombre, « Filtre actif » | sans objet |
| Pressée, survol | sans objet | aplat `chrome` inchangé ; le curseur seul change | sans objet |
| Focus | sans objet | anneau double `focus` et `focus-backing`, instantané, autour du cadre et de son ombre | idem |
| Désactivée | sans objet | aucune : une Boîte à « 0 » reste pressable et montre l'[État vide](etat-vide.md) de la liste | aucune : une Boîte à « 0 » mène à sa page, qui montre son État vide |
| Chargement | un [Squelette](squelette.md) à la place du chiffre, le libellé affiché | idem, et la Boîte n'est pas pressable tant que le chiffre manque | idem, et le lien n'est pas actif tant que le chiffre manque |

L'ombre ne bouge pas à l'appui : pas d'enfoncement simulé, pas de rebond (`bounce`).

## Comportement

- **Filtre** : un clic, Entrée ou Espace presse la Boîte et filtre la liste ; le même geste sur la Boîte pressée retire le filtre. Presser une autre Boîte de la même Bande déplace le filtre. Le Composant ne compte rien : le chiffre et le filtre vivent chez l'appelant.
- **Lien** : un clic ou Entrée suit le lien ; Ctrl ou Cmd et un clic l'ouvrent dans un nouvel onglet, parce qu'il a une vraie adresse. Si la page d'arrivée est une liste, le lien porte son filtre dans l'adresse (« 12 Inscriptions non démarrées » ouvre les inscriptions filtrées sur ce Statut).
- **Toucher** : dans l'app, la cible fait au moins `target-touch` (48 dp) de haut, par le dessin ou par une zone élargie.
- **Mise à jour** : quand un autre filtre change la liste (recherche, Référent), les chiffres se mettent à jour sans animation de comptage, et sans annonce au lecteur d'écran.
- **Mouvement** : le passage à l'aplat, le changement d'indication et le filet du survol sont instantanés, sans transition : l'épaisseur du filet ne s'anime jamais (`transition-properties`).

## Rédaction

- **Règle** · Reflex · relecture : le libellé d'une Boîte qui filtre reprend mot pour mot le libellé de la valeur qu'elle filtre (l'Étape « À contacter », le Statut « Absent » au pluriel).
- **Règle** · Reflex · relecture : un libellé tient en un à trois mots, sans verbe, sans deux-points ni ponctuation finale.
- **Règle** · Reflex · relecture `click-cue` : l'indication s'écrit « Filtrer », « Filtre actif » ou « Voir », jamais une autre formule (« Cliquez ici », « Détails ») ; le libellé dit ce que compte le chiffre, l'indication ce que fait le clic.
- **Règle** · Floor · lint `uppercase-in-source` : le libellé s'écrit en casse normale dans la source ; aucune capitale tapée.
- **Règle** · Floor · lint `narrow-nbsp-unreplaced` : un nombre formaté remplace U+202F par U+00A0 (« 1 280 »).
- **Règle** · Floor · relecture `nothing-invented` : un chiffre est celui de la liste ou de la base, jamais une valeur d'exemple publiée.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.1, 3.2, 3.3, 7.1, 7.3, 10.7, 11.9.

- **Nom** : le chiffre puis le libellé, lus d'un seul tenant (« 6 À contacter ») ; sur une Boîte pressable, l'indication suit, après une virgule (« 6 À contacter, Filtrer »), pour que le nom contienne tout le texte visible, dans son ordre (WCAG 2.5.3). Sur le web, ce nom est **un seul texte masqué visuellement**, en tête de la Boîte, et le chiffre, le libellé et l'indication visibles sont masqués aux technologies d'assistance (`aria-hidden="true"`) : fait de leurs morceaux, il serait lu « 6 À contacter , Filtrer », Chromium insérant une espace avant chaque élément de la boîte flexible (`composed-accessible-name`, Fondation [Accessibilité](../../socle/fondations/accessibilite.md)). Dans l'app, `MergeSemantics` réunit chiffre, libellé et indication. L'icône de l'indication est décorative (`aria-hidden="true"`).
- **Lien** : un `<a href>` natif, nommé par son texte masqué (« 12 Inscriptions non démarrées, Voir ») ; dans l'app, `Semantics(link: true)`.
- **Filtre** : un `<button type="button" aria-pressed="true|false">` ; dans l'app, `Semantics(button: true, toggled: …)`. Le lecteur d'écran annonce « 6 À contacter, bouton bascule, enfoncé ». L'état pressé est doublé à l'écran par l'aplat et par l'état annoncé, jamais par la seule couleur : le passage de la surface claire à l'aplat change toute la Boîte.
- **Icône** : décorative, masquée aux technologies d'assistance (`aria-hidden="true"` sur le web, `ExcludeSemantics` dans l'app) ; le libellé dit déjà ce que compte le chiffre.
- **Ombre** : décorative, posée par le style (`box-shadow`, `BoxShadow` sans flou), jamais par un élément du DOM ; rien à masquer de plus (`decorative-not-hidden`).
- **Clavier** :

| Touche | Effet |
|---|---|
| Tab | atteint la Boîte filtre ou lien, dans l'ordre de la Bande |
| Entrée, Espace | presse la Boîte filtre, ou retire le filtre si elle est pressée |
| Entrée | suit la Boîte lien |

<!-- jetons:debut boite-de-chiffres-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | chiffre, repos | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | libellé, repos | `surface` | 4,5:1 | 6,19:1 | oui |
| `text` | chiffre, survol | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | libellé, survol | `background` | 4,5:1 | 5,56:1 | oui |
| `on-chrome` | chiffre et libellé, pressée ou mise en avant | `chrome` | 4,5:1 | 8,13:1 | oui |
| `colored-text` | icône facultative, repos | `surface` | 3:1 | 7,98:1 | oui |
| `colored-text` | indication, repos | `surface` | 4,5:1 | 7,98:1 | oui |
| `colored-text` | filet du survol | `background` | 3:1 | 7,17:1 | oui |
| `chrome` | aplat, pressée ou mise en avant | `background` | 3:1 | 7,17:1 | oui |
| `focus` | anneau de focus | `background` | 3:1 | 15,57:1 | oui |
<!-- jetons:fin -->

L'ombre `shadow-hard` est décorative et n'est pas tenue à 3:1. Le filet `line` de la Boîte simple, qui n'est pas un contrôle, ne l'est pas non plus. Le filet `line-strong` d'une Boîte pressable ne l'est pas davantage : ce n'est pas lui qui fait reconnaître le contrôle, c'est l'indication, en texte `colored-text` à 4,5:1 (WCAG 1.4.11 demande 3:1 à ce qui identifie le contrôle, pas à chacun de ses traits).

## À faire / À éviter

- **À faire** · Reflex · relecture `hard-shadow-misused` : l'ombre dure sous les chiffres d'un match ou sous le seul chiffre mis en avant de l'écran, et sous rien d'autre.
- **À faire** · Reflex · relecture `aligned-figures` : le chiffre en Fjalla One avec `tnum`.
- **À faire** · Reflex · relecture : une Boîte qui filtre en bouton bascule `aria-pressed`, pressée en aplat de chrome.
- **À faire** · Reflex · relecture `click-cue` : l'indication « Filtrer », « Filtre actif » ou « Voir » sous le libellé de chaque Boîte pressable.
- **À éviter** · Reflex · relecture `click-cue` : une Boîte qui se clique sans indication, qu'on ne distingue d'une Boîte qu'on lit qu'au survol.
- **À éviter** · Floor · lint `gradient-or-glow` : une ombre floue, ou un décalage d'ombre qui n'est pas celui de la Signature 2.
- **À éviter** · Reflex · relecture `icon-on-tinted-disc` : une icône sur pastille colorée à côté du chiffre, comme `render_stat_card`.
- **À faire** · Reflex · relecture : dans une Bande, une icône sur toutes les Boîtes ou sur aucune, au contour, en `colored-text` sur fond clair, en `on-chrome` sur l'aplat.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : l'icône facultative au ton d'état (une flèche rouge sous « Reste à encaisser ») ; l'état se dit par le libellé.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : un chiffre vert ou rouge sans libellé qui dise l'état.
- **À éviter** · Floor · relecture `spaced-capitals` : un libellé en capitales espacées.

## Jetons consommés

<!-- jetons:debut boite-de-chiffres-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond au repos |
| `background` | `#eef1f4` | le fond du filtre au survol |
| `line` | `#dde2e7` | le filet de la Boîte simple |
| `line-strong` | `#b9c2cc` | le filet d'une Boîte pressable au repos |
| `chrome` | `#004aad` | l'aplat pressé ou mis en avant |
| `on-chrome` | `#ffffff` | le chiffre et le libellé sur l'aplat |
| `text` | `#15191e` | le chiffre |
| `text-muted` | `#56616e` | le libellé |
| `colored-text` | `#004aad` | l'icône facultative, l'indication, le filet du survol |
| `font-weight-semibold` | 600 | l'indication |
| `space-4` | 4 px | l'écart entre libellé et indication, et entre l'icône de l'indication et son texte |
| `shadow-hard` | `2px 3px 0 0 #aeb8c3` | l'ombre dure (Signature 2) |
| `radius-control` | 4 px | le rayon |
| `font-display` | `"Fjalla One", sans-serif` | le chiffre |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-size-title-2` | 22 px | le chiffre, taille par défaut |
| `line-height-title-2` | 28 px | l'interligne du chiffre, taille par défaut |
| `font-size-title-1` | 30 px | le chiffre principal d'un écran de l'app |
| `line-height-title-1` | 36 px | son interligne |
| `font-size-body-dense` | 14 px | le libellé |
| `line-height-body-dense` | 20 px | l'interligne du libellé |
| `space-8` | 8 px | le retrait vertical |
| `space-12` | 12 px | le retrait horizontal |
| `target-touch` | 48 px | la cible minimale dans l'app |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSNumberBox` | un `Container` à `BoxShadow` sans flou (`blurRadius: 0`) ; le filtre dans un `InkWell` sous `Semantics(button: true, toggled:)`, le lien sous `Semantics(link: true)` ; il remplace `NumberSquare` et `LabelSquare` | code partagé des Applications, `webisport/lib/core/widgets/` (`webisport_design` ne livre aucun widget, ADR 0011) |
| PHP | `.ws-number-box` | `<div>` pour la Boîte simple, `<button type="button" aria-pressed>` natif pour le filtre, `<a href>` pour le lien ; elle remplace `convocation-detail-stat` et la part chiffre de `render_stat_card` | le plugin, tableau de bord |
| React | `NumberBox` | `<div>`, `<button aria-pressed>` natif ou le lien du routeur, aucune primitive de Base UI (ADR 0013) | Webigestion (le paquet ne livre aucun Composant React) |

Les conventions communes (rayons, focus, typographie, espacements, désactivé) sont celles de la Fiche [Bouton](bouton.md).
