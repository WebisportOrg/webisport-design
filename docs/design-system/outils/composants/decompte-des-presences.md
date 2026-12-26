---
nom: Décompte des présences
statut: Spécifiée
identifiant: [AttendanceCount]
plateformes: [flutter]
theme: []
resume: Au pied d'une carte de match ou d'entraînement de l'app, trois tuiles de Lavis qui disent à l'Éducateur combien sont présents, en attente et absents.
---

# Décompte des présences

## Usage

Le Décompte des présences dit à un Éducateur, sans ouvrir la fiche, où en sont les réponses à une convocation ou à un entraînement : combien de présents, combien en attente, combien d'absents.

- **Toujours les trois, dans cet ordre**, même à zéro : la place de chacun se retient.
- Ce n'est ni une [Carte de chiffres](carte-de-chiffres.md), qui ferait une Carte dans une Carte (`card-kit`), ni un [Statut](statut.md), qui dit l'état d'une seule chose. La réponse d'une personne, dans la liste des joueurs, est un Statut.
- Il ne se presse pas : c'est la fiche du match, ouverte depuis sa carte, qui montre qui a répondu quoi.
- Il ne sert pas à autre chose qu'à des réponses. D'autres chiffres de sujets (de l'argent, des dossiers) sont une [Bande de chiffres](bande-de-chiffres.md).

## Anatomie

1. **Rangée** : trois tuiles de même largeur, séparées de `space-8`, sur toute la largeur de la carte.
2. **Tuile** : un aplat de Lavis, rayon `radius-control`, retraits `space-8` en haut et en bas et `space-4` sur les côtés, 64 px de haut au moins, sans filet ni relief.
3. **Nombre** : Fjalla One (`font-display`) avec `tnum`, `font-size-title-2` et `line-height-title-2`, à l'encre du sujet, centré.
4. **Libellé** : dessous, une icône de 16 px et un mot, en DM Sans `font-size-body-dense`, `font-weight-semibold`, à la même encre, séparés de `space-4`. Les icônes sont celles des Statuts de même sens.

| Tuile | Fond | Encre | Icône | Mot |
|---|---|---|---|---|
| Présents | `success-tint` | `success` | `check` | « Présents » |
| En attente | `warning-tint` | `warning` | `schedule` | « En attente » |
| Absents | `error-tint` | `error` | `close` | « Absents » |

<!-- exemple decompte-des-presences:app -->

## Variantes

Aucune.

## États

- **Aucune réponse** : « 0 », « 11 », « 0 ». Aucune tuile ne disparaît ni ne pâlit.
- **Chargement** : un [Squelette](squelette.md) par tuile, à sa taille. Jamais « 0 » en attendant.
- **Nombre inconnu**, après un échec : « – » dans la tuile, lu « nombre inconnu », jamais « 0 ».

<!-- exemple decompte-des-presences:etats -->

## Comportement

Aucun : il ne prend pas le focus et ne réagit pas au toucher. Un nombre qui change se remplace d'un coup, sans défiler (`fade-in-on-entry`). Quand le texte agrandi ne tient plus sur une ligne, une tuile entière passe dessous ; son libellé ne se coupe jamais.

## Rédaction

- **Règle** · Reflex · relecture : « Présent » et « Absent » s'accordent avec leur nombre : au singulier à 0 et à 1 (« 1 Présent »), au pluriel ensuite. « En attente » ne change pas.
- **Règle** · Floor · lint `uppercase-in-source` : les mots s'écrivent en casse normale.
- **Règle** · Floor · relecture `nothing-invented` : un nombre est celui de la base ; un échec de chargement ne donne pas zéro.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.1, 3.2, 10.4.

- **Nom** : un seul texte pour les trois tuiles, masqué visuellement (« 7 présents, 2 en attente, 2 absents » ; « Aucun présent, 11 en attente, aucun absent »), et les tuiles sont masquées aux technologies d'assistance (`composed-accessible-name`). Dans Flutter, `Semantics(label:)` et `ExcludeSemantics`.
- **Sens** : l'icône et le mot doublent la couleur (`meaning-by-color-alone`).
- **Clavier** : aucune touche.
- **Agrandissement** : les tuiles grandissent avec leur texte (`text-scaling-blocked`).

<!-- jetons:debut decompte-des-presences-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `success` | présents, nombre et libellé | `success-tint` | 4,5:1 | 6,14:1 | oui |
| `warning` | en attente, nombre et libellé | `warning-tint` | 4,5:1 | 6,50:1 | oui |
| `error` | absents, nombre et libellé | `error-tint` | 4,5:1 | 6,23:1 | oui |
<!-- jetons:fin -->

## À faire / À éviter

- **À faire** · Floor · relecture `one-color-one-subject` : le vert pour la présence, l'orange pour ce qui attend une réponse, le rose pour l'absence.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : trois nombres colorés sans mot ni icône.
- **À faire** · Reflex · relecture `aligned-figures` : le nombre en Fjalla One avec `tnum`.
- **À éviter** · Reflex · relecture `card-kit` : un relief ou un filet sous une tuile, qui en ferait une Carte dans une Carte.
- **À éviter** · Reflex · relecture `hard-shadow-misused` : l'ombre dure sous une tuile.
- **À éviter** · Reflex · relecture : une tuile pressable qui filtre ou ouvre une liste.

## Jetons consommés

<!-- jetons:debut decompte-des-presences-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `success-tint` | `#c1f0d5` | le fond des présents |
| `success` | `#0f5f3a` | leur nombre et leur libellé |
| `warning-tint` | `#ffe4c0` | le fond des réponses en attente |
| `warning` | `#7a4300` | leur nombre et leur libellé |
| `error-tint` | `#ffd4e9` | le fond des absents |
| `error` | `#96184f` | leur nombre et leur libellé |
| `font-display` | `"Fjalla One", sans-serif` | le nombre |
| `font-size-title-2` | 22 px | le nombre |
| `line-height-title-2` | 28 px | le nombre |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-size-body-dense` | 14 px | le libellé |
| `font-weight-semibold` | 600 | le libellé |
| `line-height-body-dense` | 20 px | le libellé |
| `radius-control` | 4 px | l'arrondi |
| `space-4` | 4 px | le retrait des côtés, l'écart entre l'icône et le mot |
| `space-8` | 8 px | le retrait vertical, l'écart entre deux tuiles |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSAttendanceCount`, avec `present`, `pending` et `absent` | un `Wrap` de trois `DecoratedBox` | le code partagé des Applications (`webisport/lib`) ; `webisport_design` ne livre aucun widget (ADR 0011) |

L'app est seule à l'employer : la Fiche existe parce que c'est la seule pièce, hors du Statut et de la pastille, à poser un Lavis (amendement de l'ADR 0012, #99). Le tableau de bord montre ces chiffres dans une [Bande de chiffres](bande-de-chiffres.md).

## Migration

Il remplace les trois cadres à filet de couleur des cartes de convocation (`PresenceRow` dans une carte), à la même place et à la même taille.
