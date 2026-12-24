---
nom: Statut
statut: Spécifiée
identifiant: [Status]
plateformes: [flutter, php, react]
theme: []
resume: L'état d'une chose (payé, en attente, programmé, refusé, en cours), en un libellé court et une icône toujours présente, sur le Lavis de son sujet ou sur un fond neutre.
---

# Statut

## Usage

Le Statut dit où en est une chose : une cotisation payée, une convocation en attente de réponse, une inscription refusée, une Demo en cours de création, une échéance dépassée.

- Il dit un **état**, qui change avec la vie de la chose. Un **classement** qui ne change pas (catégorie d'un membre, secteur d'un partenaire, sport d'un Club) prend l'[Étiquette](etiquette.md) ; un **nombre** posé sur une icône ou une entrée de navigation prend le [Compteur](compteur.md).
- Sa couleur est une **Couleur de sujet fixe**, ou le neutre, jamais prise au Thème du Club (Fondation [Couleur](../../socle/fondations/couleur.md)) : un Statut ne prend ni le chrome, ni la Teinte du Thème, ni l'accent, ni `colored-text`.
- Il porte **toujours une icône et un libellé**, le neutre compris (`status-with-icon`). La couleur ne porte jamais seule le sens (WCAG 1.4.1), et l'icône le distingue d'une Étiquette, qui n'en a jamais.
- **Ce qui n'est pas un état n'est pas un Statut neutre** : une date passée (« Le 12 déc. »), une valeur absente (« Sans échéance »), un compte (« 0 Action en retard ») s'écrivent en texte ; qui fait la chose (« Pour un Agent ») est un classement, donc une Étiquette (#73).
- Il ne se clique pas. Filtrer par état passe par les Puces de filtre ou par une Bande de chiffres qui filtre ; changer l'état passe par un Bouton ou un Menu.

### Choisir le ton

| Ton | Pour | Exemples |
|---|---|---|
| succès | abouti, acquis, argent reçu | « Payé », « Présent », « Signé », « Compte créé » |
| attention | demande une action ou une réponse, bientôt dû | « En attente », « Partiellement payé », « À relire », « Aujourd'hui » |
| à venir | daté, programmé, sans rien à faire d'ici là | « Programmée », « Demain », « jeu. 17 déc. » |
| erreur | en échec, refusé, absent, dépassé | « Refusé », « Absent », « En retard de 7 jours » |
| neutre | pas commencé, en cours sans rien à faire de la part de qui lit, terminé ou éteint, ou sans réponse connue | « À faire », « Faisable », « Bloquée », « En création », « Brouillon », « Terminé », « Inconnu » |

Il n'y a pas de ton d'information : la Fondation Couleur n'a pas de couleur d'information, pour ne pas se confondre avec le chrome bleu de nombreux Thèmes. « En attente » se distingue d'« en cours » : en attente, quelqu'un doit agir (attention) ; en cours, la chose avance seule (neutre). Une échéance datée est à venir, puis passe en attention le jour même et en erreur une fois dépassée.

**Il n'y a pas de ton violet** : l'app et le paiement en ligne ne sont pas des états. « Compte créé » est un succès ; « Payé par l'app » est « Payé », et le mode de paiement se dit à côté.

## Anatomie

1. **Conteneur** : le Lavis du ton, rayon `radius-control`, sans bordure. Marges `space-2` en haut et en bas, `space-8` à gauche et à droite (<!-- provenance:debut -->relevées dans le prototype de Webigestion, qui donnent <!-- provenance:fin -->un Statut de 24 px de haut avec un libellé de 14 px, à la hauteur d'une Étiquette).
2. **Icône** : Material Symbols Rounded, au contour, de 16 px, centrée sur la ligne du libellé, à gauche de lui, à `space-4` de lui, à l'encre du ton. Toujours présente.
3. **Libellé** : DM Sans (`font-text`), `font-size-body-dense`, `font-weight-semibold`, `line-height-body-dense`, à l'encre du ton, sur une seule ligne, en casse normale (le libellé court d'un contrôle, arbitrage de Victor, #24).

L'icône est toujours en ligne avec le libellé, jamais seule sur le Lavis (`status-with-icon`). Les conventions communes aux Composants des Outils (rayons, hauteurs, focus, désactivé) sont dans la Fiche du [Bouton](bouton.md).

## Variantes

Deux paramètres : le ton, et l'icône, que le ton donne par défaut.

| Ton (`tone`) | Libellé et icône | Fond | Icône par défaut | Icônes de remplacement |
|---|---|---|---|---|
| `success` | `success` | `success-tint` | `check` | aucune |
| `warning` | `warning` | `warning-tint` | `warning` | `schedule`, pour ce qui attend (« En attente », « Partiellement payé ») |
| `error` | `error` | `error-tint` | `error` | `close`, pour une absence ou un refus (« Absent », « Forfait ») |
| `upcoming` | `upcoming` | `upcoming-tint` | `calendar_today` | aucune |
| `neutral` | `text` | `background` | aucune : il en choisit toujours une | celles du tableau ci-dessous |

<!-- exemple statut:tons -->

<!-- exemple statut:icones-de-remplacement -->

**Les icônes du neutre.** Le neutre couvre toute la vie d'une chose : son icône dit où elle en est. Chacune a un seul sens.

| Icône | Sens | Exemples |
|---|---|---|
| `circle` | pas encore commencé, sans rien de plus à en dire | « À faire », « Rien n'est déposé » |
| `play_arrow` | peut commencer tout de suite | « Faisable » |
| `lock` | ne peut pas commencer : attend qu'autre chose soit fait | « Bloquée », « Bloquée par 2 Tâches » |
| `schedule` | en cours | « En création », « En préparation » |
| `edit` | brouillon, saisie manuelle | « Brouillon », « Idée » |
| `check` | terminé | « Terminé », « Clos » |
| `close` | écarté, annulé | « Écartée », « Sans objet » |
| `help` | pas de réponse connue | « Inconnu » |

<!-- exemple statut:icones-du-neutre -->

<!-- provenance:debut -->
`circle`, `play_arrow`, `lock` et `help` sont entrées avec le premier Support qui en avait l'usage, Webigestion (arbitrage de Victor, #73).
<!-- provenance:fin -->
« Bloquée » ne prend pas `block`, un sens interdit qui se lit « refusé ».

La liste est courte et fermée, pour qu'une icône garde son sens d'un écran à l'autre. Un même état garde son icône partout. `schedule` ne tourne pas : le dessin de `progress_activity` appelle une rotation que le Statut n'a pas (arbitrage de Victor, #24).

Le neutre prend `text`, pas `text-muted` : le rôle `text-muted` ne porte jamais une information décisive, et un état en est une. Son fond est `background`. Posé sur le fond de l'écran, il se confond avec lui : l'icône et le libellé suffisent, et le Statut se pose d'ordinaire sur `surface` (Carte, Table).

Il n'y a ni taille réduite, ni variante en contour, ni variante sans fond, ni icône seule : un même état se lit de la même façon dans l'app, le tableau de bord et Webigestion.

## États

Le Statut n'a pas d'état interactif : ni survol, ni focus, ni appui, ni désactivé.

- **Dans une ligne survolée ou sélectionnée** : il garde son ton ; c'est la ligne qui change.
- **Dans un contexte inactif** (une ligne d'archive) : il garde son ton et son libellé, sans opacité.
- **Chargement** : tant que l'état n'est pas connu, un Squelette tient sa place ; jamais un Statut deviné.
- **Changement** : le Statut change quand l'appelant change son ton et son libellé, sans animation. Annoncer le changement revient à l'Annonce, pas au Statut.

Les contrastes de chaque ton sont dans le tableau de la rubrique Accessibilité.

## Comportement

Aucun : le Statut ne prend pas le focus et ne réagit ni au pointeur ni au toucher. Il ne s'anime jamais : l'icône `schedule` reste fixe, et rien ne clignote (`auto-moving-content`). Le mouvement réduit ne change donc rien.

Dans une Table, il se lit dans sa colonne, dont l'en-tête donne le contexte (« Étape », « Échéance ») ; sur téléphone, quand la Table devient une liste, il suit le nom de la chose qu'il qualifie.

## Rédaction

- **Règle** · Reflex · relecture : le libellé est un participe, un adjectif ou un nom court (« Payé », « En attente », « Refusé »), deux ou trois mots au plus, un compte en plus au besoin (« Bloquée par 2 Tâches »), jamais une phrase.
- **Règle** · Reflex · relecture : un même état garde le même libellé, le même ton et la même icône dans tout le Support ; la table qui les fait correspondre s'écrit une fois par Support.
- **Règle** · Floor · lint `uppercase-in-source` : le libellé s'écrit en casse normale (« En retard »), jamais en capitales tapées ni par `toUpperCase()`.
- **Règle** · Floor · relecture `fake-success` : un Statut de succès (« Envoyé », « Payé ») ne s'affiche qu'après la réponse qui le justifie.
- **Règle** · Reflex · relecture `exclamation-mark` : pas de point d'exclamation dans un libellé (« Refusé », pas « Refusé ! »).
- **Règle** · Reflex · relecture : une échéance dit le temps qui reste ou qui manque (« Aujourd'hui », « Demain », « En retard de 4 jours ») ; au-delà, la date courte (« jeu. 17 déc. »).

<!-- exemple statut:echeances -->

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1 (information par la couleur seule), 3.2 (contraste du texte), 3.3 (contraste des éléments graphiques), 1.2 (image décorative ignorée).

- **Nom** : le libellé, lu tel quel. Le Statut est un texte (`<span>` sur le web, un `Text` dans Flutter), sans rôle ARIA. Jamais `role="status"` : ce rôle fait une région live, qui annoncerait chaque Statut d'une table.
- **Icône** : masquée aux technologies d'assistance (`aria-hidden="true"`, `ExcludeSemantics`) ; le libellé porte le sens, l'icône le double pour qui ne distingue pas les couleurs, la couleur le triple.
- **Clavier** : aucune touche ; le Statut n'est pas interactif. Le passage au lecteur d'écran se fait avec la Table ou la Carte qui le porte.
- **Agrandissement** : le Statut grandit avec le texte et passe à la ligne entier plutôt que d'être tronqué (`text-scaling-blocked`).

Contrastes par état. Le Statut n'a qu'un état, le repos ; le libellé et l'icône sont mesurés sur leur Lavis. L'icône, doublée par le libellé, tient de toute façon le seuil du texte.

<!-- jetons:debut statut-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `success` | succès, libellé et icône | `success-tint` | 4,5:1 | 6,14:1 | oui |
| `warning` | attention, libellé et icône | `warning-tint` | 4,5:1 | 6,50:1 | oui |
| `error` | erreur, libellé et icône | `error-tint` | 4,5:1 | 6,23:1 | oui |
| `upcoming` | à venir, libellé et icône | `upcoming-tint` | 4,5:1 | 6,12:1 | oui |
| `text` | neutre, libellé et icône | `background` | 4,5:1 | 15,57:1 | oui |
<!-- jetons:fin -->

Le Lavis n'a pas de seuil contre le fond qui le porte : il n'est pas la seule marque du Statut (WCAG 1.4.11 ne vise que ce qui est nécessaire pour comprendre). Il n'y a pas d'état désactivé.

## À faire / À éviter

- **À faire** · Floor · relecture `status-with-icon` : afficher « Absent » en erreur, avec l'icône `close` et son libellé.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : une pastille de couleur sans libellé pour dire un état.
- **À faire** · Reflex · relecture : dire « en cours » par le ton neutre et l'icône `schedule` (« En création »).
- **À éviter** · Floor · relecture `raw-club-color` : un Statut à la couleur du Club, comme l'ancien ton `primary` ; il devient une Étiquette.
- **À éviter** · Floor · lint `accent-as-error` : un Statut d'erreur à l'accent du Thème ; il prend `error`.
- **À éviter** · Floor · lint `deprecated-element` : un `*Badge` ou une classe `.webisport-badge-*` pour dire un état.
- **À faire** · Reflex · relecture : une Étiquette pour un classement qui ne change pas, un Statut pour un état.
- **À éviter** · Floor · relecture `status-with-icon` : l'icône seule sur le Lavis, ou un Statut neutre sans icône.
- **À éviter** · Floor · relecture `one-color-one-subject` : le ton à venir pour dire « en cours », ou le ton succès pour un simple « Terminé » qui n'a rien abouti.

## Jetons consommés

<!-- jetons:debut statut-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `success` | `#0f5f3a` | libellé et icône du ton succès |
| `success-tint` | `#c1f0d5` | Lavis du ton succès |
| `warning` | `#7a4300` | libellé et icône du ton attention |
| `warning-tint` | `#ffe4c0` | Lavis du ton attention |
| `error` | `#96184f` | libellé et icône du ton erreur |
| `error-tint` | `#ffd4e9` | Lavis du ton erreur |
| `upcoming` | `#0a5872` | libellé et icône du ton à venir |
| `upcoming-tint` | `#bfe9f9` | Lavis du ton à venir |
| `text` | `#15191e` | libellé et icône du ton neutre |
| `background` | `#eef1f4` | fond du ton neutre |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-size-body-dense` | 14 px | le libellé |
| `font-weight-semibold` | 600 | le libellé |
| `line-height-body-dense` | 20 px | le libellé |
| `space-2` | 2 px | marge haute et basse |
| `space-4` | 4 px | écart entre l'icône et le libellé |
| `space-8` | 8 px | marge gauche et droite |
| `radius-control` | 4 px | l'arrondi du Lavis |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSStatus`, avec `tone`, `label` et `icon` | un `Container` décoré et une `Row` (icône, `Text`) ; ni `Chip` ni `Badge` de Material, que le garde-fou `deprecated-element` refuse | le code partagé des Applications (`webisport/lib`) ; `webisport_design` ne livre aucun widget (ADR 0011) |
| PHP (tableau de bord) | `.ws-status`, modificateurs `.ws-status--success`, `--warning`, `--error`, `--upcoming`, `--neutral` | un `<span>`, par une méthode de rendu commune | le plugin |
| React (Webigestion) | `<Status tone="success">Payé</Status>`, `<Status tone="neutral" icon="edit">Brouillon</Status>` ; `icon` est exigé par le typage pour le neutre | un `<span>` natif ; aucune primitive de Base UI (ADR 0013) | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) |

Le typage de chaque plateforme n'offre que ces cinq tons et les icônes de leur liste : ni `info`, ni `primary`, ni `online`, ni couleur libre. Les couleurs viennent des rôles `--ws-*` (constantes de `tokens.g.dart` dans Flutter), jamais d'un hex.

## Migration

Le Statut remplace `ForfaitBadge`, `ProjectStatusBadge`, `MarketOrderStatusBadge`, `PurchaseStatusBadge`, `HouseholdAccountStatusChip`, `ConvocationPresenceBadge` et les privés `_StatusBadge`, `_StatusPill` de l'app ; les neuf `renderStatusBadge`, `getStatusBadgeClass` et la part état de `render_badge` du tableau de bord (inventaire, rang 2). Dans le plugin, une méthode de rendu commune remplace `render_badge` et les `renderStatusBadge`.

### Les anciens tons du tableau de bord

Le tableau de bord emploie aujourd'hui sept classes `.webisport-badge-*`. À sa migration (Pilote du tableau de bord, ADR 0011), chacune devient :

| Ancien ton | Devient |
|---|---|
| `success` | Statut succès |
| `warning` | Statut attention |
| `danger` | Statut erreur |
| `secondary`, `neutral`, `default` | Statut neutre |
| `info` qui dit un état (« Traitement en cours », « Actuelle ») | Statut neutre, avec l'icône `schedule` quand il dit « en cours » ; Statut à venir s'il dit une date |
| `info` qui classe (catégorie d'un membre, « Gratuit », « Interne », « Créateur ») | Étiquette |
| `primary` (couleur du Club : « Saison 2025-2026 », « Personnalisé », « Prix unitaire ») | Étiquette : la couleur d'un Club ne dit rien d'un état |
| `small` | aucune taille réduite : le Statut a une seule taille |

Cette Fiche ne touche pas au plugin : la migration se fait dans le plugin, au Pilote du tableau de bord, et le garde-fou `deprecated-element` y signale chaque `.webisport-badge*` restant.
