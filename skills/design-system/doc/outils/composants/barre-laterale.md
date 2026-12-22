---
nom: Barre latérale
statut: Spécifiée
identifiant: [Sidebar]
plateformes: [php, react]
theme: [chrome]
resume: La navigation principale d'un Support web des Outils, au chrome sur toute la hauteur, qui porte l'Écusson du Club ou l'Emblème de Webisport, marque la page courante et devient un tiroir sur téléphone.
---

# Barre latérale

## Usage

La Barre latérale porte la navigation principale du tableau de bord et de Webigestion : leurs grandes pages, rangées en groupes. Elle fait la colonne de gauche du Modèle [Enveloppe](../modeles/enveloppe.md), qui l'assemble avec le contenu. Elle remplace `render_navigation` et la barre latérale Vuexy du tableau de bord (ADR 0005).

- Une seule par Support, toujours à gauche, au chrome sur toute la hauteur de l'écran : c'est la Signature 3 sur le web.
- Elle mène à des pages. Une vue dans une page passe par les [Onglets](onglets.md) ; une action, par un [Bouton](bouton.md) ou un [Menu](menu.md).
- Elle porte l'identité du Support, et une seule : l'Écusson du Club dans le tableau de bord d'un Club, l'Emblème et le nom « Webigestion » dans Webigestion (Fondation [Écusson](../../socle/fondations/ecusson.md), règle `emblem-on-club-support`).
- Ce qui attend la personne se dit par un [Compteur](compteur.md) sur l'entrée (« Brouillons » et ses 4 Brouillons à relire), jamais dans le libellé.
- Elle n'existe que sur le web. L'app garde son grand chrome et sa navigation basse, décrits par l'Enveloppe.

## Anatomie

1. **En-tête** : l'identité du Support, en lien vers son accueil.
   - Sur un Support d'un Club : l'Écusson à 38 px (Fondation Écusson), sur sa pastille claire quand son bord se perd sur le chrome, puis le nom court du Club en Fjalla One (`font-display`, `font-size-title-3`, capitales par le style), en `on-chrome`.
   - Sur un Support à l'identité Webisport : l'Emblème (au moins 24 px, avec sa zone d'un quart de sa taille), puis le nom du Support (« Webigestion »), dans le même style.
   - À droite du nom, le petit groupe de bandes (7).
2. **Navigation** : un `<nav>` nommé « Navigation principale », fait de groupes ; chaque groupe a un titre facultatif et une liste d'entrées. Écart de `space-24` entre deux groupes.
3. **Titre de groupe** : Fjalla One en `font-size-label` et `line-height-label`, capitales par le style, en `on-chrome` (écrit « Sur le terrain » dans la source, jamais « SUR LE TERRAIN » comme dans `render_navigation`).
4. **Entrée** : un lien de la hauteur du [Bouton](bouton.md), `control-height` (40 px), rayon `radius-control`, retrait `space-12` ; une icône Material Symbols Rounded de 20 px au contour, l'écart `space-12`, le libellé en DM Sans (`font-text`), `font-weight-semibold`, `font-size-body-dense` et `line-height-body-dense`, en casse normale, `on-chrome` (le libellé d'un contrôle, arbitrage de Victor, #24). Écart de `space-4` entre deux entrées.
5. **Compteur** (facultatif) : au bout de l'entrée, aligné à droite. Son dessin et ses couleurs sont ceux du [Compteur](compteur.md) ; zéro n'affiche rien.
6. **Pied** : la personne connectée, son [Portrait](portrait.md) et son nom, qui ouvrent un [Menu](menu.md) de ses actions (« Se déconnecter ») ; au pied, comme dans le prototype de Webigestion, elle laisse l'en-tête à l'identité (arbitrage de Victor, #24). Sur des données fictives, la Mention de démonstration s'y pose (« Données fictives », règle `demo-data-unmarked`).
7. **Bandes** : le petit groupe de l'en-tête de la barre latérale (3 bandes, épaisseur 4, cadre 84 × 38, Fondation [Signatures](../../socle/fondations/signatures.md)), décoratif, **dans l'en-tête**, à droite du nom du Club ou du Support, calé sur le bord droit de la Barre latérale. Il ne recouvre jamais l'Écusson, l'Emblème ni le nom : un nom long passe à la ligne avant de toucher les bandes. Il n'est pas au pied : une navigation de vingt entrées et plus n'y laisse pas la hauteur qu'il prendrait, et il recouvrirait les dernières entrées sur un écran bas (arbitrage de Victor, [#44](https://github.com/WebisportOrg/webisport-design/issues/44), d'après le prototype de la coquille du tableau de bord, plugin-webisport#142). C'est le seul groupe de bandes de l'écran (`bands-misused`) : le contenu n'en porte pas d'autre, et un [État vide](etat-vide.md) dans le contenu n'a pas de bandes ; il garde son icône et son texte (arbitrage de Victor, #24).
8. **Limite avec le contenu** : la Barre latérale n'a ni rayon ni filet. Le contenu clair qui la touche arrondit son seul coin haut gauche, celui qui touche la Barre latérale, en `radius-corner` ; les trois autres restent droits. C'est la Signature 3 : « le seul coin qui touche le chrome ; à droite quand le chrome est en haut, en haut à gauche sous une barre latérale » (arbitrage de Victor, #24). Le Modèle [Enveloppe](../modeles/enveloppe.md) le pose.

Largeur : 240 px dépliée, de quoi tenir « Club des partenaires » et son Compteur sans couper le libellé (arbitrage de Victor, #24).

## Variantes

| Variante | Où | Ce qui change |
|---|---|---|
| Dépliée (défaut) | au-dessus du point de rupture large | 240 px, icône et libellé de chaque entrée |
| Repliée | au-dessus du point de rupture large, au choix de la personne (le tableau de bord la propose déjà) | 64 px (arbitrage de Victor, #24 ; une icône de 20 px, son retrait et la cible) ; l'Écusson passe à 24 px, sa taille minimale ; le nom du Support, les titres de groupe et les bandes de l'en-tête disparaissent ; chaque libellé devient le nom accessible de son entrée et s'affiche en Infobulle au survol et au focus ; le Compteur se pose sur l'icône |
| Tiroir | sous le point de rupture large | le même contenu, bandes de l'en-tête comprises, dans un tiroir modal ouvert depuis une barre haute au chrome |

**Le point de rupture large** est celui du Modèle Enveloppe : 1024 px de fenêtre, sous lequel 240 px de Barre latérale laisseraient moins de 784 px au contenu d'une fiche à deux colonnes ; en dessous, la Barre latérale passe en tiroir (arbitrage de Victor, #24).

**La barre haute du téléphone**, au chrome, sur toute la largeur (son comportement au défilement est celui du Modèle [Enveloppe](../modeles/enveloppe.md)) : le bouton « Ouvrir la navigation » (icône `menu`, cible de 48 × 48 px, `target-touch`), l'Écusson à 24 px ou l'Emblème, et le nom du Club ou du Support en Fjalla One `font-size-title-3`, `on-chrome`. Pas de barre d'onglets en bas sur le web. Le titre de la page reste dans l'[En-tête de page](en-tete-de-page.md).

**Le tiroir** s'ouvre depuis la gauche, sur toute la hauteur, à la largeur de la Barre latérale dépliée (au plus la largeur de l'écran moins 48 px, pour laisser voir la page dessous). Il porte en tête le bouton « Fermer la navigation » (icône `close`), puis l'en-tête, la navigation et le pied. Il se pose sur le voile `scrim` (Fondation [Élévation](../fondations/elevation.md)), comme la [Fenêtre](fenetre.md).

## États

| État | Rendu | Contraste mesuré |
|---|---|---|
| Repos | libellé et icône `on-chrome`, sans fond | `on-chrome` sur `chrome`, 4,5:1 |
| Survol | libellé souligné, d'un trait de 1 px (arbitrage de Victor, #24 ; aucun rôle de lavis transparent n'existe sur le chrome, et un soulignement ne demande aucune couleur) | le même |
| Courante | fond `surface`, libellé `colored-text`, de la même graisse que les autres entrées, icône pleine en `colored-text` ; `aria-current` (comme le prototype et la colonne Thème de l'inventaire, « chrome » seul ; pas d'aplat d'accent, que deux couleurs de Club proches confondraient avec le chrome) | `colored-text` sur `surface`, 4,5:1 ; la forme `surface` sur `chrome`, 3:1 |
| Focus | l'anneau double `focus` et `focus-backing`, instantané ; sur le chrome, c'est le contre-anneau `focus-backing` qui se voit | `focus-backing` sur `chrome`, `focus` sur `surface`, 3:1 |
| Désactivé | aucun : une entrée que la personne ne peut pas ouvrir n'est pas montrée, comme `render_navigation` le fait déjà selon ses droits | — |

La page courante ne repose jamais sur la seule couleur : la forme claire et l'icône pleine la doublent (WCAG 1.4.1). Toutes les entrées sont en `font-weight-semibold`, le libellé d'un contrôle (arbitrage de Victor, #24) : la graisse ne distingue plus la courante.

## Comportement

- **Page courante** : désignée par l'appelant, d'après la route. L'entrée de la page porte `aria-current="page"` ; sur une fiche (un Club, un membre), l'entrée de sa liste reste courante avec `aria-current="true"`.
- **Grand écran** : la Barre latérale reste en place quand la page défile ; si sa navigation dépasse la hauteur de l'écran, elle défile seule, l'en-tête et le pied restent.
- **Repliée** : le bouton « Replier la navigation » (icône `left_panel_close`, `aria-expanded`), au pied, la replie ; « Déplier la navigation » la rouvre. Le choix est gardé par le navigateur, comme aujourd'hui (`webisport-sidebar-collapsed`).
- **Tiroir** : le bouton « Ouvrir la navigation » ouvre le tiroir en modale ; le focus va au bouton « Fermer la navigation ». Échap, ce bouton, un clic sur le voile ou le choix d'une entrée le ferment ; le focus revient au bouton d'ouverture (`modal-focus`). La page dessous est inerte tant qu'il est ouvert. Si l'écran passe au-dessus du point de rupture, le tiroir se ferme et la Barre latérale reprend sa place.
- **Mouvement** : le tiroir glisse depuis la gauche par sa position seule, en `duration-medium` et `easing-enter` à l'ouverture, `duration-fast` et `easing-exit` à la fermeture. Sous le mouvement réduit, il apparaît et disparaît sans glisser. Le passage de dépliée à repliée est instantané.
- **Pointeur et toucher** : une entrée se suit d'un clic ou d'un toucher sur toute sa largeur, Compteur compris.

## Rédaction

- **Règle** · Reflex · relecture : une entrée est le nom de la page qu'elle ouvre, celui de son En-tête de page, au pluriel pour une liste (« Clubs », « Brouillons »).
- **Règle** · Reflex · relecture : un titre de groupe nomme un domaine en un à trois mots (« Gérer », « Sur le terrain »), sans reprendre le nom d'une entrée.
- **Règle** · Floor · lint `uppercase-in-source` : un titre de groupe s'écrit en casse normale dans la source ; les capitales viennent du style.
- **Règle** · Reflex · relecture : le Compteur d'une entrée compte ce qui attend la personne, pas un total : « Brouillons » compte les Brouillons à relire.
- **Règle** · Floor · lint `icon-button-without-name` : les boutons d'icône de la Barre latérale disent un verbe et son objet (« Ouvrir la navigation », « Fermer la navigation », « Replier la navigation »).

## Accessibilité

**Critères RGAA** (4.1.2) : 1.1, 1.2, 3.1, 3.2, 3.3, 7.1, 7.3, 10.7, 12.1, 12.6, 12.7, 12.8.

- **Structure** : la Barre latérale est un `<header>` (repère `banner`) qui porte l'en-tête du Support et le `<nav aria-label="Navigation principale">` ; sur téléphone, la barre haute est ce `<header>` (arbitrage de Victor, #24 ; le Modèle [Enveloppe](../modeles/enveloppe.md) fixe les repères de la page). Chaque titre de groupe nomme sa liste (`aria-labelledby`) ; ce n'est pas un titre de la page.
- **Lien d'évitement** : « Aller au contenu » précède la Barre latérale dans l'ordre du focus ; l'Enveloppe le porte (RGAA 12.7).
- **Nom de l'en-tête** : le lien de l'en-tête se nomme par sa destination et reprend le texte visible (« Accueil du FC Exemple »). L'Écusson à côté du nom du Club est décoratif (`alt=""`), comme l'Emblème à côté de « Webigestion ».
- **Entrées** : les icônes sont décoratives (`aria-hidden="true"`) ; le libellé est toujours écrit, ou nom accessible dans la variante repliée. Le Compteur est lu avec le libellé (« Brouillons, 4 à relire ») : l'entrée porte ce nom en un seul texte masqué visuellement, et le libellé et le Compteur visibles sont masqués aux technologies d'assistance (`aria-hidden="true"`), pour que Chromium ne lise pas « Brouillons , 4 à relire » (`composed-accessible-name`, Fondation [Accessibilité](../../socle/fondations/accessibilite.md)). Une entrée sans Compteur garde son libellé visible pour nom.
- **Courante** : `aria-current`, doublé à l'écran par la forme claire et l'icône pleine.
- **Bandes** : masquées aux technologies d'assistance (`aria-hidden="true"`).
- **Tiroir** : un `<dialog>` modal nommé « Navigation principale », qui garde le focus, se ferme avec Échap et rend le focus à son bouton.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passe d'une entrée à l'autre, puis au pied |
| Entrée | suit l'entrée |
| Entrée, Espace sur « Ouvrir la navigation » | ouvre le tiroir |
| Échap | ferme le tiroir et rend le focus au bouton |

Les paires du Compteur sont mesurées dans sa Fiche. Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

<!-- jetons:debut barre-laterale-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `on-chrome` | repos, titre de groupe, nom du Support | `chrome` | 4,5:1 | 8,13:1 | oui |
| `colored-text` | courante, libellé et icône | `surface` | 4,5:1 | 7,98:1 | oui |
| `surface` | courante, la forme de l'entrée | `chrome` | 3:1 | 7,98:1 | oui |
| `focus-backing` | focus, sur le chrome | `chrome` | 3:1 | 8,13:1 | oui |
| `focus` | focus, sur l'entrée courante | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

## À faire / À éviter

- **À faire** · Floor · relecture `meaning-by-color-alone` : marquer l'entrée courante par sa forme claire et son icône pleine, en plus de sa couleur.
- **À éviter** · Floor · relecture `colored-text-role` : écrire l'entrée courante à l'accent sur sa forme claire ; elle prend `colored-text`.
- **À faire** · Floor · relecture `crest-misplaced` : poser l'Écusson sur sa pastille claire quand son bord se perd sur le chrome.
- **À éviter** · Floor · lint `crest-altered` : passer l'Écusson en blanc par un filtre pour qu'il ressorte sur le chrome.
- **À éviter** · Floor · lint `emblem-on-club-support` : l'Emblème ou Néo dans la Barre latérale du tableau de bord d'un Club.
- **À éviter** · Floor · relecture `powered-by-misplaced` : « Propulsé par Webisport » au pied de la Barre latérale d'un Club.
- **À faire** · Floor · relecture `modal-focus` : rendre le focus au bouton « Ouvrir la navigation » quand le tiroir se ferme.
- **À éviter** · Floor · relecture `bands-misused` : un second groupe de bandes dans le contenu d'un écran dont la Barre latérale porte déjà le sien.
- **À éviter** · Floor · relecture `bands-misused` : les bandes au pied de la Barre latérale, ou posées sur l'Écusson ou le nom du Support.
- **À faire** · Reflex · relecture : dire ce qui attend la personne par le Compteur de l'entrée, plutôt que dans son libellé (« Brouillons (4) »).
- **À éviter** · Finish · relecture `active-icon-filled` : des icônes pleines sur toutes les entrées.

## Jetons consommés

<!-- jetons:debut barre-laterale-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `chrome` | `#004aad` | le fond de la Barre latérale, de la barre haute et du tiroir |
| `on-chrome` | `#ffffff` | les libellés, les icônes, les titres de groupe, le nom du Support |
| `surface` | `#fcfdfe` | la forme de l'entrée courante |
| `colored-text` | `#004aad` | le libellé et l'icône de l'entrée courante |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau, seul visible sur le chrome |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
| `font-display` | `"Fjalla One", sans-serif` | le nom du Support, les titres de groupe |
| `font-size-title-3` | 19 px | le nom du Support |
| `line-height-title-3` | 24 px | le nom du Support |
| `font-size-label` | 13 px | les titres de groupe |
| `line-height-label` | 16 px | les titres de groupe |
| `font-text` | `"DM Sans", sans-serif` | les libellés des entrées |
| `font-size-body-dense` | 14 px | les libellés des entrées |
| `line-height-body-dense` | 20 px | les libellés des entrées |
| `font-weight-semibold` | 600 | les libellés des entrées |
| `control-height` | 40 px | la hauteur d'une entrée |
| `radius-control` | 4 px | la forme de l'entrée courante, le focus |
| `radius-corner` | 24 px | le coin du contenu sur la Barre latérale, posé par l'Enveloppe |
| `space-4` | 4 px | l'écart entre deux entrées |
| `space-12` | 12 px | le retrait d'une entrée, l'écart entre icône et libellé |
| `space-16` | 16 px | la marge intérieure de la Barre latérale |
| `space-24` | 24 px | l'écart entre deux groupes |
| `target-touch` | 48 px | le bouton « Ouvrir la navigation » sur téléphone |
| `duration-medium` | 180 ms | l'ouverture du tiroir |
| `duration-fast` | 100 ms | la fermeture du tiroir |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | l'ouverture du tiroir |
| `easing-exit` | `cubic-bezier(0.4, 0, 1, 1)` | la fermeture du tiroir |
| `scrim` | `rgba(21, 25, 30, 0.55)` | le voile sous le tiroir |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| React | `Sidebar` | `<header>`, `<nav>` et des liens (le lien du routeur) ; le tiroir sur `<dialog>` ouvert par `showModal()`, qui donne l'inertie de la page, Échap et le retour du focus ; aucune primitive de Base UI (ADR 0013) | Webigestion |
| PHP | `.ws-sidebar` | le même HTML, rendu par le plugin à la place de `render_navigation` ; le tiroir sur `<dialog>` et la variante repliée en JS du tableau de bord (`core.js`) ; les icônes Tabler passent à Material Symbols Rounded | `plugin-webisport`, `include/dashboard/` |
| Flutter | — | pas de Barre latérale : l'app garde le grand chrome et la navigation basse de l'Enveloppe | — |
