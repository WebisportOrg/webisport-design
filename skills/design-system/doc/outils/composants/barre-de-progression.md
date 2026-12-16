---
nom: Barre de progression
statut: Brouillon
identifiant: [ProgressBar]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: Dit où en est un travail qui se compte (« 9 sur 39 »), par un libellé, sa valeur écrite et une barre remplie au texte dérivé du chrome.
---

# Barre de progression

## Usage

La Barre de progression dit où en est un travail fait de parties qui se comptent : les Actions qu'un Club a terminées dans son Intégration, sur le Portail Club comme dans la fiche du Club de Webigestion (« 9 sur 39 »), les licences complètes d'une saison. Elle remplace `.webisport-progress` du tableau de bord. Passée de P2 à P1 : Webigestion l'emploie sur le Portail et dans la vue équipe d'une Intégration (#30).

- **Un chargement** ne prend pas de Barre de progression : le [Squelette](squelette.md) tient la place de ce qui charge. La Barre n'a pas d'état indéterminé.
- **Un parcours en étapes nommées**, où l'on avance d'écran en écran, prend les Étapes.
- **Un chiffre seul** (« 9 Actions terminées ») sans total à atteindre est du texte, ou une [Boîte de chiffres](boite-de-chiffres.md).
- **Un envoi de fichier** montre sa progression dans l'[Envoi de fichier](envoi-de-fichier.md), qui reprend ce Composant.

## Anatomie

1. **Libellé** : ce qui avance (« Ce que le Club a terminé »), en `text`, à la taille du corps de l'écran, à gauche.
2. **Valeur** : « 9 sur 39 », en `text`, `font-weight-semibold`, chiffres tabulaires, à droite du libellé sur la même ligne. Elle est toujours écrite : la barre seule ne dit jamais la valeur.
3. **Rail** : une pilule de `space-8` de haut, au rayon `radius-full`, en `background` sur une Carte (`surface`), en `line` posée sur le fond `background`.
4. **Remplissage** : la part faite du rail, en `colored-text`, depuis la gauche, au même rayon. À zéro, il n'est pas dessiné ; à une part si petite qu'elle disparaîtrait, il garde au moins la largeur de sa hauteur.

Le libellé et la valeur se posent au-dessus du rail, avec un écart de `space-4`. Le Composant prend toute la largeur de son conteneur.

## Variantes

Une seule variante. La valeur se dit « n sur total » quand on compte des choses, et en pourcentage (« 40 % ») seulement quand le total n'a pas de sens pour le lecteur. La Barre ne change pas de couleur selon la valeur : un retard ou un blocage se dit à côté, par un [Statut](statut.md).

## États

| État | Rail | Remplissage | Valeur |
|---|---|---|---|
| En cours | `background` (ou `line` sur le fond) | `colored-text`, à la part faite | « 9 sur 39 » |
| Vide | inchangé | absent | « 0 sur 39 » |
| Terminé | inchangé | plein | « 39 sur 39 » ; un [Statut](statut.md) de succès à côté si la fin compte |

La Barre n'est pas interactive : ni survol, ni focus, ni appui, ni désactivé. Elle n'a pas d'état d'erreur : ce qui bloque se dit par un Statut ou un [Avis](avis.md).

## Comportement

- **Mise à jour** : quand la valeur change sous les yeux (une Action terminée), le remplissage s'allonge en `duration-medium`, `easing-enter` ; sous le mouvement réduit, il prend sa nouvelle longueur sans glisser. La valeur écrite change en même temps.
- **Annonce** : la Barre n'annonce rien seule. L'action qui fait avancer le travail dit son résultat (une [Annonce](annonce.md) après la réponse du serveur) ; la valeur se lit à la visite suivante de la Barre.
- **Agrandissement** : le libellé et la valeur passent à la ligne avant de se couper ; le rail garde sa hauteur.

## Rédaction

- **Règle** · Reflex · relecture : la valeur se dit « 9 sur 39 », jamais « 9/39 » ni « 23 % » quand on compte des choses.
- **Règle** · Reflex · relecture : le libellé nomme ce qui avance, du point de vue du lecteur (« Ce que le Club a terminé »), jamais « Progression » seul.
- **Règle** · Floor · lint `french-typography` : une espace insécable avant « % ».

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 7.1, 13.8 ; WCAG 1.4.11 pour le remplissage.

- **Rôle et valeur** : un `<progress>` natif dans React et le PHP, avec `value` et `max`, nommé par le libellé (`aria-labelledby`), et dont `aria-valuetext` reprend la valeur écrite (« 9 sur 39 ») pour qu'elle ne soit pas lue en pourcentage. Dans Flutter, `LinearProgressIndicator` habillé, dans un `Semantics(label: 'Ce que le Club a terminé', value: '9 sur 39')`, la valeur écrite exclue pour ne pas être lue deux fois.
- **Valeur visible** : le texte visible est la source ; la barre est son illustration, et ne porte jamais seule l'information (`meaning-by-color-alone`).
- **Clavier** : aucune touche ; la Barre n'est pas interactive.

<!-- jetons:debut barre-de-progression-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | libellé et valeur | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | libellé et valeur, sur le fond | `background` | 4,5:1 | 15,57:1 | oui |
| `colored-text` | remplissage, contre le rail | `background` | 3:1 | 7,17:1 | oui |
| `colored-text` | remplissage, contre le rail sur le fond | `line` | 3:1 | 6,23:1 | oui |
| `colored-text` | remplissage, sur une Carte | `surface` | 3:1 | 7,98:1 | oui |
<!-- jetons:fin -->

Le rail est décoratif et ne tient pas 3:1 contre la Carte : il ne porte aucune information par sa limite, la valeur étant écrite. Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `colored-text` sur `surface` et `background` est une paire déclarée de la source, vérifiée sur chaque Thème de référence (`contrast-pairs`).

## À faire / À éviter

- **À faire** · Floor · relecture `meaning-by-color-alone` : écrire la valeur à côté de la barre, toujours.
- **À éviter** · Reflex · relecture : une Barre de progression qui tourne en boucle pendant un chargement ; c'est un Squelette.
- **À faire** · Floor · relecture `reduced-motion-ignored` : couper l'allongement du remplissage sous le mouvement réduit.
- **À éviter** · Floor · relecture `colored-text-role` : un remplissage à l'accent du Club, ou vert, rouge ou orange selon la valeur.
- **À éviter** · Floor · lint `gradient-or-glow` : un dégradé ou une lueur sur le remplissage.

## Jetons consommés

<!-- jetons:debut barre-de-progression-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `text` | `#15191e` | le libellé et la valeur |
| `colored-text` | `#004aad` | le remplissage |
| `background` | `#eef1f4` | le rail sur une Carte |
| `line` | `#dde2e7` | le rail posé sur le fond |
| `font-text` | `"DM Sans", sans-serif` | le libellé et la valeur |
| `font-weight-semibold` | 600 | la valeur |
| `font-size-body-dense` | 14 px | le libellé et la valeur sur le web |
| `line-height-body-dense` | 20 px | le libellé et la valeur sur le web |
| `font-size-body` | 16 px | le libellé et la valeur dans l'app |
| `line-height-body` | 24 px | le libellé et la valeur dans l'app |
| `space-4` | 4 px | l'écart entre la ligne du libellé et le rail |
| `space-8` | 8 px | la hauteur du rail |
| `radius-full` | 9999 px | le rail et son remplissage |
| `duration-medium` | 180 ms | l'allongement du remplissage |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | la courbe de l'allongement |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| Flutter | `WSProgressBar`, avec `label`, `value` et `max` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget (ADR 0011) | `LinearProgressIndicator` habillé, sous un `Semantics` |
| PHP | `.ws-progress` | le plugin : le rendu dans `include/dashboard/components/`, la feuille du tableau de bord pour les styles | `<progress>` natif, stylé, et sa valeur écrite |
| React | `<ProgressBar label="Ce que le Club a terminé" value={9} max={39} />` | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) | `<progress>` natif (ADR 0013) ; la primitive `Progress` de Base UI n'entre pas, puisque le natif suffit |
