---
nom: Barre de progression
statut: Spécifiée
identifiant: [ProgressBar]
plateformes: [flutter, php, react]
theme: [chrome, dérivé]
resume: Dit où en est ce qui se compte (« 9 sur 39 », « 76 % »), par un libellé, sa valeur toujours écrite, et une barre ou un anneau à la couleur de son sujet.
---

# Barre de progression

## Usage

La Barre de progression dit quelle part d'un total est atteinte : les Actions qu'un Club a terminées dans son Intégration, sur le Portail Club comme dans la fiche du Club de Webigestion (« 9 sur 39 »), les cotisations encaissées (« 76 % »), les échéances payées (« 1 sur 3 »). Elle a deux formes, la barre et l'anneau, qui disent la même chose.<!-- provenance:debut --> Passée de P2 à P1 : Webigestion l'emploie sur le Portail et dans la vue équipe d'une Intégration (#30).<!-- provenance:fin -->

- **Un chargement** ne prend pas de Barre de progression : le [Squelette](squelette.md) tient la place de ce qui charge. La Barre n'a pas d'état indéterminé.
- **Un parcours en étapes nommées**, où l'on avance d'écran en écran, prend les Étapes.
- **Un chiffre seul** (« 9 Actions terminées ») sans total à atteindre est du texte, ou une [Carte de chiffres](carte-de-chiffres.md) s'il est un chiffre clé.
- **Plusieurs parts d'un même tout** dans un seul dessin sont un graphique (Fondation [Graphiques](../fondations/graphiques.md)). La Barre ne montre qu'une part.
- **Un envoi de fichier** montre sa progression dans l'[Envoi de fichier](envoi-de-fichier.md), qui reprend ce Composant.

## Anatomie

1. **Libellé** : ce qui avance (« Cotisations encaissées »), en `text`, à la taille du corps de l'écran.
2. **Valeur** : « 9 sur 39 », « 76 % », en `text`, Fjalla One (`font-display`) avec `tnum`, `font-size-body` et `line-height-body`. Elle est toujours écrite : le dessin seul ne la dit jamais.
3. **Rail** : le total, au Lavis du sujet (`success-tint`…), ou à la Teinte du Thème, `theme-tint`.
4. **Remplissage** : la part faite, à l'aplat du sujet (`success-solid`…), ou en `chrome`. À zéro, il n'est pas dessiné.

La Barre se pose sur `surface`, donc dans une [Carte](carte.md) : c'est là que l'aplat d'un sujet tient son contraste.

## Variantes

### La forme

| Forme | Pour | Dessin |
|---|---|---|
| **Barre** (défaut) | une progression qu'on suit ; plusieurs mesures à comparer, l'une sous l'autre | un rail de `space-8` de haut, au rayon `radius-full`, sur toute la largeur du conteneur ; le libellé à gauche et la valeur à droite, au-dessus, à `space-4` ; le remplissage part de la gauche et garde au moins la largeur de sa hauteur |
| **Anneau** | une part dans une ligne ou à côté d'un montant, quand la place est étroite | un cercle de 56 px, au trait de 6 px ; le remplissage part du haut, dans le sens des aiguilles d'une montre ; la valeur au centre, à `font-size-label` et `line-height-label` ; le libellé et son détail à droite, à `space-12` |

<!-- exemple barre-de-progression:barre -->

L'anneau n'est pas un Composant à part, et ne montre jamais plus d'une part. Une valeur trop longue pour son centre (« 128 sur 340 ») s'écrit à droite, sous le libellé, et le centre reste vide.

<!-- exemple barre-de-progression:anneau -->

### Le sujet

| Sujet (`subject`) | Remplissage | Rail | Exemple |
|---|---|---|---|
| `theme` (défaut) | `chrome` | `theme-tint` | les étapes du parcours d'inscription, une Intégration |
| `success` | `success-solid` | `success-tint` | les cotisations encaissées |
| `warning` | `warning-solid` | `warning-tint` | la part qui reste à traiter |
| `error` | `error-solid` | `error-tint` | la part en retard |
| `upcoming` | `upcoming-solid` | `upcoming-tint` | la part programmée |
| `online` | `online-solid` | `online-tint` | la part payée par l'app |

<!-- exemple barre-de-progression:sujets -->

La couleur dit **ce qu'on compte**, jamais si le résultat est bon : une Barre des encaissements est verte à 10 % comme à 90 %. Un retard ou un blocage se dit à côté, par un [Statut](statut.md).

### L'écriture de la valeur

« n sur total » quand on compte des choses, un pourcentage pour une somme d'argent ou une part. Un pourcentage s'accompagne de ce dont il est la part (« 76 % de 13 740 € attendus »).

## États

| État | Rail | Remplissage | Valeur |
|---|---|---|---|
| En cours | la teinte du sujet | l'aplat du sujet, à la part faite | « 9 sur 39 » |
| Vide | inchangé | absent | « 0 sur 39 » |
| Terminé | inchangé | plein | « 39 sur 39 » ; un [Statut](statut.md) de succès à côté si la fin compte |
| Chargement | un [Squelette](squelette.md) à la place de la Barre | — | — |

Une petite part se voit toujours sans arrondir la valeur : « 2 % » garde un trait visible. Une part qui n'est pas entière ne s'écrit jamais « 100 % », ni une part commencée « 0 % ».

<!-- exemple barre-de-progression:etats -->

La Barre n'est pas interactive : ni survol, ni focus, ni appui, ni désactivé. Elle n'a pas d'état d'erreur : ce qui bloque se dit par un Statut ou un [Avis](avis.md).

## Comportement

- **À l'affichage** : la Barre et l'anneau sont là, remplis, d'un coup (`fade-in-on-entry`).
- **Mise à jour** : quand la personne vient d'agir (une Action terminée), le remplissage de la barre glisse jusqu'à sa nouvelle place en `duration-medium`, `easing-enter`, par sa position dans le rail qui le coupe, pas par sa largeur (`transition-properties`). L'anneau change d'un coup. Sous le mouvement réduit, tout est instantané. La valeur écrite change en même temps.
- **Annonce** : la Barre n'annonce rien seule. L'action qui fait avancer le travail dit son résultat (une [Annonce](annonce.md) après la réponse du serveur) ; la valeur se lit à la visite suivante de la Barre.
- **Agrandissement** : le libellé et la valeur passent à la ligne avant de se couper ; le rail garde sa hauteur. L'anneau est dessiné en `rem` et grandit avec sa valeur.

<!-- exemple barre-de-progression:a-essayer -->

## Rédaction

- **Règle** · Reflex · relecture : la valeur se dit « 9 sur 39 », jamais « 9/39 » ni « 23 % » quand on compte des choses, dans l'anneau aussi (« 1 sur 3 »).
- **Règle** · Reflex · relecture : le libellé nomme ce qui avance, du point de vue du lecteur (« Ce que le Club a terminé »), jamais « Progression » seul.
- **Règle** · Floor · lint `french-typography` : une espace insécable avant « % ».

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 7.1, 13.8 ; WCAG 1.4.11 pour le remplissage.

- **Rôle et valeur** : un `<progress>` natif dans React et le PHP, masqué visuellement, avec `value` et `max`, nommé par le libellé (`aria-labelledby`), et dont `aria-valuetext` reprend la valeur écrite (« 9 sur 39 ») pour qu'elle ne soit pas lue en pourcentage. Le dessin, barre ou SVG de l'anneau, et la valeur visible sont `aria-hidden="true"`. Dans Flutter, `LinearProgressIndicator` ou `CircularProgressIndicator` habillé, dans un `Semantics(label: 'Ce que le Club a terminé', value: '9 sur 39')`, la valeur écrite exclue pour ne pas être lue deux fois.
- **Valeur visible** : le texte visible est la source ; le dessin est son illustration, et ne porte jamais seule l'information (`meaning-by-color-alone`).
- **Clavier** : aucune touche ; la Barre n'est pas interactive.

<!-- jetons:debut barre-de-progression-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | libellé et valeur | `surface` | 4,5:1 | 17,33:1 | oui |
| `chrome` | remplissage, sujet « Club » | `surface` | 3:1 | 7,98:1 | oui |
| `success-solid` | remplissage, argent reçu | `surface` | 3:1 | 3,58:1 | oui |
| `warning-solid` | remplissage, à traiter | `surface` | 3:1 | 3,12:1 | oui |
| `error-solid` | remplissage, en retard | `surface` | 3:1 | 6,35:1 | oui |
| `upcoming-solid` | remplissage, à venir | `surface` | 3:1 | 3,58:1 | oui |
| `online-solid` | remplissage, app et paiement en ligne | `surface` | 3:1 | 5,26:1 | oui |
<!-- jetons:fin -->

Le rail est décoratif : il ne tient 3:1 ni contre la Carte ni, pour chaque sujet, contre son remplissage, et ne porte aucune information, la valeur étant écrite. Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `chrome` tient le blanc à 4,5:1 par construction, et le remplissage tient donc 3:1 sur `surface`.

## À faire / À éviter

- **À faire** · Floor · relecture `meaning-by-color-alone` : écrire la valeur à côté de la barre ou au centre de l'anneau, toujours.
- **À éviter** · Reflex · relecture : une Barre de progression qui tourne en boucle pendant un chargement ; c'est un Squelette.
- **À faire** · Floor · relecture `reduced-motion-ignored` : couper le glissement du remplissage sous le mouvement réduit.
- **À éviter** · Floor · relecture `one-color-one-subject` : une même Barre qui passe du rose à l'orange puis au vert à mesure qu'elle avance.
- **À éviter** · Reflex · relecture `accent-is-rare` : un remplissage à l'accent du Club.
- **À éviter** · Reflex · relecture `fade-in-on-entry` : une barre ou un anneau qui se remplit à l'ouverture de l'écran.
- **À éviter** · Floor · lint `gradient-or-glow` : un dégradé ou une lueur sur le remplissage.

## Jetons consommés

<!-- jetons:debut barre-de-progression-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond sur lequel la Barre se pose |
| `text` | `#15191e` | le libellé et la valeur |
| `chrome` | `#004aad` | le remplissage, sujet « Club » |
| `theme-tint` | `#e1e7ff` | le rail, sujet « Club » |
| `success-solid` | `#139961` | le remplissage, argent reçu |
| `success-tint` | `#c1f0d5` | le rail, argent reçu |
| `warning-solid` | `#d37b00` | le remplissage, à traiter |
| `warning-tint` | `#ffe4c0` | le rail, à traiter |
| `error-solid` | `#ad2762` | le remplissage, en retard |
| `error-tint` | `#ffd4e9` | le rail, en retard |
| `upcoming-solid` | `#1191b7` | le remplissage, à venir |
| `upcoming-tint` | `#bfe9f9` | le rail, à venir |
| `online-solid` | `#8d49c8` | le remplissage, app et paiement en ligne |
| `online-tint` | `#f1d6fe` | le rail, app et paiement en ligne |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-display` | `"Fjalla One", sans-serif` | la valeur |
| `font-size-label` | 13 px | la valeur au centre de l'anneau |
| `line-height-label` | 16 px | la valeur au centre de l'anneau |
| `font-size-body-dense` | 14 px | le libellé sur le web |
| `line-height-body-dense` | 20 px | le libellé sur le web |
| `font-size-body` | 16 px | la valeur ; le libellé dans l'app |
| `line-height-body` | 24 px | la valeur ; le libellé dans l'app |
| `space-4` | 4 px | l'écart entre la ligne du libellé et le rail |
| `space-8` | 8 px | la hauteur du rail |
| `space-12` | 12 px | l'écart entre l'anneau et son libellé |
| `radius-full` | 9999 px | le rail et son remplissage |
| `duration-medium` | 180 ms | le glissement du remplissage |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | la courbe du glissement |
<!-- jetons:fin -->

Le diamètre de l'anneau (56 px) et son trait (6 px) sont propres à ce Composant, sans jeton.

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| Flutter | `WSProgressBar`, avec `label`, `value`, `max`, `subject` et `shape` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget (ADR 0011) | `LinearProgressIndicator` ou `CircularProgressIndicator` habillé, sous un `Semantics` |
| PHP | `.ws-progress`, modificateurs `--ring`, `--success`, `--warning`, `--error`, `--upcoming`, `--online` | le plugin : le rendu dans `include/dashboard/components/`, la feuille du tableau de bord pour les styles | `<progress>` natif masqué visuellement, le dessin (deux `<span>`, ou un SVG écrit à la main) et la valeur écrite |
| React | `<ProgressBar label="Ce que le Club a terminé" value={9} max={39} subject="theme" shape="bar" />` | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) | le même balisage (ADR 0013) ; la primitive `Progress` de Base UI n'entre pas, puisque le natif suffit |

## Migration

La Barre de progression remplace `.webisport-progress` du tableau de bord.
