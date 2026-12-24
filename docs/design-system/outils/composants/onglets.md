---
nom: Onglets
statut: Spécifiée
identifiant: [Tabs]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: Plusieurs vues de même niveau d'une fiche ou d'un écran, une à la fois, l'onglet choisi à la Teinte du Thème, souligné.
---

# Onglets

## Usage

Les Onglets partagent une fiche ou un écran en vues de même niveau : les Échanges, Brouillons, Jalons et Journal d'un Club dans Webigestion, les volets d'un membre ou d'un événement dans le tableau de bord, les Actus, Groupes et Annuaire du fil social dans l'app.

- Une vue par onglet ; l'onglet ne change que ce qui est dessous. Le titre de la page et ses actions restent.
- Pour filtrer une liste, prendre les [Puces de filtre](puces-de-filtre.md) : un onglet n'est pas un filtre.
- Pour changer la présentation des mêmes données sous un onglet (la Table ou le Graphe des Tâches), prendre le [Choix de la vue](choix-de-la-vue.md), jamais des Onglets imbriqués.
- Pour aller d'une page à une autre, prendre la [Barre latérale](barre-laterale.md), ou la variante Navigation ci-dessous.
- De deux à six onglets ; au-delà, la fiche se découpe.
- Les Onglets se posent sur le contenu clair. La navigation sur le chrome (la navigation basse de l'app, son onglet actif en aplat d'accent) appartient au Modèle Enveloppe, pas à ce Composant.

## Anatomie

1. **Liste d'onglets** : une rangée posée sur un filet `line` de 1 px, sur toute la largeur de la zone. Écart de `space-4` entre deux onglets.
2. **Onglet** : même hauteur que le [Bouton](bouton.md), `control-height` (40 px) sur le web, retrait de `space-16` de chaque côté, coins hauts au rayon `radius-control` ; le libellé en DM Sans `font-size-body-dense` et `line-height-body-dense`, `font-weight-semibold`, en casse normale, en `text` (le libellé d'un contrôle, arbitrage de Victor, #24). La graisse ne change pas au choix, pour que la rangée ne bouge pas.
3. **Icône** (facultative) : Material Symbols Rounded de 20 px avant le libellé, au contour, pleine sur l'onglet choisi ; écart de `space-8`.
4. **Compteur** (facultatif) : après le libellé (« Brouillons » et 3 Brouillons à relire), écart de `space-8` ; son dessin est celui du [Compteur](compteur.md).
5. **Marque de l'onglet choisi** : le fond de l'onglet à la Teinte du Thème, `theme-tint`, et dessous, posé sur le filet, un soulignement de la largeur de l'onglet, 3 px en `colored-text` (2 px se perdent sous un libellé semi-gras). La teinte se voit de loin, le soulignement dit le choix sans elle.
6. **Panneau** : le contenu de l'onglet choisi, seul rendu ; il est séparé de la liste par l'écart entre deux Cartes : `space-24` sur le web, `space-16` dans l'app.

<!-- exemple onglets:vue -->

<!-- exemple onglets:icones -->

## Variantes

| Variante | Pour | Ce qui change |
|---|---|---|
| Vue (défaut) | des vues d'une même page, sans changer de page (la fiche d'un Club dans Webigestion, le fil social de l'app) | patron ARIA `tablist`, un panneau par onglet |
| Navigation | des onglets dont chacun est une page à son adresse | même dessin ; des liens dans un `<nav>`, l'onglet de la page courante porte `aria-current="page"` ; pas de panneau ni de flèches (arbitrage de Victor, #24 ; le tableau de bord recharge la page à chaque onglet) |

Dans l'app, les Onglets ont la hauteur `target-touch` (48 px), comme toute cible.

<!-- exemple onglets:navigation -->

<!-- exemple onglets:app -->

## États

| État | Rendu | Contraste mesuré |
|---|---|---|
| Repos | libellé et icône `text`, sans soulignement | `text` sur `background` ou `surface`, 4,5:1 |
| Survol | soulignement de 3 px en `line-strong`, décoratif ; sur l'onglet choisi, fond `theme-tint-strong` | le même libellé |
| Choisi | fond `theme-tint`, libellé et icône `colored-text`, icône pleine, soulignement `colored-text` ; `aria-selected="true"` | `colored-text` sur `theme-tint`, 4,5:1 pour le libellé, 3:1 pour le soulignement |
| Focus | l'anneau double `focus` et `focus-backing` autour de l'onglet, instantané | `focus` sur `background` ou `surface`, 3:1 |
| Appui (app) | comme le choix, sans éclaboussure d'encre | le même |
| Désactivé | aucun : un onglet sans contenu reste choisissable et montre son [État vide](etat-vide.md) (arbitrage de Victor, #24 ; un onglet désactivé ne dit pas pourquoi ; l'État vide, si) | — |

Le choix ne repose pas sur la seule couleur : le soulignement et l'icône pleine le doublent (WCAG 1.4.1).

<!-- exemple onglets:etats -->

## Comportement

- **Clavier** (variante Vue) : un seul onglet est dans l'ordre du Tab, celui qui est choisi. Les flèches gauche et droite passent à l'onglet voisin et le choisissent (activation automatique), en boucle ; Début et Fin vont au premier et au dernier. Tab passe ensuite au panneau.
- **Chargement** : un panneau qui charge ses données montre un [Squelette](squelette.md) ; le choix de l'onglet, lui, est immédiat.
- **Adresse** : l'appelant peut refléter l'onglet choisi dans l'adresse (`?onglet=brouillons`), pour qu'un lien ouvre la fiche sur cet onglet ; les Onglets restent une `tablist`.
- **Largeur** : en colonne étroite, la liste défile à l'horizontale, sans flèches ni fondu sur les bords ; l'onglet choisi est ramené dans la vue.
- **Mouvement** : la marque glisse d'un onglet à l'autre par sa position, en `duration-medium` et `easing-enter` ; sous le mouvement réduit, elle change de place sans glisser.
- **App** : un toucher choisit l'onglet ; le panneau change sans glissement latéral (arbitrage de Victor, #24 ; glisser d'un panneau à l'autre, comme le permet `TabBarView`, entrerait en conflit avec les listes qui défilent à l'horizontale).

<!-- exemple onglets:defilement -->

## Rédaction

- **Règle** · Reflex · relecture : un libellé d'onglet est un nom court, sans verbe (« Échanges », « Journal »).
- **Règle** · Reflex · relecture : un nombre qui attend la personne se dit par le Compteur de l'onglet, jamais dans le libellé (« Brouillons (3) »).
- **Règle** · Reflex · relecture : les libellés d'une même liste sont de même nature, tous au pluriel ou tous au singulier.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 3.3, 7.1, 7.3, 10.7, 12.8.

- **Variante Vue** : patron ARIA `tablist`, nommé (« Fiche du Club ») ; chaque `tab` porte `aria-selected` et `aria-controls` ; chaque `tabpanel` est nommé par son onglet et prend le focus (`tabindex="0"`) s'il n'a pas de contrôle.
- **Variante Navigation** : un `<nav>` nommé, des liens, `aria-current="page"` sur la page courante.
- **Flutter** : `TabBar` annonce l'onglet et sa position ; le Compteur est ajouté au libellé sémantique.
- Les icônes sont décoratives ; le Compteur se lit avec le libellé (« Brouillons, 3 à relire »). Sur le web, ce nom est un seul texte masqué visuellement dans l'onglet, et le libellé et le Compteur visibles sont masqués aux technologies d'assistance (`aria-hidden="true"`), pour que Chromium ne lise pas « Brouillons , 3 à relire » (`composed-accessible-name`, Fondation [Accessibilité](../../socle/fondations/accessibilite.md)). Un onglet sans Compteur garde son libellé visible pour nom.
- Un onglet est une cible d'au moins 24 × 24 px sur le web, 48 × 48 dp dans l'app (`touch-target-too-small`).

| Touche | Effet |
|---|---|
| Tab | entre sur l'onglet choisi, puis passe au panneau |
| Gauche, Droite | onglet précédent ou suivant, choisi |
| Début, Fin | premier, dernier onglet, choisi |

Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

<!-- jetons:debut onglets-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | repos | `background` | 4,5:1 | 15,57:1 | oui |
| `text` | repos | `surface` | 4,5:1 | 17,33:1 | oui |
| `colored-text` | choisi, libellé | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `colored-text` | choisi, libellé au survol | `theme-tint-strong` | 4,5:1 | 5,66:1 | oui |
| `colored-text` | choisi, soulignement | `theme-tint` | 3:1 | 6,61:1 | oui |
| `colored-text` | choisi, soulignement | `background` | 3:1 | 7,17:1 | oui |
| `focus` | focus | `background` | 3:1 | 15,57:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

## À faire / À éviter

- **À faire** · Floor · relecture `colored-text-role` : souligner l'onglet choisi en `colored-text`, jamais à l'accent ni dans une teinte de l'accent.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : un onglet choisi marqué par la seule Teinte du Thème, sans soulignement.
- **À faire** · Finish · relecture `active-icon-filled` : l'icône pleine sur le seul onglet choisi.
- **À éviter** · Floor · lint `gradient-or-glow` : une ombre floue sous la liste d'onglets, comme celle de `SocialTopBar`.
- **À faire** · Floor · test `touch-target-too-small` : des onglets de 48 dp de haut dans l'app.
- **À éviter** · Reflex · relecture : des onglets pour filtrer une liste ; les Puces de filtre le font.
- **À éviter** · Floor · lint `deprecated-element` : garder `.webisport-nav-pills` après la migration du tableau de bord.

## Jetons consommés

<!-- jetons:debut onglets-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `text` | `#15191e` | les libellés au repos |
| `colored-text` | `#004aad` | le libellé, l'icône et le soulignement de l'onglet choisi |
| `theme-tint` | `#e1e7ff` | le fond de l'onglet choisi |
| `theme-tint-strong` | `#cad7fc` | le même, au survol |
| `line` | `#dde2e7` | le filet sous la liste |
| `line-strong` | `#b9c2cc` | le soulignement au survol |
| `background` | `#eef1f4` | le fond, dans un écran |
| `surface` | `#fcfdfe` | le fond, dans une Carte |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
| `font-text` | `"DM Sans", sans-serif` | les libellés |
| `font-size-body-dense` | 14 px | les libellés |
| `line-height-body-dense` | 20 px | les libellés |
| `font-weight-semibold` | 600 | les libellés |
| `radius-control` | 4 px | les coins hauts d'un onglet |
| `space-4` | 4 px | entre deux onglets |
| `space-8` | 8 px | entre l'icône, le libellé et le Compteur |
| `space-16` | 16 px | le retrait d'un onglet ; entre la liste et le panneau, dans l'app |
| `space-24` | 24 px | entre la liste et le panneau, sur le web |
| `control-height` | 40 px | la hauteur d'un onglet sur le web |
| `target-touch` | 48 px | la hauteur d'un onglet dans l'app |
| `target-pointer` | 24 px | la cible minimale sur le web |
| `duration-medium` | 180 ms | le glissement de la marque |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | le glissement de la marque |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSTabs` | `TabBar` et le panneau choisi, habillés par le `TabBarTheme` du `ThemeData` de `webisport_design` (marque à `theme-tint`, soulignement et libellé en `colored-text`, sans éclaboussure) | le code partagé des apps (`webisport/lib`) |
| React | `Tabs` | variante Vue : `Tabs` de Base UI (`Tabs.Root`, `Tabs.List`, `Tabs.Tab`, `Tabs.Indicator`, `Tabs.Panel`), avec l'activation au focus, car le HTML n'a pas d'onglets natifs (ADR 0013 ; cette Fiche fait entrer la primitive) ; variante Navigation : `<nav>` et liens du routeur | Webigestion |
| PHP | `.ws-tabs` | des `<button role="tab">` et leurs panneaux, et le clavier en JS du tableau de bord ; la variante Navigation en liens | `plugin-webisport` |

## Migration

Les Onglets remplacent `SocialTopBar` et `TopBarItem` dans l'app, et `render_tabs`, `Webisport_Dashboard_Tabs`, `.webisport-nav-pills`, `match-kind-tabs` et `pub-type-tabs` dans le tableau de bord. `render_tabs` en mode client devient la variante Vue, `Webisport_Dashboard_Tabs` en mode serveur la variante Navigation.

Disparaît à la migration : la navigation verticale d'une fiche de membre (`Webisport_Dashboard_Tabs::sidebar`) ; la fiche passe aux Onglets horizontaux du Modèle [Liste et sa fiche](../modeles/liste-et-sa-fiche.md) (arbitrage de Victor, #24).
