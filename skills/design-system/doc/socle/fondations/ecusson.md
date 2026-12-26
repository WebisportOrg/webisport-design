---
nom: Écusson
statut: Spécifiée
resume: Comment employer l'Écusson d'un Club sur ses Supports (places, zone de protection, taille minimale, pastille claire, texte alternatif), sans jamais le modifier.
---

# Écusson

## Rôle

L'Écusson est le logotype d'un Club, sa propriété : le design system dit seulement comment l'employer (ADR 0004). Sur les Supports d'un Club, il prend la place de l'Emblème : chrome de l'app, à cheval sur le contenu, barre latérale du tableau de bord, en-tête du Site public et des E-mails du club.

- Il n'est jamais recoloré, recadré, déformé, filtré, ombré, ni placé dans les bandes.
- Il se pose sur une **pastille claire** quand son fond ne le porte pas.
- Un nouvel Écusson s'applique tout de suite sur le web, mais demande une nouvelle version de l'Application de Club : l'icône, l'écran de démarrage et les fiches des stores restent figés au build.
- Sur un Support d'un Club, ni l'Emblème ni Néo ne l'accompagnent, et « Propulsé par Webisport » ne se pose jamais à côté de lui.
- Sur un **écran à l'identité Webisport** qui montre des Clubs (la liste des Clubs de Webigestion, le choix d'un adversaire), l'Écusson s'affiche tel quel, comme une image, et l'écran ne prend jamais le Thème du Club. À défaut d'Écusson, ses **initiales** se posent sur le chrome du Thème résolu du Club : avec l'aperçu du Champ couleur qui les saisit, c'est la seule place où les couleurs d'un Club entrent dans un écran Webisport (#26).

Elle ne fixe pas : le dessin de l'Écusson, ni les gabarits de l'icône d'app, de l'écran de démarrage et des fiches des stores (récit 48, ticket des tracés). Ses valeurs n'ont pas de jeton<!-- provenance:debut --> ; le conseil d'agents du ticket #18 a tranché la taille minimale et la zone de protection, et Victor la pastille, où le conseil s'est divisé (#21)<!-- provenance:fin -->.

## Règles

- **Règle** · Floor · lint `crest-altered` : l'Écusson n'est ni recoloré, ni filtré, ni ombré dans le code.
- **Règle** · Floor · relecture `crest-misplaced` : l'Écusson n'est ni recadré, ni déformé, ni placé dans les bandes, et garde sa zone de protection.
- **Règle** · Floor · lint `emblem-on-club-support` : ni l'Emblème ni Néo sur un Support à l'identité d'un Club.
- **Règle** · Floor · relecture `powered-by-misplaced` : « Propulsé par Webisport » ne se pose jamais à côté de l'Écusson.
- **Règle** · Floor · lint `missing-alt` : l'Écusson se dit « Écusson du <Club> », et il est décoratif à côté du nom du Club.
- **Règle** · Reflex · relecture : l'Écusson prend la pastille claire dès que son bord se perd sur le fond (un Écusson foncé sur le chrome, un Écusson blanc sur le fond clair).
- **Règle** · Reflex · relecture : dans l'en-tête blanc des E-mails, l'Écusson tient sans pastille (ADR 0010).
- **Règle** · Floor · relecture `raw-club-color` : sur un écran à l'identité Webisport, les couleurs d'un Club n'apparaissent que dans les initiales qui remplacent son Écusson, prises à son Thème résolu, et dans l'aperçu du Champ où on les saisit.

## Échelle ou valeurs

L'Écusson fictif des Planches (un bouclier de rapport 1,15) sert à les juger.

| Valeur | Décision | Provenance |
|---|---|---|
| taille minimale à l'écran | 24 px de large (barre latérale repliée, liste) ; 28 px dans une ligne de match | ADR 0010, aligné sur l'Emblème ; conseil #18 |
| zone de protection | un quart de sa largeur, au moins 4 px, libre de texte, de trait et de bandes | ADR 0010, aligné sur l'Emblème ; conseil #18 |
| Écusson à cheval sur le contenu (app) | 44 px sur sa pastille de 68 px, dont la moitié sur le chrome : une rangée avec les Boutons ronds de 48 px, sans dépasser la bande claire de l'en-tête | #99 |
| Écusson à cheval d'un Écran d'accès | 56 px, dont la moitié sur le chrome : il y est seul, sans Boutons à côté de lui | O:l.291 |
| Écusson de la barre latérale | 38 px | O:l.360 |
| Écusson ou initiales de la Carte d'identité d'une fiche en page | 64 px, comme le Portrait | #73 |
| Écusson de l'en-tête des E-mails | 50 px | P:l.428 |

**La pastille claire.** Un rayon plein et un anneau de 1 px en `color.neutral.200`<!-- provenance:debut -->, sur lesquels le conseil s'accordait ; le fond et la marge, où il s'est divisé, ont été tranchés par Victor (#21)<!-- provenance:fin --> :

| Fond | Marge | Forme |
|---|---|---|
| `color.neutral.0` | 4 px jusqu'à 40 px d'Écusson, 8 px au-delà | rayon plein, anneau de 1 px en `color.neutral.200` |

**Sur un écran à l'identité Webisport.** L'Écusson se pose à sa taille de liste, ou à 64 px dans la Carte d'identité de la fiche du Club, avec la pastille claire quand son bord se perd. Sans Écusson, les initiales du Club le remplacent, dans la même boîte :

| Valeur | Décision | Provenance |
|---|---|---|
| initiales | deux lettres : les initiales des deux premiers mots significatifs du nom court du Club (« FC Exemple » → « FE »), ou les deux premières lettres d'un nom d'un seul mot (« Exemple » → « Ex ») ; les articles et « de » ne comptent pas ; `clubInitials` de `@webisport/design/initials` et de `webisport_design` | règle du Portrait (#24), adaptée ; #31 |
| fond et encre | `chrome` et `on-chrome` du Thème résolu du Club, calculés par la règle de dérivation (ADR 0006), jamais une couleur saisie | ADR 0004 et 0006 |
| forme | carré à rayon `radius-control`, pour ne pas se confondre avec un Portrait, qui est rond | #26 |
| police | Fjalla One, au rôle de l'échelle typographique de la Gamme que prennent les initiales d'un Portrait de même côté : jamais une taille hors de l'échelle | Typographie ; #26 |

Un Club sans Thème résolu (fiche en cours de création) prend le chrome de repli `color.fallback-chrome` et l'encre claire.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.1 (image porteuse d'information), 1.2 (image décorative ignorée), 1.3 (alternative pertinente), 3.3 (cas particulier du logotype).

- Un logotype est exempt du seuil de contraste (WCAG 1.4.3, RGAA 3.3) ; la pastille claire sert sa lisibilité, pas un seuil.
- Seul : `alt="Écusson du FC Exemple"` (`Semantics(label:)` dans Flutter). À côté du nom du Club : `alt=""` (`ExcludeSemantics`), le nom suffit.
- Un Écusson qui sert de lien (retour à l'accueil) a pour nom la destination : « Accueil du FC Exemple ».
- Les initiales d'un Club suivent la même règle que l'Écusson : décoratives à côté du nom du Club, « Écusson du FC Exemple » seules. Elles tiennent 4,5:1 par construction : `on-chrome` est l'encre que la règle de dérivation pose sur `chrome`.

## À faire / À éviter

- **À faire** · Floor · relecture `crest-misplaced` : poser un Écusson foncé sur une pastille claire dans le chrome.
- **À éviter** · Floor · lint `crest-altered` : passer l'Écusson en blanc par un filtre pour qu'il ressorte sur le chrome.
- **À faire** · Floor · lint `missing-alt` : `alt=""` sur l'Écusson posé à côté du nom du Club.
- **À éviter** · Floor · relecture `crest-misplaced` : recadrer l'Écusson dans un cercle, ou le poser dans les bandes.
- **À faire** · Floor · relecture `powered-by-misplaced` : « Propulsé par Webisport » dans le pied, du Site public ou du Menu de l'app, loin de l'Écusson.
- **À éviter** · Floor · lint `emblem-on-club-support` : l'Emblème de Webisport à côté de l'Écusson.

## Jetons

Aucun jeton propre en v1 : l'Écusson est une image du Club, et ses tailles sont données par chaque Composant (Enveloppe, Barre latérale, en-tête des E-mails). La pastille claire emploie `color.neutral.0`, `dimension.radius-full` et `color.neutral.200` (rôles `surface`, `radius-full` et `line` des Gammes).<!-- provenance:debut --> Si le conseil fixe la taille minimale et la zone, elles entreront dans la source comme `dimension.crest-min` et un ratio de zone.<!-- provenance:fin -->
