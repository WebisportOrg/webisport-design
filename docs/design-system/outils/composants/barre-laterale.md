---
nom: Barre latérale
statut: Spécifiée
identifiant: [Sidebar]
plateformes: [php, react]
theme: [chrome, accent, dérivé]
resume: La navigation principale d'un Support web des Outils, au chrome sur toute la hauteur, qui porte l'Écusson du Club ou l'Emblème de Webisport, marque la page courante en blanc au filet d'accent, donne accès à l'Assistant et devient un tiroir sur téléphone.
---

# Barre latérale

## Usage

La Barre latérale porte la navigation principale du tableau de bord et de Webigestion : leurs grandes pages, rangées en groupes. Elle fait la colonne de gauche du Modèle [Enveloppe](../modeles/enveloppe.md), qui l'assemble avec le contenu.

- Une seule par Support, toujours à gauche, au chrome sur toute la hauteur de l'écran : c'est la Signature 3 sur le web. Elle n'a **ni bandes ni coin arrondi** (ADR 0016).
- Elle mène à des pages. Une vue dans une page passe par les [Onglets](onglets.md) ; une action, par un [Bouton](bouton.md) ou un [Menu](menu.md).
- Elle porte l'identité du Support, et une seule : l'Écusson du Club dans le tableau de bord d'un Club, l'Emblème et le nom « Webigestion » dans Webigestion (Fondation [Écusson](../../socle/fondations/ecusson.md), règle `emblem-on-club-support`).
- Ce qui attend la personne se dit par un [Compteur](compteur.md) sur l'entrée (« Brouillons » et ses 4 Brouillons à relire), jamais dans le libellé.
- Elle donne accès à l'Assistant, quand le Support en a un. Il n'a pas de bouton flottant, qui couvrirait l'écran.
- Elle n'existe que sur le web. L'app garde son grand chrome et sa navigation basse, décrits par l'Enveloppe.

## Anatomie

1. **En-tête** : l'identité du Support, en lien vers son accueil.
   - Sur un Support d'un Club : l'Écusson à 38 px (Fondation Écusson), sur sa pastille claire quand son bord se perd sur le chrome, puis le nom court du Club en Fjalla One (`font-display`, `font-size-title-3`, capitales par le style), en `on-chrome`.
   - Sur un Support à l'identité Webisport : l'Emblème (au moins 24 px, avec sa zone d'un quart de sa taille), puis le nom du Support (« Webigestion »), dans le même style.
2. **Navigation** : un `<nav>` nommé « Navigation principale », fait de groupes ; chaque groupe a un titre facultatif et une liste d'entrées. Écart de `space-24` entre deux groupes.
3. **Titre de groupe** : Fjalla One en `font-size-label` et `line-height-label`, capitales par le style, en `on-chrome` (écrit « Sur le terrain » dans la source, jamais « SUR LE TERRAIN »).
4. **Entrée** : un lien de la hauteur du [Bouton](bouton.md), `control-height` (40 px), rayon `radius-control`, retrait `space-12` ; une icône Material Symbols Rounded de 20 px au contour, l'écart `space-12`, le libellé en DM Sans (`font-text`), `font-weight-semibold`, `font-size-body-dense` et `line-height-body-dense`, en casse normale, `on-chrome` (le libellé d'un contrôle, arbitrage de Victor, #24). Écart de `space-4` entre deux entrées. L'entrée courante est une forme blanche (`surface`), et porte à sa gauche, collé au bord de la Barre latérale, un **filet d'accent** de 4 px (`space-4`), haut de 28 px, arrondi du côté de l'entrée au rayon `radius-control` : l'aplat exact de la seconde couleur du Club, un des rares emplois de l'accent (`accent-is-rare`).
5. **Compteur** (facultatif) : au bout de l'entrée, aligné à droite. Son dessin et ses couleurs sont ceux du [Compteur](compteur.md) ; zéro n'affiche rien.
6. **Assistant** (facultatif) : sous la navigation, au-dessus du pied, un [Bouton](bouton.md) sur le chrome, à filet `on-chrome`, sur toute la largeur moins le retrait, icône `auto_awesome` et libellé « Ouvrir l'Assistant ». C'est une action, pas une page : il n'est pas une entrée de la navigation, et n'est jamais marqué courant.
7. **Pied** : la personne connectée, son [Portrait](portrait.md) et son nom, qui ouvrent un [Menu](menu.md) de ses actions (« Se déconnecter ») ; au pied, elle laisse l'en-tête à l'identité (arbitrage de Victor, #24). Un filet de 1 px le sépare de la navigation, en `chrome-veil`. Sur des données fictives, la Mention de démonstration s'y pose (« Données fictives », règle `demo-data-unmarked`).
8. **Limite avec le contenu** : la Barre latérale n'a ni rayon ni filet, et le contenu clair qui la touche a des coins droits sur une page ordinaire. Seul l'en-tête au chrome d'un formulaire long rend un coin au contenu, posé par l'[En-tête de page](en-tete-de-page.md).

Largeur : 240 px dépliée, de quoi tenir « Club des partenaires » et son Compteur sans couper le libellé (arbitrage de Victor, #24).

<!-- exemple barre-laterale:depliee -->

## Variantes

| Variante | Où | Ce qui change |
|---|---|---|
| Dépliée (défaut) | au-dessus du point de rupture large | 240 px, icône et libellé de chaque entrée |
| Repliée | au-dessus du point de rupture large, au choix de la personne | 64 px (arbitrage de Victor, #24 ; une icône de 20 px, son retrait et la cible) ; l'Écusson passe à 24 px, sa taille minimale ; le nom du Support et les titres de groupe disparaissent ; « Ouvrir l'Assistant » devient un Bouton d'icône seule ; chaque libellé devient le nom accessible de son entrée et s'affiche en Infobulle au survol et au focus ; le Compteur se pose sur l'icône |
| Tiroir | sous le point de rupture large | le même contenu, sans l'Assistant, dans un tiroir modal ouvert depuis une barre haute au chrome |

**Le point de rupture large** est celui du Modèle Enveloppe : 1024 px de fenêtre, sous lequel 240 px de Barre latérale laisseraient moins de 784 px au contenu d'une fiche à deux colonnes ; en dessous, la Barre latérale passe en tiroir (arbitrage de Victor, #24).

**La barre haute du téléphone**, au chrome, sur toute la largeur (son comportement au défilement est celui du Modèle [Enveloppe](../modeles/enveloppe.md)) : le bouton « Ouvrir la navigation » (icône `menu`, cible de 48 × 48 px, `target-touch`), l'Écusson à 24 px ou l'Emblème, le nom du Club ou du Support en Fjalla One `font-size-title-3`, `on-chrome`, et à droite l'Assistant, un Bouton d'icône seule `auto_awesome` de 48 × 48 px, nommé « Ouvrir l'Assistant ». Pas de barre d'onglets en bas sur le web. Le titre de la page reste dans l'[En-tête de page](en-tete-de-page.md).

**Le tiroir** s'ouvre depuis la gauche, sur toute la hauteur, à la largeur de la Barre latérale dépliée (au plus la largeur de l'écran moins 48 px, pour laisser voir la page dessous). Il porte en tête le bouton « Fermer la navigation » (icône `close`), puis l'en-tête, la navigation et le pied. Il se pose sur le voile `scrim` (Fondation [Élévation](../fondations/elevation.md)), comme la [Fenêtre](fenetre.md).

<!-- exemple barre-laterale:repliee -->

<!-- exemple barre-laterale:telephone -->

## États

| État | Rendu | Contraste mesuré |
|---|---|---|
| Repos | libellé et icône `on-chrome`, sans fond | `on-chrome` sur `chrome`, 4,5:1 |
| Survol | un **voile clair** sous l'entrée, au rayon `radius-control` : `chrome-veil`, le blanc à 8 % ; le même sous « Ouvrir l'Assistant » | `on-chrome` sur `chrome` et `chrome-veil`, 4,5:1 |
| Courante | fond `surface`, filet d'`accent` au bord, libellé `colored-text`, de la même graisse que les autres entrées, icône pleine en `colored-text` ; `aria-current` | `colored-text` sur `surface`, 4,5:1 ; la forme `surface` sur `chrome`, 3:1 |
| Focus | l'anneau double `focus` et `focus-backing`, instantané ; sur le chrome, c'est le contre-anneau `focus-backing` qui se voit | `focus-backing` sur `chrome`, `focus` sur `surface`, 3:1 |
| Désactivé | aucun : une entrée que la personne ne peut pas ouvrir n'est pas montrée | — |

**Le voile ne s'emploie pas plus fort.** La chaîne contrôle le libellé sur le chrome voilé, sous chaque Thème de référence, et n'écrit rien s'il passe sous 4,5:1 (`contrast-pairs`). Au 12 %<!-- provenance:debut --> du prototype<!-- provenance:fin -->, il tombait à 4,23:1 sous « Vert et blanc » et à 4,43:1 sous « Rouge proche de l'erreur » ; à 8 %, le plus bas est 4,56:1. Un Club hors de ces Thèmes, dont le chrome tient le blanc à 4,5:1 tout juste, passerait un peu dessous le temps du survol.

Le filet d'accent est décoratif : sous « Deux couleurs trop proches », il se voit à peine sur le chrome, et la forme blanche suffit. Un accent blanc y est permis, puisqu'il est sur le chrome.

La page courante ne repose jamais sur la seule couleur : la forme claire et l'icône pleine la doublent (WCAG 1.4.1). Toutes les entrées sont en `font-weight-semibold`, le libellé d'un contrôle (arbitrage de Victor, #24) : la graisse ne distingue plus la courante.

<!-- exemple barre-laterale:etats -->

## Comportement

- **Page courante** : désignée par l'appelant, d'après la route. L'entrée de la page porte `aria-current="page"` ; sur une fiche (un Club, un membre), l'entrée de sa liste reste courante avec `aria-current="true"`.
- **Grand écran** : la Barre latérale reste en place quand la page défile ; si sa navigation dépasse la hauteur de l'écran, elle défile seule, l'en-tête et le pied restent.
- **Repliée** : le bouton « Replier la navigation » (icône `left_panel_close`, `aria-expanded`), au pied, la replie ; « Déplier la navigation » la rouvre. Le choix est gardé par le navigateur.
- **Tiroir** : le bouton « Ouvrir la navigation » ouvre le tiroir en modale ; le focus va au bouton « Fermer la navigation ». Échap, ce bouton, un clic sur le voile ou le choix d'une entrée le ferment ; le focus revient au bouton d'ouverture (`modal-focus`). La page dessous est inerte tant qu'il est ouvert. Si l'écran passe au-dessus du point de rupture, le tiroir se ferme et la Barre latérale reprend sa place.
- **Assistant** : le Bouton ouvre l'Assistant à la demande ; rien ne flotte sur l'écran avant. À sa fermeture, le focus revient au Bouton. Dans l'Assistant, seule la Rédaction du design system s'applique.
- **Mouvement** : le tiroir glisse depuis la gauche par sa position seule, en `duration-slow` (280 ms), avec `easing-enter` à l'ouverture et `easing-exit` à la fermeture. Sous le mouvement réduit, il apparaît et disparaît sans glisser. Le voile du survol change en `duration-fast`. Le passage de dépliée à repliée est instantané.
- **Pointeur et toucher** : une entrée se suit d'un clic ou d'un toucher sur toute sa largeur, Compteur compris.

## Rédaction

- **Règle** · Reflex · relecture : une entrée est le nom de la page qu'elle ouvre, celui de son En-tête de page, au pluriel pour une liste (« Clubs », « Brouillons »).
- **Règle** · Reflex · relecture : un titre de groupe nomme un domaine en un à trois mots (« Gérer », « Sur le terrain »), sans reprendre le nom d'une entrée.
- **Règle** · Floor · lint `uppercase-in-source` : un titre de groupe s'écrit en casse normale dans la source ; les capitales viennent du style.
- **Règle** · Reflex · relecture : le Compteur d'une entrée compte ce qui attend la personne, pas un total : « Brouillons » compte les Brouillons à relire.
- **Règle** · Floor · lint `icon-button-without-name` : les boutons d'icône de la Barre latérale disent un verbe et son objet (« Ouvrir la navigation », « Fermer la navigation », « Replier la navigation », « Ouvrir l'Assistant »).
- **Règle** · Reflex · relecture `button-label` : l'Assistant s'ouvre par « Ouvrir l'Assistant », jamais par une icône d'étoiles seule sur grand écran.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.1, 1.2, 3.1, 3.2, 3.3, 7.1, 7.3, 10.7, 12.1, 12.6, 12.7, 12.8.

- **Structure** : la Barre latérale est un `<header>` (repère `banner`) qui porte l'en-tête du Support et le `<nav aria-label="Navigation principale">` ; sur téléphone, la barre haute est ce `<header>` (arbitrage de Victor, #24 ; le Modèle [Enveloppe](../modeles/enveloppe.md) fixe les repères de la page). Chaque titre de groupe nomme sa liste (`aria-labelledby`) ; ce n'est pas un titre de la page.
- **Lien d'évitement** : « Aller au contenu » précède la Barre latérale dans l'ordre du focus ; l'Enveloppe le porte (RGAA 12.7).
- **Nom de l'en-tête** : le lien de l'en-tête se nomme par sa destination et reprend le texte visible (« Accueil du FC Exemple »). L'Écusson à côté du nom du Club est décoratif (`alt=""`), comme l'Emblème à côté de « Webigestion ».
- **Entrées** : les icônes sont décoratives (`aria-hidden="true"`) ; le libellé est toujours écrit, ou nom accessible dans la variante repliée. Le Compteur est lu avec le libellé (« Brouillons, 4 à relire ») : l'entrée porte ce nom en un seul texte masqué visuellement, et le libellé et le Compteur visibles sont masqués aux technologies d'assistance (`aria-hidden="true"`), pour que Chromium ne lise pas « Brouillons , 4 à relire » (`composed-accessible-name`, Fondation [Accessibilité](../../socle/fondations/accessibilite.md)). Une entrée sans Compteur garde son libellé visible pour nom.
- **Courante** : `aria-current`, doublé à l'écran par la forme claire et l'icône pleine.
- **Filet d'accent** : décoratif, un pseudo-élément sans texte.
- **Assistant** : un `<button>` hors du `<nav>` ; il suit la navigation dans l'ordre du Tab.
- **Tiroir** : un `<dialog>` modal nommé « Navigation principale », qui garde le focus, se ferme avec Échap et rend le focus à son bouton.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passe d'une entrée à l'autre, puis à l'Assistant et au pied |
| Entrée | suit l'entrée |
| Entrée, Espace sur « Ouvrir la navigation » | ouvre le tiroir |
| Échap | ferme le tiroir et rend le focus au bouton |

Les paires du Compteur sont mesurées dans sa Fiche. Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

<!-- jetons:debut barre-laterale-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `on-chrome` | repos, titre de groupe, nom du Support | `chrome` | 4,5:1 | 8,13:1 | oui |
| `on-chrome` | survol | `chrome` + `chrome-veil` | 4,5:1 | 6,77:1 | oui |
| `colored-text` | courante, libellé et icône | `surface` | 4,5:1 | 7,98:1 | oui |
| `surface` | courante, la forme de l'entrée | `chrome` | 3:1 | 7,98:1 | oui |
| `focus-backing` | focus, sur le chrome | `chrome` | 3:1 | 8,13:1 | oui |
| `focus` | focus, sur l'entrée courante | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

## À faire / À éviter

- **À faire** · Floor · relecture `meaning-by-color-alone` : marquer l'entrée courante par sa forme blanche et son icône pleine, en plus de sa couleur.
- **À éviter** · Floor · relecture `colored-text-role` : écrire l'entrée courante à l'accent sur sa forme claire ; elle prend `colored-text`.
- **À faire** · Floor · relecture `crest-misplaced` : poser l'Écusson sur sa pastille claire quand son bord se perd sur le chrome.
- **À éviter** · Floor · lint `crest-altered` : passer l'Écusson en blanc par un filtre pour qu'il ressorte sur le chrome.
- **À éviter** · Floor · lint `emblem-on-club-support` : l'Emblème ou Néo dans la Barre latérale du tableau de bord d'un Club.
- **À éviter** · Floor · relecture `powered-by-misplaced` : « Propulsé par Webisport » au pied de la Barre latérale d'un Club.
- **À faire** · Floor · relecture `modal-focus` : rendre le focus au bouton « Ouvrir la navigation » quand le tiroir se ferme.
- **À éviter** · Reflex · relecture `bands-misused` : des bandes dans la Barre latérale, en tête ou au pied.
- **À faire** · Reflex · relecture `accent-is-rare` : l'accent sur le seul filet de l'entrée courante, jamais en fond d'une entrée.
- **À éviter** · Reflex · relecture : un bouton flottant pour l'Assistant, qui couvre le contenu.
- **À faire** · Reflex · relecture : dire ce qui attend la personne par le Compteur de l'entrée, plutôt que dans son libellé (« Brouillons (4) »).
- **À éviter** · Finish · relecture `active-icon-filled` : des icônes pleines sur toutes les entrées.

## Jetons consommés

<!-- jetons:debut barre-laterale-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `chrome` | `#004aad` | le fond de la Barre latérale, de la barre haute et du tiroir |
| `on-chrome` | `#ffffff` | les libellés, les icônes, les titres de groupe, le nom du Support, le filet du Bouton de l'Assistant |
| `chrome-veil` | `rgba(255, 255, 255, 0.08)` | le voile du survol ; le filet au-dessus du pied |
| `accent` | `#da1212` | le filet de l'entrée courante |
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
| `space-4` | 4 px | l'écart entre deux entrées ; la largeur du filet d'accent |
| `space-12` | 12 px | le retrait d'une entrée, l'écart entre icône et libellé |
| `space-16` | 16 px | la marge intérieure de la Barre latérale |
| `space-24` | 24 px | l'écart entre deux groupes |
| `target-touch` | 48 px | les boutons « Ouvrir la navigation » et « Ouvrir l'Assistant » sur téléphone |
| `duration-slow` | 280 ms | l'ouverture et la fermeture du tiroir |
| `duration-fast` | 100 ms | le voile au survol |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | l'ouverture du tiroir |
| `easing-exit` | `cubic-bezier(0.4, 0, 1, 1)` | la fermeture du tiroir |
| `scrim` | `rgba(21, 25, 30, 0.55)` | le voile sous le tiroir |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| React | `Sidebar` | `<header>`, `<nav>` et des liens (le lien du routeur) ; le tiroir sur `<dialog>` ouvert par `showModal()`, qui donne l'inertie de la page, Échap et le retour du focus ; aucune primitive de Base UI (ADR 0013) | Webigestion |
| PHP | `.ws-sidebar` | le même HTML, rendu par le plugin ; le tiroir sur `<dialog>` et la variante repliée en JS du tableau de bord (`core.js`) | `plugin-webisport`, `include/dashboard/` |
| Flutter | — | pas de Barre latérale : l'app garde le grand chrome et la navigation basse de l'Enveloppe | — |

## Migration

La Barre latérale remplace `render_navigation` et la barre latérale Vuexy du tableau de bord (ADR 0005).

- Les titres de groupe que `render_navigation` écrit en capitales (« SUR LE TERRAIN ») passent en casse normale dans la source.
- `render_navigation` ne montre déjà que les entrées permises à la personne, et le tableau de bord propose déjà la variante repliée, gardée par le navigateur (`webisport-sidebar-collapsed`) : c'est gardé.
- L'Assistant quitte sa bulle flottante, qui couvrait l'écran.
- Les icônes Tabler passent à Material Symbols Rounded.
