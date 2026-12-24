---
nom: Carte de chiffres
statut: Spécifiée
identifiant: [NumberCard]
plateformes: [flutter, php, react]
theme: [chrome, dérivé]
resume: Un des chiffres clés d'un écran d'ensemble, dans une Carte à sa pastille et au filet de la couleur de son sujet ; compacte et sans pastille quand elle filtre, avec son indication quand elle se clique.
---

# Carte de chiffres

## Usage

La Carte de chiffres dit un des chiffres clés d'un écran d'ensemble : les licenciés, l'encaissé, le reste à encaisser à l'[Accueil](../modeles/accueil.md) ; la cotisation et ce qui est payé dans la fiche d'un licencié ; les Clubs d'une Étape au-dessus de leur liste. Sa couleur dit son sujet, la même sur tous les écrans : on juge la situation d'un regard (ADR 0015, 0016).

- **Elle vit toujours dans une [Bande de chiffres](bande-de-chiffres.md)**, à côté de Cartes égales. Seule, elle n'a pas de rangée où se comparer.
- **Le chiffre d'un match**, ou le seul chiffre qu'un écran met en avant, est une [Boîte de chiffres](boite-de-chiffres.md). Ce sont deux Composants : seule la Boîte peut porter l'ombre dure, seule la Carte de chiffres a une pastille et un filet de couleur.
- **Une part d'un total** (« 76 % encaissés ») est une [Barre de progression](barre-de-progression.md).
- **Une Carte sans information ne s'affiche pas** (`key-figures-band`) : un chiffre inconnu, ou une fonction que le Club n'emploie pas (les comptes app d'un Club sans app). Un « 0 » vrai est une information et reste.

### Choisir le sujet

| Sujet (`subject`) | Pour | Exemples |
|---|---|---|
| `theme` (défaut) | le sujet principal du Support, ou un chiffre sans sujet propre | « 70 Licenciés », « 240 € Cotisation » |
| `success` | l'argent reçu, le succès, la présence | « 10 400 € Encaissé », « 12 Présents » |
| `warning` | ce qui est à traiter, ce qui reste à encaisser | « 3 340 € Reste à encaisser » |
| `error` | ce qui est en retard ou refusé, l'absence | « 1 Dossier refusé », « 2 Absents » |
| `upcoming` | ce qui est à venir ou programmé | « 100 € Programmé » |
| `online` | l'app et le paiement en ligne | « 70 Comptes app » |

Une couleur ne sert jamais à varier la rangée (`one-color-one-subject`) : deux chiffres du même sujet ont la même.

<!-- exemple carte-de-chiffres:sujets -->

## Anatomie

1. **Cadre** : une [Carte](carte.md), fond `surface`, rayon `radius-card`, relief `shadow-soft`, sans contour. Son retrait est de `space-16` partout, plus serré que celui d'une Carte ordinaire, parce qu'elle est étroite.
2. **Filet** : 4 px au bas de la Carte, sur toute sa largeur, dans son arrondi, à l'aplat du sujet (`success-solid`…), ou en `chrome` pour le sujet `theme`.
3. **Pastille** : un disque de 44 px (`radius-full`) au Lavis du sujet (`success-tint`…), ou à la Teinte du Thème, `theme-tint`. Il porte une icône Material Symbols Rounded de 24 px, au contour, à l'encre du sujet (`success`…), ou en `colored-text`. L'icône nomme ce que compte le chiffre, jamais son état. C'est un des trois endroits où une pastille est permise (`icon-on-tinted-disc`).
4. **Chiffre** : à `space-8` sous la pastille, Fjalla One (`font-display`) avec `tnum`, `font-size-title-1` et `line-height-title-1`, en `text`, sur une ligne, avec son unité courte (« 10 400 € »). Un mot très court peut en tenir lieu (« Créé »).
5. **Libellé** : ce que compte le chiffre, en DM Sans `font-weight-semibold`, `font-size-body-dense` et `line-height-body-dense`, en `text`. Il passe à la ligne au besoin, jamais tronqué.
6. **Détail** (facultatif) : une précision sous le libellé (« saison 2026-2027 », « 16 licenciés »), `font-size-detail` et `line-height-detail`, en `text-muted`.
7. **Indication** (Carte pressable seulement) : à `space-4` sous le texte, ce que fait le clic, en `colored-text`, `font-weight-semibold`, `font-size-body-dense`, précédé à `space-4` d'une icône de 16 px : « Voir » (`arrow_forward`), « Filtrer » (`filter_alt`) ou « Filtre actif » (`check`). C'est un des Repères de clic (`click-cue`).

Tout est centré, dans l'app comme sur le web. Le chiffre et le texte ne prennent pas la couleur du sujet : elle est dans la pastille et le filet, et le libellé la dit en mots.

<!-- exemple carte-de-chiffres:lecture -->

## Variantes

| Variante | Emploi | Ce qui change |
|---|---|---|
| **Lecture** (défaut) | un chiffre qu'on lit | l'anatomie complète, sans indication |
| **Accès** | un chiffre qui mène à la page de ce qu'il compte | un lien ; l'indication « Voir » |
| **Compacte** | un chiffre qui filtre la liste dessous | un bouton bascule ; sans pastille ni détail ; retrait de `space-12` en haut et en bas, `space-8` sur les côtés ; chiffre à `font-size-title-2` et `line-height-title-2` ; l'indication « Filtrer » |

**Dans la variante compacte**, le filet prend la couleur du sujet si la valeur en a un (« Payé », « En retard »), et sinon `line-strong` : une Étape d'un Club n'est pas un sujet. **La Carte choisie** passe à la Teinte du Thème : fond `theme-tint`, chiffre, libellé, filet et indication en `colored-text`, et l'indication dit « Filtre actif ». Elle ne garde pas la couleur de son sujet, qui ne se pose pas sur la Teinte.

Les autres variantes n'ont pas de choix pressé, et aucune Carte n'est plus grande ou plus colorée que ses voisines.

<!-- exemple carte-de-chiffres:acces -->

<!-- exemple carte-de-chiffres:compacte -->

<!-- exemple carte-de-chiffres:app -->

## États

| État | Lecture | Accès | Compacte |
|---|---|---|---|
| Repos | l'anatomie | « Voir » | « Filtrer » |
| Survol, appui | sans objet | le chiffre passe en `colored-text`, l'indication se souligne | idem ; choisie, le fond passe en `theme-tint-strong` |
| Choisie | sans objet | sans objet | fond `theme-tint`, contenu en `colored-text`, « Filtre actif » |
| Focus | sans objet | anneau double `focus` et `focus-backing` autour de la Carte, instantané | idem |
| Désactivée | sans objet | aucune : une Carte à « 0 » mène à sa page, qui montre son [État vide](etat-vide.md) | aucune : une Carte à « 0 » reste pressable |
| Chargement | un [Squelette](squelette.md) à la place du chiffre, le libellé affiché | idem, le lien inactif | idem, non pressable |

La Carte ne se soulève pas au survol et son relief ne change pas.

<!-- exemple carte-de-chiffres:etats -->

## Comportement

- **Accès** : toute la Carte est le lien. Un clic ou Entrée le suit ; Ctrl ou Cmd et un clic l'ouvrent dans un nouvel onglet. Si la page d'arrivée est une liste, l'adresse porte son filtre (« 1 Dossier refusé » ouvre les inscriptions filtrées).
- **Compacte** : un clic, Entrée ou Espace choisit la Carte et filtre la liste ; le même geste la relâche. En choisir une autre déplace le filtre. Le chiffre et le filtre vivent chez l'appelant.
- **Toucher** : dans l'app, une Carte pressable fait au moins `target-touch` (48 dp) de haut, ce que son contenu lui donne toujours.
- **Mise à jour** : le chiffre change d'un coup, sans défiler ni annoncer (`fade-in-on-entry`).
- **Mouvement** : seule la couleur change au survol, à l'appui et au choix, en `duration-fast` ; tout est instantané sous le mouvement réduit.
- **Agrandissement** : la Carte grandit avec son contenu ; la Bande passe à moins de colonnes.

## Rédaction

- **Règle** · Reflex · relecture : le libellé dit ce que compte le chiffre, en un à trois mots, sans verbe ni deux-points (« Reste à encaisser »).
- **Règle** · Reflex · relecture : le libellé d'une Carte qui filtre reprend mot pour mot la valeur qu'elle filtre (« À contacter »).
- **Règle** · Reflex · relecture `click-cue` : l'indication s'écrit « Voir », « Filtrer » ou « Filtre actif », jamais « Cliquez ici » ni « Détails ».
- **Règle** · Floor · lint `uppercase-in-source` : le chiffre écrit en mot (« Créé ») et le libellé restent en casse normale dans la source.
- **Règle** · Floor · lint `narrow-nbsp-unreplaced` : un nombre formaté remplace U+202F par U+00A0 (« 10 400 € »).
- **Règle** · Floor · relecture `nothing-invented` : un chiffre vient de la base, jamais d'un exemple ; aucune tendance (« + 12 % ») sans sa période et sa source.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.1, 3.2, 3.3, 6.1, 7.1, 7.3, 10.7, 11.9.

- **Nom** : le chiffre, le libellé, puis le détail et l'indication s'il y en a, d'un seul tenant (« 10 400 € Encaissé, 54 licenciés, Voir »). Sur le web, c'est un seul texte masqué visuellement en tête de la Carte, et les morceaux visibles sont masqués aux technologies d'assistance (`aria-hidden="true"`, `composed-accessible-name`). Dans l'app, `MergeSemantics` les réunit.
- **Accès** : un `<a href>` natif ; dans l'app, `Semantics(link: true)`.
- **Compacte** : un `<button type="button" aria-pressed>` ; dans l'app, `Semantics(button: true, toggled:)`. Le choix se voit à l'indication et à son icône, qui changent, pas à la seule couleur.
- **Couleur** : le libellé dit le sujet en mots (« Encaissé », « Reste à encaisser »). La pastille et le filet le doublent, et sont décoratifs.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | atteint la Carte pressable, dans l'ordre de la Bande |
| Entrée | suit la Carte d'accès |
| Entrée, Espace | choisit la Carte compacte, ou la relâche |

<!-- jetons:debut carte-de-chiffres-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | repos, chiffre et libellé | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | repos, détail | `surface` | 4,5:1 | 6,19:1 | oui |
| `colored-text` | indication ; chiffre au survol | `surface` | 4,5:1 | 7,98:1 | oui |
| `colored-text` | choisie ; icône du sujet « Club » | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `colored-text` | choisie, survol | `theme-tint-strong` | 4,5:1 | 5,66:1 | oui |
| `success` | icône, argent reçu | `success-tint` | 4,5:1 | 6,14:1 | oui |
| `warning` | icône, à traiter | `warning-tint` | 4,5:1 | 6,50:1 | oui |
| `error` | icône, en retard | `error-tint` | 4,5:1 | 6,23:1 | oui |
| `upcoming` | icône, à venir | `upcoming-tint` | 4,5:1 | 6,12:1 | oui |
| `online` | icône, app et paiement en ligne | `online-tint` | 4,5:1 | 7,05:1 | oui |
| `chrome` | filet, sujet « Club » | `surface` | 3:1 | 7,98:1 | oui |
| `success-solid` | filet, argent reçu | `surface` | 3:1 | 3,58:1 | oui |
| `warning-solid` | filet, à traiter | `surface` | 3:1 | 3,12:1 | oui |
| `error-solid` | filet, en retard | `surface` | 3:1 | 6,35:1 | oui |
| `upcoming-solid` | filet, à venir | `surface` | 3:1 | 3,58:1 | oui |
| `online-solid` | filet, app et paiement en ligne | `surface` | 3:1 | 5,26:1 | oui |
| `focus` | focus | `background` | 3:1 | 15,57:1 | oui |
<!-- jetons:fin -->

Le filet `line-strong` d'une Carte compacte sans sujet est décoratif et n'est pas tenu à 3:1 : l'indication, en texte, fait reconnaître le contrôle (WCAG 1.4.11).

## À faire / À éviter

- **À faire** · Floor · relecture `one-color-one-subject` : « Encaissé » en vert, « Reste à encaisser » en orange, « En retard » en rose, sur l'Accueil comme dans une fiche.
- **À éviter** · Floor · relecture `one-color-one-subject` : cinq couleurs pour cinq catégories d'âge, ou une couleur choisie pour égayer la rangée.
- **À faire** · Reflex · relecture `click-cue` : « Voir » ou « Filtrer » sous le texte de chaque Carte pressable.
- **À éviter** · Reflex · relecture `key-figures-band` : une Carte à « — », ou pour une fonction que le Club n'a pas ouverte.
- **À éviter** · Reflex · relecture `hard-shadow-misused` : l'ombre dure sous une Carte de chiffres.
- **À éviter** · Floor · test `contrast-pairs` : du texte sur l'aplat du sujet, ou le filet d'un sujet sur la Teinte du Thème.
- **À éviter** · Reflex · relecture : un chiffre écrit à la couleur du sujet ; il reste en `text`.

## Jetons consommés

<!-- jetons:debut carte-de-chiffres-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief |
| `radius-card` | 8 px | le rayon |
| `radius-full` | 9999 px | la pastille |
| `chrome` | `#004aad` | le filet du sujet « Club » |
| `theme-tint` | `#e1e7ff` | la pastille du sujet « Club » ; le fond de la Carte choisie |
| `theme-tint-strong` | `#cad7fc` | le fond de la Carte choisie, au survol |
| `colored-text` | `#004aad` | l'icône du sujet « Club », l'indication, le contenu de la Carte choisie |
| `success` | `#0f5f3a` | l'icône, argent reçu |
| `success-tint` | `#c1f0d5` | la pastille, argent reçu |
| `success-solid` | `#139961` | le filet, argent reçu |
| `warning` | `#7a4300` | l'icône, à traiter |
| `warning-tint` | `#ffe4c0` | la pastille, à traiter |
| `warning-solid` | `#d37b00` | le filet, à traiter |
| `error` | `#96184f` | l'icône, en retard |
| `error-tint` | `#ffd4e9` | la pastille, en retard |
| `error-solid` | `#ad2762` | le filet, en retard |
| `upcoming` | `#0a5872` | l'icône, à venir |
| `upcoming-tint` | `#bfe9f9` | la pastille, à venir |
| `upcoming-solid` | `#1191b7` | le filet, à venir |
| `online` | `#662493` | l'icône, app et paiement en ligne |
| `online-tint` | `#f1d6fe` | la pastille, app et paiement en ligne |
| `online-solid` | `#8d49c8` | le filet, app et paiement en ligne |
| `line-strong` | `#b9c2cc` | le filet d'une Carte compacte sans sujet |
| `text` | `#15191e` | le chiffre et le libellé |
| `text-muted` | `#56616e` | le détail |
| `font-display` | `"Fjalla One", sans-serif` | le chiffre |
| `font-text` | `"DM Sans", sans-serif` | le libellé, le détail, l'indication |
| `font-weight-semibold` | 600 | le libellé, l'indication |
| `font-size-title-1` | 30 px | le chiffre |
| `line-height-title-1` | 36 px | le chiffre |
| `font-size-title-2` | 22 px | le chiffre de la variante compacte |
| `line-height-title-2` | 28 px | le chiffre de la variante compacte |
| `font-size-body-dense` | 14 px | le libellé, l'indication |
| `line-height-body-dense` | 20 px | le libellé, l'indication |
| `font-size-detail` | 13 px | le détail |
| `line-height-detail` | 18 px | le détail |
| `space-4` | 4 px | l'écart avant l'indication, et entre son icône et son texte |
| `space-8` | 8 px | l'écart sous la pastille ; le retrait des côtés, variante compacte |
| `space-12` | 12 px | le retrait du haut et du bas, variante compacte |
| `space-16` | 16 px | le retrait |
| `target-touch` | 48 px | la cible minimale dans l'app |
| `duration-fast` | 100 ms | le changement de couleur |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
<!-- jetons:fin -->

Les 44 px de la pastille et les 4 px du filet sont propres à ce Composant, sans jeton. La pastille se pose en `rem` sur le web, pour suivre la taille du texte.

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSNumberCard`, avec `value`, `label`, `detail`, `icon` et `subject` | un `Container` à `WsTokens.shadowSoft` ; un `InkWell` sans ondulation sous `Semantics(link: true)` ou `Semantics(button: true, toggled:)` | code partagé des Applications, `webisport/lib/core/widgets/` (`webisport_design` ne livre aucun widget, ADR 0011) |
| PHP | `.ws-number-card`, modificateurs `--success`, `--warning`, `--error`, `--upcoming`, `--online`, `--compact` | `<div>`, `<a href>` ou `<button type="button" aria-pressed>` natifs | le plugin, tableau de bord |
| React | `<NumberCard value="6" label="À contacter" compact pressed={…} />` | `<div>`, le lien du routeur ou `<button aria-pressed>`, aucune primitive de Base UI (ADR 0013) | Webigestion (le paquet ne livre aucun Composant React) |

Les conventions communes (rayons, focus, typographie, espacements) sont celles de la Fiche [Bouton](bouton.md).

## Migration

La Carte de chiffres remplace la part Carte de `render_stat_card` ; la [Bande de chiffres](bande-de-chiffres.md) qui la porte en remplace le reste.
