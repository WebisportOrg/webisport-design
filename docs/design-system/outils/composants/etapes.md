---
nom: Étapes
statut: Spécifiée
identifiant: [Stepper]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: La liste numérotée des sections d'un formulaire long ou des étapes d'un assistant, qui dit où l'on est, ce qui est fait et ce qui reste, et mène à une étape.
---

# Étapes

## Usage

Les Étapes montrent le plan d'une saisie longue et la place où l'on est. Elles se posent à gauche du [Formulaire en sections](../modeles/formulaire-en-sections.md) et de l'[Assistant en étapes](../modeles/assistant-en-etapes.md).

- **Dans un formulaire en sections**, toutes les étapes se cliquent : les sections sont toutes sur la page, dans l'ordre qu'on veut. Une secrétaire au téléphone avec un Parent passe de l'une à l'autre selon ce qu'il lui dit.
- **Dans un assistant**, on avance dans l'ordre : une étape faite se rejoint d'un clic, une étape à venir ne se rejoint que par « Suivant ».
- Une seule section n'a pas d'Étapes. Un assistant en a de trois à huit (Modèle [Assistant en étapes](../modeles/assistant-en-etapes.md)).
- **Changer de vue dans une fiche** revient aux [Onglets](onglets.md) ; **montrer une part faite d'un tout**, sans étapes nommées, à la [Barre de progression](barre-de-progression.md) ; **raconter ce qui s'est passé**, au [Fil daté](fil-date.md).
- Une [Fenêtre](fenetre.md) ou un [Panneau](panneau.md) n'a jamais d'Étapes : une saisie de plusieurs sections va en page (`long-form-on-page`).

## Anatomie

1. **Cadre** : une [Carte](carte.md) (`surface`, relief `shadow-soft`, rayon `radius-card`), au retrait serré de `space-12`, sans titre visible : le nom du groupe est lu par le lecteur d'écran.
2. **Étape** : une ligne de la hauteur du [Bouton](bouton.md), `control-height` (40 px) sur le web et `target-touch` (48 px) dans l'app, au rayon `radius-control`, retrait de `space-8` de chaque côté. Écart de `space-4` entre deux étapes. Un nom long passe à la ligne et la ligne grandit.
3. **Repère** : un disque de 28 px (<!-- provenance:debut -->celui du prototype retenu ; <!-- provenance:fin -->pas de jeton) au rayon `radius-full`, qui porte le numéro de l'étape en Fjalla One (`font-display`, `font-size-label`, `tnum`), ou une icône Material Symbols Rounded de 18 px. Le même disque, à `theme-tint` avec son numéro en `colored-text`, précède le [Titre de section](titre-de-section.md) de l'étape : le numéro relie la liste à la section.
4. **Nom** : à `space-12` du repère, le titre exact de la section ou de l'étape, en DM Sans `font-size-body-dense` et `line-height-body-dense`, `font-weight-semibold`, en casse normale.
5. **Mention** (facultative) : « à corriger » sous le nom, en `error`, `font-size-detail` et `line-height-detail`.

Les Étapes font 240 px de large à côté du formulaire : de quoi tenir « Date et heure » sur une ligne.

<!-- exemple etapes:libre -->

## Variantes

| Variante | Où | Ce qui se clique | Ce que fait le clic |
|---|---|---|---|
| **libre** (défaut) | un Formulaire en sections | toutes les étapes | mène à la section, sur la même page |
| **dans l'ordre** | un Assistant en étapes | les étapes faites ou à corriger | ouvre l'étape, à son adresse |

<!-- exemple etapes:dans-l-ordre -->

| Forme | Où | Rendu |
|---|---|---|
| **en colonne** (défaut) | au-dessus du point de rupture large de l'[Enveloppe](../modeles/enveloppe.md) (1024 px) | la liste dans sa Carte, à gauche du formulaire |
| **repliée** | en dessous, et dans l'app | une [Section repliable](section-repliable.md) fermée, au-dessus du formulaire, dont le résumé dit où l'on est (« Étape 3 sur 8 : Date et heure ») ; dépliée, la même liste |

<!-- exemple etapes:repliee -->

<!-- exemple etapes:app -->

## États

| État | Repère | Ligne et nom | Quand |
|---|---|---|---|
| Courante | son numéro en `colored-text`, sur un disque à la teinte appuyée, `theme-tint-strong` | fond `theme-tint`, nom en `colored-text` | l'étape ouverte ; dans un formulaire en sections, la section qu'on remplit ou qu'on lit |
| Faite | l'icône `check` en `colored-text`, sur un disque à `theme-tint` | nom en `text` | l'étape passée sans erreur ; dans un formulaire en sections, la section dont chaque Champ obligatoire est rempli et valide |
| À venir | son numéro en `text-muted`, dans un disque au filet de 1 px `field-border` | nom en `text`, ou en `text-muted` si l'étape ne se clique pas encore | le reste |
| À corriger | l'icône `error` en `error`, sur un disque à `error-tint` | nom en `text`, mention « à corriger » | l'étape porte une erreur après un envoi, ou n'est plus valable |
| Survol (étape cliquable) | inchangé | fond `background` ; l'étape courante, déjà teintée, ne change pas | |
| Focus | inchangé | anneau `focus` et contre-anneau `focus-backing` autour de la ligne, instantané | |

- **Tout nom qui se clique est souligné** au repos, comme un [Lien](lien.md) (`click-cue`) : on voit ce qui mène quelque part sans l'essayer. Une étape à venir d'un assistant est un texte, sans soulignement.
- **Une étape à la fois courante et à corriger** garde le fond de la courante et le repère d'erreur.
- L'état ne repose jamais sur la seule couleur : le repère change de forme (coche, numéro sur un disque plein, numéro dans un filet, icône d'erreur), et la mention est écrite (`meaning-by-color-alone`).
- Les disques des étapes sont l'une des trois places d'une pastille (`icon-on-tinted-disc`) : à la Teinte du Thème, ou au Lavis de l'erreur, jamais en aplat de chrome. La teinte appuyée distingue la courante d'une étape faite.

<!-- exemple etapes:etats -->

## Comportement

- **Libre** : choisir une étape amène le titre de sa section en haut de l'écran, sans défilement animé, et y met le focus. Rien n'est vérifié ni perdu. L'étape courante suit la section qui a le focus, sinon celle qui occupe le haut de l'écran.
- **Dans l'ordre** : choisir une étape faite l'ouvre, sans vérifier celle qu'on quitte, dont la saisie reste enregistrée. Le détail est dans l'[Assistant en étapes](../modeles/assistant-en-etapes.md).
- **Mise à jour** : une étape devient faite dès que sa section est complète, sans attendre l'envoi. Elle ne passe à corriger qu'après un envoi ou une vérification, jamais pendant une première saisie.
- **Défilement** : en colonne, à côté d'un formulaire en sections, la liste reste en vue quand la page défile, sous `space-24` de marge ; plus haute que l'écran, elle défile seule. À côté d'un assistant, qui ne montre qu'une étape, elle défile avec la page. Repliée, elle ne colle jamais : elle prendrait une part de l'écran que l'agrandissement du texte rend trop grande. À 200 %, un écran courant passe sous le point de rupture large, et prend la forme repliée.
- **Mouvement** : la couleur change en `duration-fast` au survol ; rien ne se remplit ni ne glisse d'une étape à l'autre.

## Rédaction

- **Règle** · Reflex · relecture : le nom d'une étape est le titre exact de sa section, un à trois mots, sans verbe (« Identité », « Date et heure »).
- **Règle** · Reflex · relecture : les noms ne portent pas leur numéro en texte (« Adresse », jamais « 4. Adresse ») ; le repère le montre.
- **Règle** · Reflex · relecture : le résumé replié dit la place, le total et le nom (« Étape 3 sur 8 : Date et heure »).
- **Règle** · Floor · lint `uppercase-in-source` : le nom s'écrit et s'affiche en casse normale.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 3.3, 7.1, 7.3, 9.3, 10.7, 12.6 ; pour la cible, le critère 2.5.8 de WCAG 2.2.

- **Structure** : un `<nav>` nommé (« Sections du formulaire » ou « Étapes ») qui porte un `<ol>`. L'étape courante porte `aria-current="step"`.
- **Rôle** : un lien vers la section (`href="#adresse"`) ou vers l'adresse de l'étape ; une étape qui ne se clique pas est un texte, jamais un lien désactivé.
- **Nom** : chaque étape dit son nom puis son état : « Identité, faite », « Adresse, étape courante, à corriger », « Contact, à venir ». C'est un seul texte masqué visuellement, et le nom et la mention visibles sont masqués aux technologies d'assistance (`composed-accessible-name`, Fondation [Accessibilité](../../socle/fondations/accessibilite.md)). Les repères sont décoratifs (`aria-hidden="true"`).
- **Focus** : après un clic, il va au titre de la section ou de l'étape (`tabindex="-1"`), lu en premier. Un changement d'état n'est pas annoncé par la liste : le résumé des erreurs ou l'état de l'enregistrement le dit.
- **Flutter** : chaque ligne fusionne le repère et le nom (`MergeSemantics`), avec `Semantics(selected: true)` sur la courante.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passe d'une étape cliquable à l'autre, puis au formulaire |
| Entrée | mène à l'étape |

<!-- jetons:debut etapes-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `colored-text` | courante, numéro | `theme-tint-strong` | 4,5:1 | 5,66:1 | oui |
| `colored-text` | courante, nom | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `colored-text` | faite, coche | `theme-tint` | 3:1 | 6,61:1 | oui |
| `text` | nom | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | nom au survol | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | à venir, numéro et nom | `surface` | 4,5:1 | 6,19:1 | oui |
| `field-border` | à venir, filet du disque | `surface` | 3:1 | 3,59:1 | oui |
| `error` | à corriger, icône | `error-tint` | 3:1 | 6,23:1 | oui |
| `error` | à corriger, mention | `surface` | 4,5:1 | 8,11:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `colored-text` sur les deux teintes et sur `surface` sont des paires déclarées, vérifiées sur chaque Thème de référence (`contrast-pairs`). Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture `long-form-on-page` : les Étapes à gauche d'un formulaire de plusieurs sections, chaque section portant le même numéro.
- **À éviter** · Reflex · relecture : une étape à venir d'un assistant qu'on peut ouvrir avant d'avoir passé les précédentes.
- **À faire** · Reflex · relecture : toutes les étapes d'un formulaire en sections cliquables, même vides ou à corriger.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : une étape à corriger dite par le seul rose de son disque.
- **À faire** · Reflex · relecture `click-cue` : souligner chaque nom qui se clique.
- **À éviter** · Reflex · relecture `accent-is-rare` : le disque de l'étape courante à l'accent du Club ; il est à la Teinte du Thème, appuyée.
- **À éviter** · Reflex · relecture `icon-on-tinted-disc` : un disque en aplat de chrome, dans la liste ou devant le titre d'une section.
- **À éviter** · Floor · relecture `one-color-one-subject` : le vert du succès pour une étape faite ; ce n'est ni de l'argent reçu ni un résultat, elle prend la Teinte du Thème.

## Jetons consommés

<!-- jetons:debut etapes-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond de la Carte |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief de la Carte |
| `theme-tint` | `#e1e7ff` | la ligne de l'étape courante ; le disque d'une étape faite |
| `theme-tint-strong` | `#cad7fc` | le disque de l'étape courante |
| `colored-text` | `#004aad` | le nom et le numéro de l'étape courante, la coche |
| `background` | `#eef1f4` | le survol d'une autre étape |
| `text` | `#15191e` | le nom |
| `text-muted` | `#56616e` | le numéro d'une étape à venir ; son nom, si elle ne se clique pas |
| `field-border` | `#7a8796` | le filet du disque d'une étape à venir |
| `error` | `#96184f` | l'icône et la mention « à corriger » |
| `error-tint` | `#ffd4e9` | le disque d'une étape à corriger |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `font-display` | `"Fjalla One", sans-serif` | le numéro |
| `font-size-label` | 13 px | le numéro |
| `line-height-label` | 16 px | le numéro |
| `font-text` | `"DM Sans", sans-serif` | le nom, la mention |
| `font-weight-semibold` | 600 | le nom |
| `font-size-body-dense` | 14 px | le nom |
| `line-height-body-dense` | 20 px | le nom |
| `font-size-detail` | 13 px | la mention |
| `line-height-detail` | 18 px | la mention |
| `radius-card` | 8 px | la Carte |
| `radius-control` | 4 px | la ligne |
| `radius-full` | 9999 px | le disque |
| `space-4` | 4 px | entre deux étapes |
| `space-8` | 8 px | le retrait d'une ligne |
| `space-12` | 12 px | le retrait de la Carte ; entre le repère et le nom |
| `space-24` | 24 px | la marge au-dessus de la liste qui reste en vue |
| `control-height` | 40 px | la hauteur d'une ligne sur le web |
| `target-touch` | 48 px | la hauteur d'une ligne dans l'app |
| `duration-fast` | 100 ms | la couleur au survol |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSStepper` | une Section repliable et ses lignes ; jamais le `Stepper` de Material, dont le dessin et les Boutons ne suivent pas cette Fiche | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget (ADR 0011) |
| PHP | `.ws-stepper`, avec `--ordered` | `<nav>`, `<ol>` et des liens natifs | le plugin |
| React | `Stepper` | `<nav>`, `<ol>` et des liens (le lien du routeur dans l'ordre) ; aucune primitive de Base UI (ADR 0013) | Webigestion ; le paquet ne livre aucun Composant React |

## Migration

Les Étapes remplacent `WizardProgressHeader` de l'app et l'en-tête de `form-wizard.js` du tableau de bord.
