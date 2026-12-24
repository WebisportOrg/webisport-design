---
nom: Case à cocher
statut: Spécifiée
identifiant: [Checkbox]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: Dit oui ou non à une option, ou en coche plusieurs dans un groupe ; cochée, elle prend la Teinte du Thème et sa coche.
---

# Case à cocher

## Usage

La Case à cocher dit oui ou non à une option qui prendra effet à l'envoi d'un formulaire (« Envoyer une copie au Dirigeant »), ou coche plusieurs options d'un groupe (les jours d'entraînement), ou sélectionne une ligne de [Table](table.md).

- **Un réglage qui prend effet tout de suite**, sans bouton d'envoi, est un [Interrupteur](interrupteur.md).
- **Un choix exclusif** (une option parmi plusieurs) est un [Choix unique](choix-unique.md), même entre deux options.
- **Une partie des lignes cochée** (« Tout sélectionner » quand une partie des lignes l'est) prend l'état indéterminé.
- **Un filtre** d'une Barre de filtres prend les [Puces de filtre](puces-de-filtre.md), ou un [Choix multiple](choix-multiple.md), fait de Cases à cocher, au-delà du seul groupe de Puces de la Barre.

## Anatomie

1. **Cible** : un `<input type="checkbox">` natif, sans apparence du système (`appearance: none`), dessiné par le Support ; avec son libellé, il couvre au moins `target-pointer` (24 px) sur le web et `target-touch` (48 dp) dans l'app.
2. **Case** : un carré de 18 px (celui<!-- provenance:debut --> du prototype de Webigestion et<!-- provenance:fin --> de Material, lisible à côté d'un libellé de 14 à 16 px), au rayon `radius-control`, sur `surface`, au filet de 1 px `field-border`.
3. **Coche** ou **trait** : l'icône `check` (cochée) ou `remove` (indéterminée) de Material Symbols Rounded, en `surface`, sur la case pleine de `colored-text`. La teinte seule serait trop pâle pour porter l'état : c'est la case pleine qui le dit.
4. **Libellé** : un `<label>` à droite, à `space-8` de la case, en `text`, à la taille du corps de l'écran (`font-size-body-dense` sur le web, `font-size-body` dans l'app) ; tout le libellé est cliquable.
5. **Ligne** : la case et son libellé, sur une même ligne au rayon `radius-control`, retrait de `space-8` de chaque côté. Cochée, la ligne prend la Teinte du Thème, `theme-tint`, et son libellé `colored-text`. **Encadrée**, elle porte en plus un filet de 1 px `field-border`, qui passe à `colored-text` quand elle est cochée, un retrait de `space-12` et la hauteur du [Bouton](bouton.md).
6. **Aide** et **erreur** : sous le libellé, alignées sur lui, comme celles du [Champ](champ.md).
7. **Groupe** (facultatif) : un `<fieldset>` et sa `<legend>`, au style du libellé d'un Champ, quand plusieurs cases répondent à une même question.

## Variantes

| Variante | Effet |
|---|---|
| **seule** | une option, avec son libellé |
| **en groupe** | plusieurs cases sous une légende, en colonne, à `space-4` l'une de l'autre |
| **encadrée** | un groupe d'options courtes dans un formulaire (les catégories d'un licencié), chacune dans son cadre, côte à côte à `space-8`, qui passent à la ligne |
| **de ligne** | dans une Table, sans libellé visible : elle est nommée par la ligne (« Sélectionner FC Exemple ») ; l'en-tête porte « Tout sélectionner », qui prend l'état indéterminé |

<!-- exemple case-a-cocher:groupe -->

<!-- exemple case-a-cocher:seule -->

<!-- exemple case-a-cocher:encadree -->

<!-- exemple case-a-cocher:de-ligne -->

## États

| État | Case | Coche | Libellé |
|---|---|---|---|
| Non cochée | `surface`, filet `field-border` | aucune | `text` |
| Cochée | pleine de `colored-text` ; la ligne à `theme-tint` | `check` en `surface` | `colored-text` |
| Indéterminée | pleine de `colored-text`, la ligne sans teinte | `remove` en `surface` | `text` |
| Survol | le filet passe à `text` (non cochée) ; la ligne à `theme-tint-strong` (cochée) | inchangée | inchangé |
| Focus | anneau `focus` et contre-anneau `focus-backing` autour de la case, instantané | inchangée | inchangé |
| Erreur | filet `error` (non cochée), message d'erreur dessous avec son icône, `aria-invalid="true"` | inchangée | inchangé |
| Désactivée | fond `background`, bordure tiretée de 1 px `field-border` | `check` ou `remove` en `text-muted` | `text-muted` |

<!-- exemple case-a-cocher:etats -->

Une case **de ligne** de Table n'a pas de ligne à elle : elle reste pleine, sans teinte, et la [Table](table.md) dit sa ligne choisie.

La coche se distingue sans la couleur : cochée, la case est pleine et porte son icône ; non cochée, elle est vide. Sous le Thème d'un Club, `colored-text` est le texte dérivé du chrome (ADR 0005), jamais l'accent : un Club jaune garde une case lisible.

## Comportement

- **Espace** coche et décoche (natif) ; un clic ou un toucher sur le libellé aussi.
- **Indéterminée** : l'état se pose par la propriété DOM `indeterminate` (web) ou `tristate` (Flutter) ; il ne se retire pas seul. Activer « Tout sélectionner » indéterminé coche toutes les lignes.
- **Effet** : la Case ne déclenche rien ; sa valeur part avec le formulaire. Seule exception : dans le Choix multiple d'une Barre de filtres, chaque case filtre la liste tout de suite, comme le reste de la Barre (voir [Choix multiple](choix-multiple.md)). Une case de ligne de Table fait apparaître les actions des lignes cochées, sans déplacer le focus.
- **Contrôlée ou non** : `checked` et `onChange`, ou `defaultChecked`.
- **Toucher** : dans l'app, la ligne entière (case et libellé) est la cible, d'au moins 48 dp de haut.
- **Mouvement** : la coche paraît sans animation ; la teinte change en `duration-fast`, coupé sous le mouvement réduit.

<!-- exemple case-a-cocher:app -->

## Rédaction

- **Règle** · Reflex · relecture : le libellé dit ce qui est vrai quand la case est cochée (« Envoyer une copie au Dirigeant »), jamais une négation (« Ne pas envoyer »).
- **Règle** · Reflex · relecture : la légende d'un groupe pose la question (« Jours d'entraînement »), les libellés ne la répètent pas (« lundi », pas « Entraînement le lundi »).
- **Règle** · Reflex · relecture `error-message` : l'erreur dit ce qui manque, puis quoi faire (« Les conditions ne sont pas acceptées : cochez la case pour continuer. »).
- **Règle** · Floor · lint `uppercase-in-source` : le libellé s'écrit en casse normale.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.3, 7.1, 10.7, 11.1, 11.2, 11.5, 11.6, 11.10 ; pour la cible, le critère 2.5.8 de WCAG 2.2.

- **Rôle et nom** : `checkbox` natif, nommé par son `<label>` ; `aria-checked="mixed"` vient de `indeterminate`. Dans Flutter, `Checkbox` dans une ligne qui porte `Semantics(label:)` et fusionne la case et le libellé (`MergeSemantics`).
- **Description** : aide et erreur par `aria-describedby` ; `aria-invalid` sur erreur ; `id` par `useId`.
- **Groupe** : `<fieldset>` et `<legend>` (web), `Semantics(container: true, label:)` sur le groupe (Flutter).
- **Case de ligne** : nommée par la ligne (`aria-label="Sélectionner FC Exemple"`), jamais « Sélectionner » seul.
- **Icônes** : la coche et le trait sont décoratifs ; l'état vient du rôle.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | atteint la case, ou la quitte ; chaque case d'un groupe est un arrêt |
| Espace | coche ou décoche |

<!-- jetons:debut case-a-cocher-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | libellé | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | libellé, sur le fond | `background` | 4,5:1 | 15,57:1 | oui |
| `colored-text` | cochée, libellé | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `colored-text` | cochée, libellé au survol | `theme-tint-strong` | 4,5:1 | 5,66:1 | oui |
| `field-border` | non cochée, filet | `surface` | 3:1 | 3,59:1 | oui |
| `field-border` | non cochée, filet sur le fond | `background` | 3:1 | 3,23:1 | oui |
| `colored-text` | cochée, case | `theme-tint` | 3:1 | 6,61:1 | oui |
| `colored-text` | cochée, case de ligne et filet du cadre | `surface` | 3:1 | 7,98:1 | oui |
| `surface` | cochée, coche | `colored-text` | 3:1 | 7,98:1 | oui |
| `error` | erreur | `surface` | 4,5:1 | 8,11:1 | oui |
| `text-muted` | désactivée, libellé et coche | `background` | 4,5:1 | 5,56:1 | oui |
| `field-border` | désactivée, bordure tiretée | `background` | 3:1 | 3,23:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `colored-text` sur `surface`, `background` et les deux teintes est une paire déclarée de la source, à 4,5:1, vérifiée sur chaque Thème de référence (`contrast-pairs`), et la coche en `surface` sur la case tient donc autant. Le passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : l'état indéterminé sur « Tout sélectionner » quand une partie des lignes l'est.
- **À éviter** · Reflex · relecture : une Case à cocher pour un réglage qui prend effet tout de suite ; c'est un Interrupteur.
- **À faire** · Floor · test `touch-target-too-small` : une ligne de 48 dp, case et libellé, comme cible dans l'app.
- **À éviter** · Floor · relecture `colored-text-role` : une case cochée à l'accent du Club.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : une option cochée dite par la seule Teinte du Thème, sans case pleine ni coche.
- **À éviter** · Floor · relecture `focus-ring` : un anneau de focus à la couleur du Thème autour de la case.

## Jetons consommés

<!-- jetons:debut case-a-cocher-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond de la case ; la coche |
| `background` | `#eef1f4` | le fond de la case désactivée |
| `theme-tint` | `#e1e7ff` | la ligne d'une case cochée |
| `theme-tint-strong` | `#cad7fc` | la même, au survol |
| `field-border` | `#7a8796` | le filet de la case ; la bordure tiretée du désactivé |
| `colored-text` | `#004aad` | le fond de la case cochée ou indéterminée ; le libellé et le cadre d'une option cochée |
| `text` | `#15191e` | le libellé ; le filet au survol |
| `text-muted` | `#56616e` | le libellé et la coche du désactivé |
| `error` | `#96184f` | le filet et le message d'erreur |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-size-body-dense` | 14 px | le libellé sur le web |
| `line-height-body-dense` | 20 px | le libellé sur le web |
| `font-size-body` | 16 px | le libellé dans l'app |
| `line-height-body` | 24 px | le libellé dans l'app |
| `radius-control` | 4 px | l'arrondi de la case et de sa ligne |
| `space-4` | 4 px | l'écart entre deux cases en colonne |
| `space-8` | 8 px | l'écart entre la case et le libellé, entre deux options encadrées ; le retrait de la ligne |
| `space-12` | 12 px | le retrait d'une option encadrée |
| `control-height` | 40 px | la hauteur d'une option encadrée sur le web |
| `duration-fast` | 100 ms | la couleur au survol et au choix |
| `target-pointer` | 24 px | la cible minimale sur le web |
| `target-touch` | 48 px | la cible dans l'app |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| Flutter | `WSCheckbox` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget, seulement le `ThemeData` (ADR 0011) | `Checkbox` (avec `tristate`) dans une ligne cliquable, ou `CheckboxListTile`, habillés par le `ThemeData` |
| PHP | `.ws-checkbox` | le plugin : le rendu dans `include/dashboard/components/`, la feuille du tableau de bord pour les styles | `<input type="checkbox">` natif et son `<label>` ; `<fieldset>` pour un groupe |
| React | `<Checkbox>` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | `<input type="checkbox">` natif (ADR 0013) ; aucune primitive de Base UI |

## Migration

La Case à cocher remplace les cases brutes de l'app (`Checkbox`, `CheckboxListTile`) et du tableau de bord (`.webisport-form-checkbox`, `.webisport-checkbox-item`).
