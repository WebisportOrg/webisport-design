---
nom: Avis
statut: Spécifiée
identifiant: [Notice]
plateformes: [flutter, php, react]
theme: []
resume: Un message qui reste dans la page, au-dessus du contenu qu'il concerne, sur le lavis de son ton, avec une action au plus.
---

# Avis

## Usage

L'Avis dit, dans la page, quelque chose qui doit rester lisible tant que sa cause dure : un doublon possible, une messagerie désactivée, un envoi refusé, plusieurs erreurs dans un formulaire. Il se pose **au-dessus d'un contenu qui existe**. Il remplace la part bandeau de `StatusMessage` (retiré, `deprecated-element`), `MessagingDisabledNotice`, `ClubUpgradeAlert`, « Info Box », `form-error-banner` et les `*-banner` du tableau de bord.

- Il se pose au-dessus de ce qu'il concerne : sous l'En-tête de page, en tête d'une fiche, en tête d'un formulaire ou d'une Fenêtre, ou sous le Champ dont la valeur le déclenche (« Ce Club existe peut-être déjà », sous le nom du Club).
- Un message bref après une action, qui peut disparaître, est une [Annonce](annonce.md).
- Une liste qui n'a rien à montrer, ou un chargement qui a échoué à la place du contenu, est un [État vide](etat-vide.md) : l'Avis accompagne un contenu, l'État vide le remplace.
- L'erreur d'un seul Champ s'écrit sous ce Champ ; un Avis d'erreur en tête du formulaire résume plusieurs erreurs.
- L'état d'une chose dans une liste (en retard, signé) est un Statut, pas un Avis.

## Anatomie

1. **Cadre** : le lavis du ton, un bord de 1 px de la couleur du ton, rayon `radius-card`, retraits `space-12`, sans ombre.
2. **Icône** : à gauche, 20 px, de la couleur du ton, décorative ; posée telle quelle, jamais sur une pastille (`icon-on-tinted-disc`).
3. **Titre** : ce qui se passe, en DM Sans `font-weight-semibold`, à l'encre `text`.
4. **Texte** facultatif : le détail ou quoi faire, à l'encre `text`, sous le titre. Le titre et le texte gardent toute la largeur entre l'icône et le bord, ou l'action.
5. **Action** facultative, **une seule** : un [Bouton](bouton.md) secondaire, ou un [Lien](lien.md) si l'action mène ailleurs (« Comparer les fiches » est un Bouton qui ouvre une Fenêtre ; « Voir la fiche de V.B.C. Briancelle » est un Lien). Jamais une action d'icône seule, jamais deux actions.

Taille du texte : `font-size-body-dense` dans le tableau de bord et Webigestion, `font-size-body` dans l'app.

### L'action dans une colonne étroite

L'Avis est un **conteneur de requête** (`container-type: inline-size`) : il se règle sur la largeur de la colonne où il se pose, pas sur celle de l'écran. Large, l'action se pose à droite du texte, alignée en haut ; dans un conteneur de moins de 480 px, le seuil de ce qui seulement s'empile (arbitrage de Victor, #24 ; un Bouton de 200 px y laisse encore 250 px au texte), l'action passe **sous le texte**, alignée sur lui, et le texte garde toute la largeur. Dans l'app, un `LayoutBuilder` applique le même seuil.

## Variantes

| Ton | Lavis | Bord et icône | Icône | Rôle ARIA | Pour |
|---|---|---|---|---|---|
| neutre | `background` | `line-strong`, icône `text` | `info` | `status` | une information sur la page (« La messagerie du Club est désactivée. ») |
| succès | `success-tint` | `success` | `check_circle` | `status` | un résultat qui reste à lire (un import fini, avec ses chiffres) |
| attention | `warning-tint` | `warning` | `warning` | `status` | à vérifier avant d'agir (« Doublon possible ») |
| erreur | `error-tint` | `error` | `error` | `alert` | un échec qui bloque (« Le message n'est pas parti ») |

L'Avis d'information est **neutre** : la Fondation Couleur n'a pas de couleur d'information, pour ne pas se confondre avec le chrome bleu de nombreux Thèmes. Aucun ton n'est à l'accent ni au chrome. Les icônes sont celles du Statut, au contour.

## États

L'Avis n'a pas d'état interactif : son action garde ceux du Bouton ou du Lien, posés sur le lavis. Il est là tant que l'appelant le rend, c'est-à-dire tant que sa cause dure ; quand elle est réglée (le doublon écarté, la messagerie réactivée), il disparaît sans fondu.

## Comportement

- **Pas de croix** : l'Avis ne se ferme pas par une icône ; il disparaît quand sa cause est réglée. Si l'on doit pouvoir l'écarter sans régler sa cause, son unique action est un Bouton secondaire qui le dit (« Ignorer ce doublon »).
- **Erreur** : un Avis d'erreur est une alerte, lu dès qu'il apparaît ; après un envoi refusé, le focus va à l'Avis (`tabindex="-1"`), pour qu'on lise l'erreur avant de corriger.
- **Lien** : une action qui mène à un autre écran est un Lien, qui s'ouvre au même endroit ; une action qui agit ici (ouvrir une Fenêtre, relancer un envoi) est un Bouton.
- Aucun mouvement : l'Avis est là, ou n'y est pas (`fade-in-on-entry`).

## Rédaction

- **Règle** · Reflex · relecture : le titre dit ce qui se passe en quelques mots (« Doublon possible », « Le message n'est pas parti »).
- **Règle** · Reflex · relecture `error-message` : un Avis d'erreur dit ce qui s'est passé, puis quoi faire (« La colonne Téléphone manque : ajoutez-la, puis importez à nouveau le fichier. »).
- **Règle** · Reflex · relecture `button-label` : l'action dit un verbe et son objet (« Comparer les fiches »), jamais « Voir » ni « OK » seuls.
- **Règle** · Reflex · relecture `exclamation-mark` : aucun Avis ne finit par un point d'exclamation.
- **Règle** · Reflex · relecture `who-speaks` : sur un Support d'un Club, l'Avis nomme le Club quand il faut un émetteur, jamais « nous ».

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 3.3, 7.1, 7.5, 10.7.

- **Rôle** : `role="alert"` pour une erreur, `role="status"` pour les autres tons ; l'élément porteur du rôle existe avant que le message y arrive, ou l'Avis est rendu en entier quand sa cause apparaît, jamais présent vide. Dans l'app, `Semantics(liveRegion: true)`.
- **Couleur** : l'icône et le titre disent le ton ; le lavis et le bord ne le portent jamais seuls (`meaning-by-color-alone`). L'icône est décorative (`aria-hidden="true"`, `ExcludeSemantics`).
- **Action** : un Bouton ou un Lien, avec son nom écrit ; jamais une icône seule.
- Aucune touche propre : l'action garde celles du Bouton ou du Lien.

<!-- jetons:debut avis-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | neutre, titre et texte | `background` | 4,5:1 | 15,57:1 | oui |
| `text` | neutre, icône | `background` | 3:1 | 15,57:1 | oui |
| `text` | succès, titre et texte | `success-tint` | 4,5:1 | 14,03:1 | oui |
| `success` | succès, icône | `success-tint` | 3:1 | 6,14:1 | oui |
| `text` | attention, titre et texte | `warning-tint` | 4,5:1 | 14,38:1 | oui |
| `warning` | attention, icône | `warning-tint` | 3:1 | 6,50:1 | oui |
| `text` | erreur, titre et texte | `error-tint` | 4,5:1 | 13,31:1 | oui |
| `error` | erreur, icône | `error-tint` | 3:1 | 6,23:1 | oui |
| `colored-text` | action en Lien, neutre | `background` | 4,5:1 | 7,17:1 | oui |
| `colored-text` | action en Lien, succès | `success-tint` | 4,5:1 | 6,46:1 | oui |
| `colored-text` | action en Lien, attention | `warning-tint` | 4,5:1 | 6,62:1 | oui |
| `colored-text` | action en Lien, erreur | `error-tint` | 4,5:1 | 6,13:1 | oui |
| `focus` | focus de l'action, attention | `warning-tint` | 3:1 | 14,38:1 | oui |
| `focus` | focus de l'action, erreur | `error-tint` | 3:1 | 13,31:1 | oui |
<!-- jetons:fin -->

Le ratio du Lien est calculé ici sous le Thème Webisport ; sous le Thème d'un Club, `colored-text` sur `background` et sur chacun des trois lavis est une paire déclarée de la source, vérifiée sur chaque Thème de référence (`contrast-pairs`) : la règle de dérivation l'assombrit jusqu'à l'AA sur les lavis aussi, depuis sa version 3 (#55). Le Lien d'un Avis garde donc `colored-text` sous tout Thème, sans exception à `colored-text-role`. Le bord `line-strong` de l'Avis neutre est décoratif : l'icône et le titre le distinguent. Le Bouton secondaire de l'action garde les paires de sa Fiche.

## À faire / À éviter

- **À faire** · Floor · relecture `meaning-by-color-alone` : une icône et un titre écrit dans chaque Avis, pas un cadre coloré seul.
- **À éviter** · Floor · lint `deprecated-element` : un `StatusMessage` recopié, ou un bandeau `.webisport-*`.
- **À faire** · Reflex · relecture : une seule action, qui passe sous le texte quand la colonne est étroite.
- **À éviter** · Reflex · relecture : deux actions, ou une croix d'icône seule pour fermer l'Avis.
- **À faire** · Reflex · relecture : un Avis d'erreur en `role="alert"`, rendu quand l'erreur arrive.
- **À éviter** · Reflex · relecture `icon-on-tinted-disc` : l'icône de l'Avis posée sur une pastille colorée.
- **À éviter** · Floor · lint `accent-as-error` : un Avis d'erreur à l'accent du Thème, ou un Avis d'information au chrome.

## Jetons consommés

<!-- jetons:debut avis-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `background` | `#eef1f4` | le lavis de l'Avis neutre |
| `line-strong` | `#b9c2cc` | le bord de l'Avis neutre |
| `text` | `#15191e` | le titre, le texte, l'icône neutre |
| `success` | `#0f5f3a` | le bord et l'icône du succès |
| `success-tint` | `#c1f0d5` | le lavis du succès |
| `warning` | `#7a4300` | le bord et l'icône de l'attention |
| `warning-tint` | `#ffe4c0` | le lavis de l'attention |
| `error` | `#96184f` | le bord et l'icône de l'erreur |
| `error-tint` | `#ffd4e9` | le lavis de l'erreur |
| `colored-text` | `#004aad` | l'action en Lien |
| `font-text` | `"DM Sans", sans-serif` | le titre, le texte |
| `font-weight-semibold` | 600 | le titre |
| `font-size-body-dense` | 14 px | le texte, dans le tableau de bord et Webigestion |
| `line-height-body-dense` | 20 px | le texte, dans le tableau de bord et Webigestion |
| `font-size-body` | 16 px | le texte, dans l'app |
| `line-height-body` | 24 px | le texte, dans l'app |
| `radius-card` | 8 px | l'arrondi du cadre |
| `space-4` | 4 px | l'écart entre le titre et le texte |
| `space-12` | 12 px | les retraits, l'écart entre l'icône, le texte et l'action |
| `focus` | `#15191e` | l'anneau de focus de l'action |
| `focus-backing` | `#ffffff` | le contre-anneau |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSNotice` | un `Container` habillé et un `LayoutBuilder` pour le seuil de largeur, `Semantics(liveRegion: true)` | le code partagé des Applications (`webisport/lib/core/`), à la place de `StatusMessage`, `MessagingDisabledNotice` et `ClubUpgradeAlert` ; le paquet ne livre aucun widget (ADR 0011) |
| PHP | `.ws-notice` | une `div` à `role="status"` ou `role="alert"`, `container-type: inline-size` | le plugin, à la place de « Info Box », `form-error-banner` et des `*-banner` |
| React | `Notice` | une `div` native à rôle, `container-type: inline-size` ; aucune primitive de Base UI (ADR 0013) | Webigestion ; le paquet ne livre aucun Composant React |
