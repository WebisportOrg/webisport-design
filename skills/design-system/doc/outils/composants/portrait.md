---
nom: Portrait
statut: Spécifiée
identifiant: [Avatar]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: La photo d'une personne dans un rond, ou à défaut ses deux initiales sur la Teinte du Thème, toujours à côté de son nom ou nommée pour le lecteur d'écran.
---

# Portrait

## Usage

Le Portrait montre une personne : un membre, un Parent, un Dirigeant, un interlocuteur d'un Club, l'équipier qui suit une fiche dans Webigestion.

- Il montre **une personne**, jamais un Club : un Club prend son Écusson, ou ses initiales sur un carré au chrome de son Thème résolu (Fondation [Écusson](../../socle/fondations/ecusson.md)). Le Portrait est rond, les initiales d'un Club sont carrées : les deux ne se confondent pas.
- Un Agent de Webigestion n'est pas une personne : il n'a pas de Portrait, mais une icône.
- Le Portrait **n'est jamais le seul moyen d'identifier une personne** : son nom est écrit à côté, ou, quand la place manque, il est le nom accessible du Portrait.
- Il ne se clique pas lui-même. Ouvrir la fiche d'une personne passe par un Lien ou un Bouton qui le contient ; changer sa photo passe par l'[Envoi de fichier](envoi-de-fichier.md), variante image.

## Anatomie

1. **Rond** : rayon `radius-full`, à la taille choisie (Variantes), avec un anneau de 1 px en `line`, à l'intérieur du rond, pour qu'une photo claire ne se perde pas sur une Carte.
2. **Contenu**, l'un des trois, dans cet ordre de préférence :
   - **la photo** de la personne, recadrée au centre pour remplir le rond (`object-fit: cover`), jamais déformée ;
   - **ses initiales**, deux lettres en `colored-text` sur la Teinte du Thème, `theme-tint`, centrées ;
   - **l'icône `person`** de Material Symbols Rounded, au contour, en `colored-text` sur `theme-tint`, quand le nom ne donne aucune lettre.

<!-- exemple portrait:contenu -->

Les conventions communes aux Composants des Outils (rayons, hauteurs, focus) sont dans la Fiche du [Bouton](bouton.md).

### Les deux lettres

| Ce qu'on sait de la personne | Initiales | Exemple |
|---|---|---|
| un prénom et un nom | l'initiale du prénom et celle du nom | « Nadia Ferrand » → « NF » ; « Gilles Aubry » → « GA » |
| un prénom composé | l'initiale du premier prénom | « Jean-Marc Aubry » → « JA » |
| un prénom composé seul | les initiales de ses deux premières parties (arbitrage de Victor, #31) | « Jean-Marc » → « JM » |
| un seul mot (prénom seul, nom seul, pseudonyme) | ses deux premières lettres, la seconde en minuscule | « Nadia » → « Na » ; « Ferrand » → « Fe » |
| un nom à particule | la particule ne compte pas quand un autre mot la suit (de, du, des, le, la, van, von, der, di, da, et les élisions « d' » et « l' ») ; seule en dernier, elle est le nom (« Paul Le » → « PL ») ; règle reprise des initiales d'un Club, où les articles et « de » ne comptent pas | « Sonia de Keller » → « SK » ; « Sonia d'Alembert » → « SA » |
| plus de deux mots | l'initiale du premier et celle du dernier | « Marie Claire Dupont » → « MD » |
| un nom composé | l'initiale de sa première partie | « Nadia Ferrand-Aubry » → « NF » |
| rien, ou aucune lettre | l'icône `person` | — |

<!-- exemple portrait:initiales -->

Les lettres gardent leurs accents (« Élodie » → « Él »). La première lettre est une capitale, la seconde une capitale si elle est l'initiale du nom, une minuscule sinon : la casse vient de la règle, jamais du style ni de la saisie (« nadia ferrand » → « NF »). Un accent saisi en deux signes, comme le font macOS et iOS, compte comme sa lettre accentuée. Le Portrait ne prend donc pas de `text-transform`, qui ferait « NA » d'un prénom seul.

La règle des deux lettres vit une seule fois dans les paquets, comme la règle de dérivation du Thème (arbitrage de Victor, #24 ; #31) : `personInitials` de `@webisport/design/initials` et de `webisport_design`, avec `clubInitials` pour les initiales d'un Club. Un Support ne la recode pas, sauf le plugin : il calcule les initiales côté serveur, où il ne peut pas appeler le module JavaScript. Son portage PHP est une des deux exceptions nommées de `uppercase-in-source` : il met la première lettre en capitale (`mb_strtoupper`) dans la fonction ou la méthode qui la porte, nommée `initial`, `initials`, `…_initials` ou `…Initials`, et se vérifie sur `initiales/vecteurs.json`, que `webisport-design sync` copie dans le plugin (#54). Ses cas sont dans ce fichier du paquet npm, sur lequel le TypeScript et le Dart se vérifient aussi ; chaque exemple de ce tableau y figure (test de la doc).

## Variantes

Une seule variante, la taille. La couleur ne varie pas d'une personne à l'autre : la même Teinte du Thème pour toutes, sur `surface`, sur `background` comme sur le chrome.

<!-- exemple portrait:fonds -->

| Taille (`size`) | Pour | Initiales |
|---|---|---|
| 24 px (`target-pointer`) | le fil daté, la prochaine action, une ligne dense | `font-size-label` |
| 32 px (`space-32`) | une ligne de Table, une liste du tableau de bord | `font-size-label` |
| 48 px (`target-touch`) | une fiche en Panneau, une liste de l'app | `font-size-title-3` |
| 64 px | le profil d'une personne dans l'app ; la Carte d'identité d'une fiche en page | `font-size-title-2` |

<!-- exemple portrait:tailles -->

<!-- exemple portrait:app -->

<!-- provenance:debut -->
Les quatre tailles sont relevées dans le prototype de Webigestion (24 px) et dans `AvatarImage` (64 px) (arbitrage de Victor, #24).
<!-- provenance:fin -->
64 px n'est pas un cran de l'échelle : cette taille demande un jeton, à ajouter à la source au code du Pilote des apps.

Les initiales sont en Fjalla One (`font-display`), à interlettrage nul, à la taille du rôle donné par le tableau ; les initiales d'un Club prennent le même rôle à côté égal (Fondation [Écusson](../../socle/fondations/ecusson.md)).

## États

Le Portrait n'a pas d'état interactif : ni survol, ni focus, ni appui, ni désactivé. Dans un Lien ou un Bouton, c'est ce parent qui porte le survol et l'anneau de focus, qui suit alors le rond.

- **Chargement de la photo** : les initiales tiennent la place, puis la photo les remplace d'un coup, sans fondu.
- **Photo absente ou en échec** : les initiales, sans message d'erreur ; une photo manquante n'est pas une faute.
- **Personne inconnue** (compte supprimé, nom vide) : l'icône `person`.
- **Personne inactive** (ancien membre) : le Portrait ne change pas ; l'état se dit par un Statut à côté du nom.

<!-- exemple portrait:etats -->

<!-- exemple portrait:dans-un-lien -->

Les contrastes sont dans le tableau de la rubrique Accessibilité.

## Comportement

Aucun : le Portrait ne prend pas le focus et ne réagit ni au pointeur ni au toucher. Il ne s'anime pas, ce qui tient sous le mouvement réduit. Sa taille est fixe : agrandir le texte agrandit le nom à côté de lui, pas le rond, qui garde sa place dans la ligne ; les initiales restent lisibles parce qu'elles ne sont jamais la seule source du nom.

## Rédaction

- **Règle** · Reflex · relecture : les initiales suivent la règle des deux lettres de cette Fiche, et le même nom donne les mêmes initiales dans tout le Support.
- **Règle** · Reflex · relecture : un Portrait seul a pour nom accessible le nom de la personne (« Nadia Ferrand »), jamais « Avatar », « Photo de profil » ni les initiales.
- **Règle** · Reflex · relecture : le Composant se dit « Portrait » dans les textes d'interface et la doc, jamais « avatar » ; l'identifiant `Avatar` ne vit que dans le code.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.1 (image porteuse d'information), 1.2 (image décorative ignorée), 1.3 (alternative pertinente), 3.2 (contraste du texte), 3.3 (contraste des éléments graphiques).

- **À côté du nom** (le cas courant) : le Portrait est décoratif. La photo a `alt=""` ; les initiales et l'icône sont masquées (`aria-hidden="true"`) ; dans Flutter, `ExcludeSemantics`.
- **Seul** (une liste de Portraits sans noms, faute de place) : il porte le nom de la personne. La photo a `alt="Nadia Ferrand"` ; les initiales sont une image nommée (`role="img"` et `aria-label="Nadia Ferrand"`) ; dans Flutter, `Semantics(label: 'Nadia Ferrand', image: true)`. Le nom reste aussi visible au survol ou à l'appui, par une Infobulle quand elle existera (P2).
- **Clavier** : aucune touche ; le Portrait n'est pas interactif.

<!-- exemple portrait:seul -->

Contrastes par état. Le Portrait n'a que l'état de repos ; une photo n'a pas de seuil.

<!-- jetons:debut portrait-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `colored-text` | repos, initiales | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `colored-text` | repos, icône `person` | `theme-tint` | 3:1 | 6,61:1 | oui |
<!-- jetons:fin -->

`colored-text` sur `theme-tint` est une paire déclarée de la source, vérifiée sur chaque Thème de référence (`contrast-pairs`). L'anneau `line` est décoratif et ne tient pas 3:1 (Fondation Couleur) : le rond ne porte aucune information par sa limite. Il n'y a pas d'état désactivé.

## À faire / À éviter

- **À faire** · Floor · lint `missing-alt` : `alt=""` sur la photo posée à côté du nom de la personne.
- **À éviter** · Reflex · relecture : un Portrait seul, sans nom visible ni nom accessible, pour désigner une personne.
- **À faire** · Reflex · relecture : « NF » pour Nadia Ferrand, « Na » quand seul le prénom est connu.
- **À éviter** · Reflex · relecture : mettre les initiales en capitales par le style, qui ferait « NA » d'un prénom seul.
- **À éviter** · Floor · lint `hardcoded-color` : une couleur de fond calculée pour chaque personne.
- **À éviter** · Floor · relecture `one-color-one-subject` : un Portrait à une Couleur de sujet, pour dire un rôle ou un retard ; un Statut le dit à côté du nom.
- **À éviter** · Floor · relecture `generated-imagery` : une image générée, ou une silhouette illustrée, à la place d'une photo absente ; les initiales la remplacent.
- **À éviter** · Floor · relecture `crest-misplaced` : l'Écusson d'un Club recadré dans le rond d'un Portrait.

## Jetons consommés

<!-- jetons:debut portrait-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `theme-tint` | `#e1e7ff` | le fond des initiales et de l'icône |
| `colored-text` | `#004aad` | les initiales, l'icône `person` |
| `line` | `#dde2e7` | l'anneau de 1 px |
| `font-display` | `"Fjalla One", sans-serif` | les initiales |
| `font-size-label` | 13 px | les initiales à 24 et 32 px |
| `font-size-title-3` | 19 px | les initiales à 48 px |
| `font-size-title-2` | 22 px | les initiales à 64 px |
| `target-pointer` | 24 px | la taille de 24 px |
| `space-32` | 32 px | la taille de 32 px |
| `target-touch` | 48 px | la taille de 48 px |
| `radius-full` | 9999 px | le rond |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSAvatar`, avec `name`, `imageUrl` et `size` | `CircleAvatar` habillé : `foregroundImage` pour la photo, `onForegroundImageError` pour retomber sur les initiales | le code partagé des Applications (`webisport/lib`) ; `webisport_design` ne livre aucun widget (ADR 0011) |
| PHP (tableau de bord) | `.ws-avatar`, modificateurs de taille `.ws-avatar--24`, `--32`, `--48`, `--64` | un `<img>`, ou un `<span>` d'initiales rendu côté serveur par une méthode de rendu commune | le plugin |
| React (Webigestion) | `<Avatar name="Nadia Ferrand" src={url} size={24} />` | un `<img>` natif, et les initiales en repli sur son `onError` ; pas la primitive `Avatar` de Base UI, dont le natif fait déjà le travail (ADR 0013) | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) |

## Migration

Le Portrait remplace `AvatarImage` et les `CircleAvatar` bruts de l'app, les `*-avatar-placeholder` et `renderAvatar` du tableau de bord (inventaire, rang 3), par une méthode de rendu commune. L'[Envoi de fichier](envoi-de-fichier.md), variante image, reprend la part envoi d'`AvatarImage`.
