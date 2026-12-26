---
nom: Compteur
statut: Spécifiée
identifiant: [Counter]
plateformes: [flutter, php, react]
theme: []
resume: Le nombre de choses à traiter, posé sur une icône ou à côté d'une entrée de navigation, en chiffres Fjalla One dans une pilule neutre.
---

# Compteur

## Usage

Le Compteur dit combien de choses attendent derrière une entrée : les articles du panier, les Brouillons à relire, les signalements à traiter.

- Il dit un **nombre**, rattaché à une entrée qu'on ouvre : une entrée de la Barre latérale, un Onglet, un bouton d'icône. Un **état** prend le [Statut](statut.md) ; un **classement** prend l'[Étiquette](etiquette.md).
- Un chiffre clé d'un écran (« 6 à contacter ») n'est pas un Compteur : il se lit dans la Bande de chiffres (`key-figures-band`).
- Un nombre dans une phrase ou une cellule de Table reste du texte.
- Il n'apparaît que quand le nombre est supérieur à zéro. Il n'y a pas de Compteur sans nombre : un simple point de couleur ne dit pas ce qu'il signale.
- Il n'est pas interactif : c'est l'entrée qui le porte qu'on ouvre.

## Anatomie

1. **Pilule** : rayon `radius-full`, hauteur de 20 px (la hauteur de ligne `line-height-label` et deux fois `space-2`), largeur minimale égale à sa hauteur, pour qu'un seul chiffre tienne dans un rond ; marges `space-4` à gauche et à droite au-delà d'un chiffre. Sans bordure ni ombre.
2. **Nombre** : Fjalla One (`font-display`) avec les chiffres tabulaires (`tnum`), `font-size-label`, `line-height-label`, centré. Fjalla One porte les chiffres (Signature 1, ADR 0005).

Les couleurs de la pilule et du nombre dépendent du fond qui porte le Compteur (Variantes). Les conventions communes aux Composants des Outils (rayons, hauteurs, focus) sont dans la Fiche du [Bouton](bouton.md).

## Variantes

### Selon le fond

| Fond qui le porte | Pilule | Nombre | Exemples |
|---|---|---|---|
| clair (`surface`, `background`) | `text` | `surface` | un Onglet, une entrée active de la Barre latérale, un bouton d'icône sur le contenu, un Bouton rond de l'en-tête de l'app |
| le chrome | `surface` | `text` | une entrée au repos de la Barre latérale, un bouton d'icône posé à même le chrome |

<!-- exemple compteur:fond-clair -->

<!-- exemple compteur:sur-le-chrome -->

La pilule est neutre, à l'encre `text` sur fond clair et inversée en `surface` sur le chrome (arbitrage de Victor, #24) : l'inventaire ne donne au Compteur aucun rôle du Thème, l'accent d'un Club peut être n'importe quelle couleur, et l'`error` ferait d'un nombre de Brouillons une erreur. Le chrome tient toujours le blanc à 4,5:1 (ADR 0004), donc la pilule `surface` s'y détache sous tout Thème.

### Selon la place

| Place (`placement`) | Où | Pose |
|---|---|---|
| `inline` | après le libellé d'une entrée de navigation ou d'un Onglet | dans le flux, à `space-8` du libellé ; dans la Barre latérale, poussé au bout de l'entrée |
| `overlay` | sur un bouton d'icône (panier de l'app) | sur le coin haut droit de l'icône, qu'il ne couvre pas plus qu'au quart ; il reste dans la zone de toucher du bouton ; sur un Bouton rond de l'app, au coin haut droit du bouton, d'où il grandit vers l'extérieur avec le texte, pour ne pas couvrir l'icône |

<!-- exemple compteur:places -->

<!-- exemple compteur:app -->

### Plafond

Au-delà de 99, le Compteur affiche « 99+ » : une pilule plus large déséquilibrerait l'entrée, et le nombre exact se lit sur l'écran qu'elle ouvre.

<!-- exemple compteur:plafond -->

## États

Le Compteur n'a pas d'état interactif à lui : ni survol, ni focus, ni appui, ni désactivé. Il suit l'entrée qui le porte.

- **Entrée survolée ou appuyée** : il ne change pas.
- **Entrée active de la Barre latérale** : l'entrée passe sur un fond clair, et le Compteur prend la variante du fond clair.
- **Entrée désactivée** : elle n'affiche pas de Compteur ; ce qui est hors d'atteinte n'a rien à traiter.
- **Chargement** : pas de Compteur tant que le nombre n'est pas connu ; jamais un zéro ni un nombre deviné.
- **Changement** : le nombre change sans animation ; il ne rebondit pas et n'apparaît pas en fondu.

Les contrastes de chaque variante sont dans le tableau de la rubrique Accessibilité.

## Comportement

Aucun : le Compteur ne prend pas le focus et ne réagit ni au pointeur ni au toucher ; l'entrée qui le porte garde sa cible (`target-pointer` sur le web, `target-touch` dans l'app) et son anneau de focus. Il ne s'anime pas, ce qui tient sous le mouvement réduit. Il grandit avec le texte agrandi par le système, sans être plafonné.

## Rédaction

- **Règle** · Reflex · relecture : le nom accessible de l'entrée dit le nombre et ce qu'il compte (« Brouillons, 4 à relire », « Ouvrir le panier, 3 articles ») ; le chiffre seul ne dit pas ce qu'il compte.
- **Règle** · Reflex · relecture : au-delà de 99, le Compteur affiche « 99+ » et le nom accessible dit « plus de 99 ».
- **Règle** · Reflex · relecture `aligned-figures` : le nombre est en Fjalla One avec `tnum`, jamais en DM Sans.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2 (contraste du texte), 3.3 (contraste des éléments graphiques), 6.1 (liens explicites), 11.9 (intitulé des boutons), 10.4 (texte agrandi à 200 %).

- **Nom** : le Compteur n'a pas de nom propre ; son nombre entre dans le nom accessible de l'entrée qui le porte. Sur le web, l'entrée porte son nom entier en **un seul texte masqué visuellement** (« Brouillons, 4 à relire »), et son libellé visible comme le chiffre du Compteur sont masqués aux technologies d'assistance (`aria-hidden="true"`) : un texte masqué « , 4 à relire » posé après le libellé serait lu « Brouillons , 4 à relire », Chromium insérant une espace avant chaque bloc (`composed-accessible-name`, Fondation [Accessibilité](../../socle/fondations/accessibilite.md)). Pas d'`aria-label` sur le `<span>` du Compteur : un élément sans rôle ne le porte pas. Dans Flutter, le Compteur est exclu (`ExcludeSemantics`) et l'entrée porte le libellé complet dans son `Semantics`.
- **Changement** : un Compteur qui change n'est pas une région live ; c'est l'Annonce de l'action (« Article ajouté au panier ») qui informe.
- **Clavier** : aucune touche ; le Compteur n'est pas interactif.

Contrastes par état. Le Compteur n'a que l'état de repos, dans ses deux variantes de fond. La pilule est mesurée contre le fond qui la porte (3:1), le nombre contre la pilule (4,5:1).

<!-- jetons:debut compteur-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `surface` | fond clair, nombre | `text` | 4,5:1 | 17,33:1 | oui |
| `text` | fond clair, pilule sur une Carte | `surface` | 3:1 | 17,33:1 | oui |
| `text` | fond clair, pilule sur le fond de l'écran | `background` | 3:1 | 15,57:1 | oui |
| `text` | sur le chrome, nombre | `surface` | 4,5:1 | 17,33:1 | oui |
| `surface` | sur le chrome, pilule | `chrome` | 3:1 | 7,98:1 | oui |
<!-- jetons:fin -->

La pilule `surface` sur le chrome est mesurée ici sur le Thème de Webisport ; elle tient sous tout Thème, puisque le chrome tient le blanc à 4,5:1 par construction (ADR 0004) et que `surface` est presque blanc. Il n'y a pas d'état désactivé.

## À faire / À éviter

- **À faire** · Reflex · relecture : nommer l'entrée avec le nombre et ce qu'il compte (« Brouillons, 4 à relire »).
- **À éviter** · Reflex · relecture `composed-accessible-name` : un texte masqué « , 4 à relire » collé au libellé visible, que Chromium lit « Brouillons , 4 à relire ».
- **À éviter** · Floor · lint `icon-button-without-name` : un bouton d'icône qui porte un Compteur sans nom accessible.
- **À faire** · Reflex · relecture `aligned-figures` : le nombre en Fjalla One avec `tnum`.
- **À éviter** · Reflex · relecture : un Compteur à l'accent du Thème ou en `error` ; il dit un nombre, pas une marque ni une erreur.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : un point de couleur sans nombre pour signaler du nouveau.
- **À éviter** · Reflex · relecture `bounce` : un Compteur qui rebondit ou grossit quand son nombre change.
- **À éviter** · Floor · lint `deprecated-element` : `CartBadge`, le `Badge` de Material ou `.webisport-nav-badge`.

## Jetons consommés

<!-- jetons:debut compteur-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `text` | `#15191e` | pilule sur fond clair, nombre sur le chrome |
| `surface` | `#fcfdfe` | nombre sur fond clair, pilule sur le chrome |
| `font-display` | `"Fjalla One", sans-serif` | le nombre, avec `tnum` |
| `font-size-label` | 13 px | le nombre |
| `line-height-label` | 16 px | le nombre, et la hauteur de la pilule |
| `space-2` | 2 px | marge haute et basse |
| `space-4` | 4 px | marge gauche et droite au-delà d'un chiffre |
| `space-8` | 8 px | écart avec le libellé de l'entrée |
| `radius-full` | 9999 px | la pilule |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSCounter`, avec `count`, `onChrome` et `placement` | un `Container` décoré et un `Text` ; pas le `Badge` de Material, que le garde-fou `deprecated-element` refuse ; `AppBarAction` le pose en `overlay` | le code partagé des Applications (`webisport/lib`) ; `webisport_design` ne livre aucun widget (ADR 0011) |
| PHP (tableau de bord) | `.ws-counter`, modificateur `.ws-counter--on-chrome` | un `<span>` dans le lien de navigation | le plugin |
| React (Webigestion) | `<Counter count={4} label="à relire" />`, avec `onChrome` dans la Barre latérale et `placement` | un `<span>` natif masqué aux technologies d'assistance ; l'entrée qui le porte lit son `label` pour composer son nom en un seul texte masqué visuellement (`composed-accessible-name`) ; aucune primitive de Base UI (ADR 0013) | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) |

Le Compteur ne s'affiche pas quand `count` vaut zéro : c'est le Composant qui le décide, pas l'appelant.

## Migration

Le Compteur remplace `CartBadge` et le badge d'`AppBarAction` de l'app, `nav_badge` (et sa classe `.webisport-nav-badge`) et le « Count Badge » du tableau de bord (inventaire, rang 2). Dans le plugin, le rendu de la Barre latérale remplace `nav_badge`.
