---
nom: Choix unique
statut: Spécifiée
identifiant: [RadioGroup]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: Fait choisir une seule option parmi quelques-unes, toutes visibles, sous une question ; l'option choisie prend la Teinte du Thème et son point.
---

# Choix unique

## Usage

Le Choix unique fait choisir une option, une seule, parmi deux à cinq options qu'on gagne à voir ensemble : Oui ou Non, un mode de paiement, le format d'un entraînement.

- **Plus de cinq options**, ou des options longues, prennent la [Liste de choix](liste-de-choix.md) (arbitrage de Victor, #24 ; au-delà de cinq, le groupe prend plus de place qu'il n'aide à comparer).
- **Plusieurs options à la fois** prennent des [Cases à cocher](case-a-cocher.md).
- **Un oui ou non qui prend effet tout de suite** est un [Interrupteur](interrupteur.md) ; un oui ou non qui est une réponse (« Le Membre a-t-il déjà été licencié ? ») est un Choix unique Oui et Non, jamais une Case à cocher, qui ne distingue pas « non » de « pas répondu ».
- **Des onglets** (changer de contenu) sont des [Onglets](onglets.md), et changer la présentation des mêmes données (Table ou Graphe) est un [Choix de la vue](choix-de-la-vue.md), pas un Choix unique.

## Anatomie

1. **Groupe** : un `<fieldset>` dont la `<legend>` pose la question, au style du libellé d'un [Champ](champ.md).
2. **Option** : un `<input type="radio">` natif, sans apparence du système (`appearance: none`), dessiné par le Support, et son `<label>` ; ensemble, ils couvrent au moins `target-pointer` (24 px) sur le web et `target-touch` (48 dp) dans l'app.
3. **Rond** : un cercle de la taille de la case d'une [Case à cocher](case-a-cocher.md), au rayon `radius-full`, sur `surface`, au filet de 1 px `field-border`.
4. **Point** : choisi, le filet du rond passe à `colored-text` et un point plein de `colored-text` occupe sa moitié centrale.
5. **Libellé** : à droite du rond, à `space-8`, en `text`, à la taille du corps de l'écran ; tout le libellé est cliquable.
6. **Ligne** : le rond et son libellé, sur une même ligne au rayon `radius-control`, retrait de `space-8` de chaque côté. Choisie, la ligne prend la Teinte du Thème, `theme-tint`, et son libellé `colored-text`, comme une [Case à cocher](case-a-cocher.md) cochée.
7. **Aide** d'une option (facultative) : sous son libellé, en `text-muted` (`colored-text` une fois choisie), `font-size-caption`.
8. **Aide** et **erreur** du groupe : sous la légende pour l'aide, sous les options pour l'erreur, comme celles du Champ.

## Variantes

| Variante | Effet |
|---|---|
| **en colonne** (défaut) | les options l'une sous l'autre, à `space-4` ; la lecture la plus sûre |
| **en ligne** | les options côte à côte, à `space-8`, chacune **encadrée** comme une Case à cocher (filet `field-border`, `colored-text` une fois choisie, retrait `space-12`, hauteur du Bouton), pour deux ou trois options d'un mot (Oui et Non) ; elles repassent en colonne quand la place manque |

<!-- exemple choix-unique:en-colonne -->

<!-- exemple choix-unique:en-ligne -->

## États

| État | Rond | Point | Libellé |
|---|---|---|---|
| Non choisi | `surface`, filet `field-border` | aucun | `text` |
| Choisi | `surface`, filet `colored-text` ; la ligne à `theme-tint` | plein de `colored-text` | `colored-text` |
| Survol | le filet passe à `text` (non choisi) ; la ligne à `theme-tint-strong` (choisi) | inchangé | inchangé |
| Focus | anneau `focus` et contre-anneau `focus-backing` autour du rond, instantané | inchangé | inchangé |
| Erreur | filet `error` sur chaque rond non choisi, message d'erreur sous le groupe avec son icône, `aria-invalid="true"` sur chaque option | inchangé | inchangé |
| Désactivé | fond `background`, bordure tiretée de 1 px `field-border` | `text-muted` | `text-muted` |

<!-- exemple choix-unique:etats -->

Le choix se distingue sans la couleur : seul le rond choisi porte un point.

## Comportement

- **Flèches** : dans le groupe, les flèches déplacent le focus et choisissent l'option suivante ou précédente (natif) ; Tab entre dans le groupe sur l'option choisie, ou sur la première s'il n'y en a pas, puis en sort.
- **Espace** choisit l'option qui a le focus quand aucune ne l'est. Un clic ou un toucher sur le libellé choisit l'option.
- **Pas de présélection** quand la réponse engage la personne ou qu'elle doit la donner (Oui ou Non d'une licence) : le groupe part sans choix, et l'erreur dit à l'envoi qu'il manque une réponse. Une valeur par défaut sûre se présélectionne (« Toutes les équipes »).
- **Pas de retour à vide** : une option choisie ne se décoche pas ; une réponse facultative offre une option « Je ne sais pas » ou « Aucun ».
- **Effet** : le choix ne déclenche rien et ne change pas d'écran (WCAG 3.2.2) ; il peut faire paraître des champs liés sous le groupe, sans déplacer le focus.
- **Toucher** : dans l'app, chaque option est une ligne d'au moins 48 dp.
- **Mouvement** : le point paraît sans animation ; la teinte change en `duration-fast`, coupé sous le mouvement réduit.

<!-- exemple choix-unique:app -->

## Rédaction

- **Règle** · Reflex · relecture : la légende pose une question ou nomme la donnée (« Le Membre a-t-il déjà été licencié ? », « Mode de paiement »).
- **Règle** · Reflex · relecture : les libellés sont courts, parallèles, sans répéter la légende, et ne se recouvrent pas (« Moins de 18 ans », « 18 ans et plus »).
- **Règle** · Reflex · relecture `error-message` : l'erreur dit ce qui manque, puis quoi faire (« Aucune réponse : choisissez Oui ou Non. »).
- **Règle** · Reflex · relecture `button-label` : « Oui » et « Non » sont des réponses d'un Choix unique, jamais les libellés d'un Bouton.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.3, 7.1, 7.3, 10.7, 11.1, 11.2, 11.5, 11.6, 11.7, 11.10 ; pour la cible, le critère 2.5.8 de WCAG 2.2.

- **Rôle et nom** : `radio` natif dans un `<fieldset>`, chaque option nommée par son `<label>`, le groupe par sa `<legend>` ; toutes les options d'un groupe partagent un `name`.
- **Flutter** : `RadioGroup` et ses `Radio`, chaque option dans une ligne qui fusionne le rond et le libellé (`MergeSemantics`) ; le groupe porte `Semantics(container: true, label:)`.
- **Description** : aide et erreur du groupe par `aria-describedby` sur le `<fieldset>` ; l'aide d'une option par `aria-describedby` sur cette option.
- **Point** : décoratif ; l'état vient du rôle (`checked`).

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | entre dans le groupe (sur l'option choisie), ou en sort |
| Flèches | choisissent l'option suivante ou précédente |
| Espace | choisit l'option qui a le focus |

<!-- jetons:debut choix-unique-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | libellé | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | libellé, sur le fond | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | aide d'une option non choisie | `surface` | 4,5:1 | 6,19:1 | oui |
| `colored-text` | choisi, libellé et aide | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `colored-text` | choisi, libellé au survol | `theme-tint-strong` | 4,5:1 | 5,66:1 | oui |
| `field-border` | non choisi, filet | `surface` | 3:1 | 3,59:1 | oui |
| `field-border` | non choisi, filet sur le fond | `background` | 3:1 | 3,23:1 | oui |
| `colored-text` | choisi, filet et point | `surface` | 3:1 | 7,98:1 | oui |
| `colored-text` | choisi, filet et point sur la teinte | `theme-tint` | 3:1 | 6,61:1 | oui |
| `error` | erreur | `surface` | 4,5:1 | 8,11:1 | oui |
| `text-muted` | désactivé, libellé et point | `background` | 4,5:1 | 5,56:1 | oui |
| `field-border` | désactivé, bordure tiretée | `background` | 3:1 | 3,23:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `colored-text` sur `surface`, `background` et les deux teintes est une paire déclarée de la source, à 4,5:1, vérifiée sur chaque Thème de référence (`contrast-pairs`). Le passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : un Choix unique Oui et Non, sans présélection, pour une réponse que la personne doit donner.
- **À éviter** · Reflex · relecture : une Case à cocher pour une réponse Oui ou Non, qui confond « non » et « pas répondu ».
- **À faire** · Reflex · relecture : une `<legend>` qui pose la question, plutôt qu'un paragraphe au-dessus du groupe.
- **À éviter** · Floor · relecture `colored-text-role` : un rond choisi à l'accent du Club, ou à une couleur passée en paramètre comme `CustomRadio`.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : une option choisie dite par la seule Teinte du Thème, sans son point.
- **À éviter** · Floor · test `touch-target-too-small` : un rond de l'app sans sa ligne de 48 dp, comme les `Radio` de `LicenceYesNoChoice` hors de leur libellé.

## Jetons consommés

<!-- jetons:debut choix-unique-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond du rond |
| `background` | `#eef1f4` | le fond du rond désactivé |
| `theme-tint` | `#e1e7ff` | la ligne de l'option choisie |
| `theme-tint-strong` | `#cad7fc` | la même, au survol |
| `field-border` | `#7a8796` | le filet du rond ; la bordure tiretée du désactivé |
| `colored-text` | `#004aad` | le filet et le point du rond choisi ; le libellé et le cadre de l'option choisie |
| `text` | `#15191e` | les libellés, la légende ; le filet au survol |
| `text-muted` | `#56616e` | l'aide d'une option ; le désactivé |
| `error` | `#96184f` | le filet et le message d'erreur |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
| `font-text` | `"DM Sans", sans-serif` | les libellés |
| `font-size-body-dense` | 14 px | les libellés sur le web |
| `line-height-body-dense` | 20 px | les libellés sur le web |
| `font-size-body` | 16 px | les libellés dans l'app |
| `line-height-body` | 24 px | les libellés dans l'app |
| `font-size-caption` | 12 px | l'aide d'une option |
| `line-height-caption` | 16 px | l'aide d'une option |
| `radius-full` | 9999 px | le rond et le point |
| `radius-control` | 4 px | l'arrondi de la ligne |
| `space-4` | 4 px | entre deux options en colonne |
| `space-8` | 8 px | l'écart entre le rond et le libellé, entre deux options en ligne ; le retrait de la ligne |
| `space-12` | 12 px | le retrait d'une option encadrée |
| `control-height` | 40 px | la hauteur d'une option encadrée sur le web |
| `duration-fast` | 100 ms | la couleur au survol et au choix |
| `target-pointer` | 24 px | la cible minimale sur le web |
| `target-touch` | 48 px | la cible dans l'app |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| Flutter | `WSRadioGroup` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget, seulement le `ThemeData` (ADR 0011) | `RadioGroup` et `Radio` (ou `RadioListTile`), habillés par le `ThemeData` |
| PHP | `.ws-radio-group` | le plugin : le rendu dans `include/dashboard/components/`, la feuille du tableau de bord pour les styles | `<fieldset>`, `<legend>` et `<input type="radio">` natifs |
| React | `<RadioGroup>` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | `<fieldset>` et `<input type="radio">` natifs (ADR 0013) ; aucune primitive de Base UI |

## Migration

Le Choix unique remplace `CustomRadio`, `LicenceYesNoChoice`, les `RadioListTile` bruts de l'app et les `.webisport-radio-item` du tableau de bord.

`CustomRadio`, qui recevait une couleur en paramètre, disparaît : le rond choisi prend toujours `colored-text`.
