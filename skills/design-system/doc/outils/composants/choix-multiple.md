---
nom: Choix multiple
statut: Spécifiée
identifiant: [ChoicePicker]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: Fait choisir plusieurs valeurs parmi beaucoup, repliées dans un résumé de la hauteur d'une Liste de choix qui ouvre des Cases à cocher.
---

# Choix multiple

## Usage

Le Choix multiple fait choisir plusieurs valeurs d'une même liste fermée, trop nombreuses pour être toutes montrées : les catégories d'un stage, les catégories ou les statuts des Inscriptions qu'on filtre. Replié, il tient dans la hauteur d'une [Liste de choix](liste-de-choix.md) et dit ce qui est choisi ; ouvert, il montre un groupe de [Cases à cocher](case-a-cocher.md).

- **Quelques options dans un formulaire**, qu'on gagne à voir toutes, prennent un groupe de [Cases à cocher](case-a-cocher.md) à légende : un Choix multiple les cacherait derrière un clic. Il commence là où le groupe de cases déborde, au-delà de six options, le seuil des Puces de filtre.
- **Une seule valeur** est une [Liste de choix](liste-de-choix.md), qui n'a jamais de `multiple`.
- **Dans une Barre de filtres**, un filtre à plusieurs valeurs prend des [Puces de filtre](puces-de-filtre.md) s'il a au plus six valeurs et qu'aucun autre groupe de Puces n'est dans la Barre ; sinon, un Choix multiple compact, dont les valeurs choisies reviennent en Filtres actifs sous la Barre (voir [Barre de filtres](barre-de-filtres.md)).
- **Des personnes parmi des centaines**, qu'on cherche sur le serveur (ajouter des Licenciés à un groupe, convoquer à un entraînement : `group-member-picker.js`, `training-callup-picker.js`), ne sont pas un Choix multiple : c'est une [Table](table.md) à Cases de ligne, dans une [Fenêtre](fenetre.md) ou un [Panneau](panneau.md).
- **Une action** sur plusieurs lignes n'est pas un choix : elle part de la sélection d'une Table.

## Anatomie

1. **Libellé** : au-dessus du résumé, toujours visible, comme celui de la Liste de choix ; `font-size-body-dense`, `font-weight-semibold`, en `text`.
2. **Résumé** : un bouton qui a l'allure de la Liste de choix (fond `surface`, filet de 1 px `field-border`, rayon `radius-control`, marge intérieure de `space-12` à gauche, `space-8` à droite), à la hauteur du Bouton : `control-height` (40 px) sur le web, `control-height-compact` (32 px) en compact, `target-touch` (48 px) dans l'app.
3. **Valeur** : le texte du résumé, qui dit les valeurs choisies (voir Rédaction), en `text`, sur une ligne, coupé par des points de suspension s'il déborde ; ou, sans valeur, le libellé par défaut d'un filtre (« Toutes ») ou l'invite d'un formulaire (« Choisir des catégories ») en `text-muted`.
4. **Chevron** : l'icône `keyboard_arrow_down` de 20 px, `text-muted`, à droite, décorative ; retournée quand le Choix est ouvert.
5. **Panneau des choix** : sous le résumé, à `space-4`, au moins à sa largeur et au plus 20 rem ; fond `surface`, relief `shadow-soft`, filet de 1 px `line`, rayon `radius-card`, comme le [Menu](menu.md) ; marge intérieure de `space-8` en haut et en bas, `space-12` sur les côtés. Il défile au-delà de huit cases visibles. C'est un groupe nommé par le libellé.
6. **Recherche** (au-delà de 15 options, le seuil de la Liste de choix à recherche) : un [Champ](champ.md) de type recherche, compact, en tête du panneau, qui filtre les cases à la frappe. Par exception à la Fiche Champ, son libellé n'est pas visible : le panneau est étroit, et s'ouvre sous un contrôle déjà nommé. La loupe dit la recherche à l'œil, et le nom accessible reste<!-- provenance:debut --> (arbitrage de Victor, #90)<!-- provenance:fin -->.
7. **Cases** : une [Case à cocher](case-a-cocher.md) par option, sans cadre, dans l'ordre des options, séparées de `space-4` ; cochée, sa ligne prend la Teinte du Thème. Des options en familles se rangent sous des sous-titres en `text-muted` (les catégories par sport).
8. **Tout choisir** (formulaire seulement) : une première case « Toutes les catégories », indéterminée quand une partie des options l'est. Un filtre n'en a pas : sans valeur, il les prend déjà toutes.
9. **Aide** et **erreur** (formulaire seulement) : sous le résumé, comme celles du Champ.

<!-- exemple choix-multiple:filtre -->

## Variantes

| Variante | Sans valeur, le résumé dit | Emploi |
|---|---|---|
| **filtre** | le libellé par défaut, « Tous » ou « Toutes » : aucune valeur choisie veut dire toutes les valeurs | une Barre de filtres, toujours en compact ; chaque changement filtre tout de suite |
| **formulaire** | l'invite, en `text-muted` : aucune valeur choisie veut dire aucune | un champ de formulaire (les catégories d'un stage) ; la valeur s'enregistre avec le formulaire |
| **compacte** | — | l'une ou l'autre, à `control-height-compact` (32 px) : la Barre de filtres, une ligne de Table |

Dans l'app, le résumé ouvre une page plein écran plutôt qu'un panneau : son titre est le libellé, ses cases sont des lignes de `target-touch`, « Tout choisir » en tête, et un Bouton principal « Garder ce choix » la referme en gardant les cases cochées ; le retour la referme sans le garder.

<!-- exemple choix-multiple:formulaire -->

<!-- exemple choix-multiple:app -->

<!-- exemple choix-multiple:app-page -->

## États

| État | Rendu |
|---|---|
| Repos | fond `surface`, filet `field-border`, valeur en `text`, ou libellé par défaut et invite en `text-muted` |
| Survol (web) | le filet passe à `text` |
| Focus | anneau `focus` et contre-anneau `focus-backing` sur le résumé, instantané |
| Ouvert | le panneau sous le résumé, le chevron retourné ; le focus reste sur le résumé |
| Aucun résultat (recherche) | une ligne en `text-muted` à la place des cases (« Aucune catégorie ne contient « u2 » ») |
| Erreur (formulaire) | filet `error`, message d'erreur dessous avec son icône, `aria-invalid="true"` sur le résumé |
| Désactivé | fond `background`, filet tireté de 1 px `field-border`, valeur en `text-muted` ; le résumé ne s'ouvre pas |

<!-- exemple choix-multiple:etats -->

Une option qu'on ne peut pas choisir reste visible, désactivée comme la Case à cocher, et dit pourquoi dans son libellé (« U13 (complet) »). Le désactivé suit la Fondation [Couleur](../../socle/fondations/couleur.md) : jamais d'opacité globale.

## Comportement

- **Ouvrir et refermer** : un clic, Entrée ou Espace sur le résumé ouvre le panneau, et le referme. Échap, depuis le résumé ou une case, le referme et rend le focus au résumé. Un appui hors du Composant, ou le focus qui le quitte, le referme sans rien changer. Un seul Choix multiple est ouvert à la fois.
- **Sans fenêtre** : le panneau n'est pas modal et ne piège pas le focus ; Tab va du résumé aux cases, puis sort du Composant, qui se referme.
- **Cocher** : chaque case cochée ou décochée change tout de suite la valeur et le résumé ; le panneau reste ouvert pour en cocher d'autres. Dans une Barre de filtres, la liste se filtre à chaque case, sans bouton « Appliquer » ; dans un formulaire, la valeur part avec lui.
- **Recherche** : la saisie filtre les cases qui la contiennent, sans tenir compte des accents ni de la casse, comme la Liste de choix à recherche ; elle ne décoche rien, et une case cochée cachée par la recherche reste dans la valeur.
- **Sans JavaScript** : le résumé et le panneau sont un `<details>` natif, qui s'ouvre et se referme seul ; les cases s'envoient avec le formulaire (`categories[]`), et la Barre de filtres montre son Bouton « Appliquer les filtres ». Le script ajoute la valeur jointe, le résumé à jour, Échap et la fermeture au dehors.
- **Valeur** : les valeurs choisies, dans l'ordre des options, jamais dans l'ordre des clics. Dans une Barre de filtres, un seul paramètre de l'URL, les valeurs jointes par une virgule (`categories=u11,u13`), pour qu'un lien partagé retrouve la même liste.
- **Toucher** : dans l'app, la page des choix ; sur le web au toucher, le panneau, chaque case faisant au moins `target-pointer`.
- **Mouvement** : le panneau paraît et disparaît sans glissement, le chevron se retourne sans rotation animée.

## Rédaction

- **Règle** · Reflex · relecture : le libellé nomme ce qu'on choisit, au singulier (« Catégorie », « Statut »), comme celui de la Liste de choix ; l'invite d'un formulaire commence par un verbe et dit le pluriel (« Choisir des catégories »).
- **Règle** · Reflex · relecture : sans valeur, le résumé d'un filtre dit « Tous » ou « Toutes », accordé au nom du filtre, jamais « Aucun » : aucune valeur choisie veut dire toutes.
- **Règle** · Reflex · relecture : le résumé dit les valeurs choisies dans l'ordre des options, deux au plus, séparées par une virgule, puis le reste en nombre : « U13 », « U11, U13 », « U11, U13 et 2 autres », « U11, U13 et 1 autre ».
- **Règle** · Reflex · relecture : les options sont courtes, sans article, dans un ordre qui a un sens (l'âge des catégories, le cycle d'un statut, puis l'alphabet).
- **Règle** · Reflex · relecture : la ligne « aucun résultat » de la recherche reprend la saisie, pour qu'on voie la faute de frappe.
- **Règle** · Reflex · relecture `error-message` : l'erreur dit ce qui manque, puis quoi faire (« Aucune catégorie choisie : choisissez-en au moins une. »).
- **Règle** · Floor · lint `uppercase-in-source` : le libellé, le résumé et les options s'écrivent en casse normale, et restent en casse normale à l'écran.
- **Règle** · Reflex · lint `context-vocabulary` : une option prend le mot de `webisport-context/GLOSSARY.md` (« Licencié », pas « adhérent »).

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3 (contrastes), 7.1, 7.3 (scripts et clavier), 7.5 (messages de statut), 10.7 (focus visible), 11.1, 11.2 (étiquettes), 11.5, 11.6 (regroupement et légende), 11.10 (contrôle de saisie) ; pour les cibles, le critère 2.5.8 de WCAG 2.2.

- **Résumé** : le `<summary>` d'un `<details>` natif, que le lecteur d'écran dit bouton, réduit ou développé, sans `aria-expanded` à poser. Il est nommé par le libellé puis la valeur (`aria-labelledby` vers les deux) : « Catégorie, U11, U13 et 2 autres, bouton, réduit ». Le chevron est décoratif (`aria-hidden="true"`).
- **Groupe** : le panneau est un `<fieldset>` dont la `<legend>` reprend le libellé, masquée à l'œil puisque le libellé est déjà visible au-dessus ; chaque case est un `checkbox` natif nommé par son `<label>`. Dans Flutter, la page des choix porte le libellé en titre, et chaque ligne fusionne la case et son libellé (`MergeSemantics`).
- **Changement de contexte** : cocher une case ne déplace pas le focus et n'ouvre rien ; dans une Barre de filtres, la zone `role="status"` de la Table dit le nombre de résultats (« 12 Inscriptions »).
- **Recherche** : son `<label>`, masqué à l'œil, dit ce qu'on cherche (« Rechercher une catégorie ») ; une invite n'en tient jamais lieu. Dans Flutter, un `Semantics(label:)` le dit. Le nombre de cases trouvées s'annonce dans une zone `role="status"` après une pause de la frappe, comme la Liste de choix à recherche.
- **Erreur** : `aria-invalid="true"` et le message relié au résumé par `aria-describedby`.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | atteint le résumé, passe aux cases du panneau ouvert, puis quitte le Composant, qui se referme |
| Entrée, Espace | sur le résumé, ouvre ou referme le panneau |
| Espace | sur une case, la coche ou la décoche |
| Échap | referme le panneau et rend le focus au résumé |

<!-- jetons:debut choix-multiple-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | libellé | `background` | 4,5:1 | 15,57:1 | oui |
| `text` | repos, valeur | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | libellé par défaut, invite, chevron | `surface` | 4,5:1 | 6,19:1 | oui |
| `field-border` | repos, filet du résumé | `surface` | 3:1 | 3,59:1 | oui |
| `field-border` | repos, filet du résumé sur le fond | `background` | 3:1 | 3,23:1 | oui |
| `text` | survol, filet | `surface` | 3:1 | 17,33:1 | oui |
| `text` | option, libellé d'une case | `surface` | 4,5:1 | 17,33:1 | oui |
| `colored-text` | option cochée, case et libellé | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `text-muted` | aucun résultat, sous-titre d'une famille | `surface` | 4,5:1 | 6,19:1 | oui |
| `error` | erreur | `surface` | 4,5:1 | 8,11:1 | oui |
| `text-muted` | désactivé | `background` | 4,5:1 | 5,56:1 | oui |
| `field-border` | désactivé, filet tireté | `background` | 3:1 | 3,23:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, la case cochée en `colored-text` sur `theme-tint` est une paire déclarée de la source, à 4,5:1, vérifiée sur chaque Thème de référence (`contrast-pairs`), comme dans la Fiche de la Case à cocher. Le texte d'un Choix désactivé est exempt de contraste (WCAG 1.4.3) ; il tient pourtant 4,5:1, et le tireté le distingue sans la couleur. Le passage au lecteur d'écran (NVDA sur le web, VoiceOver ou TalkBack dans l'app) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : un `<details>` natif pour le résumé et son panneau, qui s'ouvre sans script, plutôt qu'un bouton et une liste recodés.
- **À éviter** · Reflex · relecture : un `<select multiple>`, qu'on ne sait pas manier sans Ctrl et que le toucher rend mal.
- **À faire** · Reflex · relecture : un groupe de Cases à cocher à légende, toutes visibles, quand le formulaire n'a que quelques options.
- **À éviter** · Reflex · relecture : un résumé qui ne dit que le nombre (« 3 sélectionnés ») ; il nomme les deux premières valeurs.
- **À faire** · Floor · test `axe-core` : un Choix multiple dont le résumé, le groupe et chaque case ont un nom, et que la page passe sans violation.
- **À faire** · Reflex · relecture `soft-relief-misused` : le relief doux sous le panneau ouvert, jamais sous le résumé.
- **À éviter** · Floor · relecture `colored-text-role` : des cases cochées à l'accent du Club.
- **À faire** · Floor · test `touch-target-too-small` : des lignes de 48 dp, case et libellé, dans la page des choix de l'app.
- **À éviter** · Floor · relecture `focus-ring` : un panneau qui piège le focus, ou un résumé dont l'anneau prend la couleur du Thème.

## Jetons consommés

<!-- jetons:debut choix-multiple-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond du résumé et du panneau |
| `background` | `#eef1f4` | le fond du désactivé |
| `text` | `#15191e` | le libellé, la valeur, les options ; le filet au survol |
| `text-muted` | `#56616e` | le libellé par défaut, l'invite, le chevron, la ligne « aucun résultat », les sous-titres ; le désactivé |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief du panneau |
| `line` | `#dde2e7` | le filet du panneau |
| `theme-tint` | `#e1e7ff` | la ligne d'une case cochée, par la Case à cocher |
| `field-border` | `#7a8796` | le filet du résumé ; le tireté du désactivé |
| `colored-text` | `#004aad` | la case cochée, par la Case à cocher |
| `error` | `#96184f` | le filet et le message d'erreur |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
| `font-text` | `"DM Sans", sans-serif` | le libellé, la valeur, les options |
| `font-weight-semibold` | 600 | le libellé |
| `font-size-body-dense` | 14 px | le libellé, la valeur et les options sur le web |
| `line-height-body-dense` | 20 px | le libellé, la valeur et les options sur le web |
| `font-size-body` | 16 px | la valeur et les options dans l'app |
| `line-height-body` | 24 px | la valeur et les options dans l'app |
| `radius-control` | 4 px | l'arrondi du résumé |
| `radius-card` | 8 px | l'arrondi du panneau |
| `space-4` | 4 px | l'écart entre le libellé et le résumé, entre le résumé et le panneau, entre deux cases |
| `space-8` | 8 px | la marge droite du résumé, la marge verticale du panneau |
| `space-12` | 12 px | la marge gauche du résumé, la marge latérale du panneau |
| `control-height` | 40 px | la hauteur du résumé sur le web |
| `control-height-compact` | 32 px | la hauteur du résumé en compact |
| `target-pointer` | 24 px | la cible minimale d'une case sur le web |
| `target-touch` | 48 px | la hauteur du résumé et des lignes dans l'app |
<!-- jetons:fin -->

Les cases consomment les jetons de la [Case à cocher](case-a-cocher.md), la recherche ceux du [Champ](champ.md).

## Plateformes

| Plateforme | Nom | Où vit le code | Sur quoi il repose |
|---|---|---|---|
| Flutter | `WSChoicePicker` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget (ADR 0011) | un champ qui ouvre une page de `WSCheckbox` en lignes, avec « Tout choisir » et un Bouton « Garder ce choix » |
| PHP | `.ws-choice-picker`, avec `--compact` | le plugin (`Webisport_Outils_Choice_Picker` et son rendu JS au même balisage) ; la Barre de filtres en tire les Filtres actifs | `<details>` et `<summary>` natifs, un `<fieldset>` de Cases à cocher (`name[]`), un champ caché pour la valeur jointe (ADR 0013). |
| React | `ChoicePicker` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | le même balisage natif, `<details>` et `<fieldset>` de `<input type="checkbox">` (ADR 0013) |

## Migration

Le Choix multiple part de l'implémentation du tableau de bord (plugin-webisport#160), qui l'a créé pour filtrer les Inscriptions. Il remplace `choice-picker.js`, `filter-multiselect.js` au-delà de six valeurs, et `CategorySelectionPage` de l'app, dont la page des choix garde la forme.

Le rendu de plugin-webisport#160 couvre la variante filtre compacte ; la recherche, les familles, « Tout choisir », l'erreur et les options désactivées y entrent avec le premier écran qui en a besoin.
