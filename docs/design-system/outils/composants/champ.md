---
nom: Champ
statut: Spécifiée
identifiant: [TextField]
plateformes: [flutter, php, react]
theme: []
resume: Une saisie (texte court ou long, date, mois, couleur, recherche), avec son libellé, son aide et son erreur reliés.
---

# Champ

## Usage

Le Champ recueille une saisie : un nom, un numéro, une adresse e-mail, un message, une date, un mois, une couleur, une recherche.

- **Un choix dans une liste fermée** prend la [Liste de choix](liste-de-choix.md) ; un oui ou non, la [Case à cocher](case-a-cocher.md) ; un choix exclusif parmi quelques options visibles, le [Choix unique](choix-unique.md).
- **Une recherche** prend toujours le type recherche, seul au-dessus d'une liste courte, ou en tête d'une [Barre de filtres](barre-de-filtres.md).
- **Une valeur qu'on ne peut pas modifier** ne s'affiche pas dans un Champ désactivé : elle s'écrit en texte, dans une [Liste de définitions](liste-de-definitions.md) ; un texte à coller ailleurs prend le [Texte à copier](texte-a-copier.md).
- **Une image ou un document** prend l'[Envoi de fichier](envoi-de-fichier.md).

## Anatomie

1. **Libellé** : un `<label>` relié au champ, au-dessus, en DM Sans `font-weight-semibold`, `font-size-body-dense` et `line-height-body-dense`, en casse normale (le libellé d'un contrôle, arbitrage de Victor, #24 ; voir les conventions du [Bouton](bouton.md)), `text`. Toujours visible, sauf dans une [Grille de saisie](grille-de-saisie.md) large, où la colonne le nomme, et pour la recherche dans le panneau d'un [Choix multiple](choix-multiple.md).
2. **Champ** : un `<input>` natif de son type (ou un `<textarea>` pour le texte long), sur `surface`, au filet de 1 px `field-border`, au rayon `radius-control`, de la même hauteur que le Bouton (`control-height`, 40 px, sur le web ; `control-height-compact`, 32 px, en compact ; `target-touch`, 48 px, dans l'app), avec une marge intérieure horizontale de `space-12`. La saisie est en `text`, à `font-size-body-dense` sur le web, `font-size-body` dans l'app et sur téléphone (Safari sur iOS agrandit la page au focus de tout champ de moins de 16 px).
3. **Icône de tête** (recherche, date) : une icône Material Symbols Rounded de 20 px, `text-muted`, décorative.
4. **Bouton d'icône de queue** (facultatif) : « Effacer la recherche », « Afficher le mot de passe », « Choisir la date au calendrier » (app), un Bouton d'icône compact, nommé, en `text-muted` comme l'icône de tête : le Champ ne porte aucun rôle du Thème.
5. **Aide** (facultative) : une phrase sous le champ, `font-size-caption`, `text-muted`, à `space-4` du champ.
6. **Erreur** (facultative) : l'icône `error` de 16 px et une phrase en `error`, `font-size-table`, à la place de l'aide tant qu'elle dure (arbitrage de Victor, #24 ; remplacer l'aide évite deux lignes sous un champ étroit).

## Variantes

### Texte court (défaut)

Le type natif dit le clavier et l'aide à la saisie : `text`, `email`, `tel`, `url`, `password`. Un numéro qui n'est pas une quantité (téléphone, numéro d'affiliation, code postal) n'est jamais `type="number"` : il prend `type="text"` ou `tel` et `inputmode="numeric"`. Le mot de passe a un Bouton d'icône de queue « Afficher le mot de passe », bouton bascule (`aria-pressed`). La largeur du champ dit la longueur attendue : un code postal n'occupe pas la ligne.

<!-- exemple champ:texte-court -->

### Recherche

`type="search"`, l'icône `search` en tête, et le Bouton d'icône « Effacer la recherche » (`close`) en queue dès que le champ n'est pas vide. Le libellé reste visible (« Rechercher un Club ») ; l'invite peut donner un exemple de ce qu'on peut chercher (« Nom, ville ou Dirigeant »). Le Champ ne filtre rien lui-même : il rend la saisie, et l'appelant filtre à la frappe (liste chargée) ou à Entrée (recherche sur le serveur). Le nombre de résultats se dit par la liste ou la Barre de filtres, pas par le Champ.

<!-- exemple champ:recherche -->

### Texte long

Un `<textarea>` qui grandit avec son contenu, de trois lignes au départ jusqu'à dix, puis défile (arbitrage de Victor, #24 ; trois lignes montrent qu'on peut écrire long sans prendre la place d'une Fenêtre ; dix tiennent un message à un Dirigeant dans un écran de portable). Il n'a pas de poignée de redimensionnement. Sur le web, il prend `field-sizing: content` là où le navigateur le connaît, avec une hauteur minimale et maximale ; sinon un script recalcule sa hauteur à la saisie. Entrée y passe à la ligne : il n'envoie jamais le formulaire, sauf dans la conversation avec l'[Assistant](assistant.md), où l'aide le dit.

<!-- exemple champ:texte-long -->

### Date

Le sélecteur natif : `<input type="date">` sur le web, qui affiche la date au format du navigateur et rend `AAAA-MM-JJ` ; dans l'app, un champ qui accepte la saisie `JJ/MM/AAAA` et ouvre `showDatePicker`, en français, par son Bouton d'icône « Choisir la date au calendrier ». Des raccourcis (« Demain », « Dans une semaine ») ne font pas partie du Champ : ce sont des Boutons secondaires compacts posés dessous, qui le remplissent. Une plage de dates prend deux Champs date (« Du », « Au »).

<!-- exemple champ:date -->

### Mois

Une date connue au mois seulement (« AG en juin ») : deux [Listes de choix](liste-de-choix.md) côte à côte, le mois puis l'année, dans un `<fieldset>` dont la `<legend>` est le libellé du Champ (« Date de l'AG »). Chaque liste a son libellé, « Mois » et « Année », et une invite (« Choisir un mois ») ; les mois s'écrivent en toutes lettres et en minuscules (« juin »). Les années vont de l'année précédente à deux ans après l'année en cours, plus l'année déjà enregistrée si elle sort de cette plage (arbitrage de Victor, #24 ; la plage couvre une AG passée à rattraper et une échéance de saison). La valeur stockée est `AAAA-MM`. Les deux listes se remplissent ensemble ou restent vides ensemble. `<input type="month">` n'est pas employé : Firefox et Safari pour ordinateur ne le connaissent pas, et l'affichent en texte libre.

<!-- exemple champ:mois -->

### Couleur

Pour les deux couleurs d'un Club, et toute couleur que l'on saisit (la couleur d'un secteur de partenaire dans le tableau de bord). Une **pastille**, un `<input type="color">` natif de la hauteur du champ, carré, au rayon `radius-control` et au filet `field-border` (pour qu'un blanc se voie), qui ouvre le nuancier du système ; et à côté, un Champ texte qui porte la valeur hexadécimale, saisissable (`#1a2b3c`). Les deux se suivent : un choix au nuancier écrit la valeur, une valeur valide recolore la pastille. La valeur s'enregistre en minuscules, avec son `#` ; une saisie sans `#` le reçoit. Il n'y a pas d'aperçu du Thème dérivé : la règle de dérivation s'applique à l'enregistrement (ADR 0006).

<!-- exemple champ:couleur -->

La couleur de la pastille est une donnée, jamais un rôle : elle ne colore rien d'autre de l'écran. Sur un écran à l'identité Webisport (la fiche d'un Club dans Webigestion), elle montre la couleur saisie par le Club : la Fondation [Écusson](../../socle/fondations/ecusson.md) permet cet aperçu, à côté des initiales qui remplacent un Écusson, et rien d'autre. Le tableau de bord garde son sélecteur des couleurs du Thème, hors inventaire.

## États

| État | Rendu |
|---|---|
| Repos | fond `surface`, filet `field-border`, invite en `text-muted` |
| Survol | le filet passe à `text` |
| Focus | anneau `focus` et contre-anneau `focus-backing` autour du champ, instantané ; le filet ne change pas |
| Rempli | saisie en `text` |
| Erreur | filet `error`, message d'erreur dessous avec son icône, `aria-invalid="true"` |
| Désactivé | fond `background`, bordure tiretée de 1 px `field-border`, saisie et libellé en `text-muted` ; `disabled` natif |

<!-- exemple champ:etats -->

L'erreur n'est jamais dite par le seul filet : l'icône et la phrase l'accompagnent toujours (`meaning-by-color-alone`). Le désactivé est exempt de contraste (WCAG 1.4.3) ; il tient quand même 4,5:1, et la bordure tiretée le distingue sans la couleur.

## Comportement

- **Focus** : par Tab, ou par un clic sur le libellé. Le premier Champ d'une Fenêtre ou d'un formulaire de création reçoit le focus à l'ouverture.
- **Validation** : l'erreur vient de l'appelant, à l'envoi, ou à la sortie d'un champ déjà rempli ; jamais pendant la première frappe. Elle disparaît dès que la saisie est corrigée. Le Champ ne valide rien lui-même, sauf la forme d'une couleur.
- **Contrôlé ou non** : comme l'élément natif (`value` et `onChange`, ou `defaultValue`) ; dans l'app, un `TextEditingController`.
- **Recherche** : Échap vide le champ, et le Bouton « Effacer la recherche » aussi, puis rend le focus au champ ; le Support le garantit sur tous les navigateurs.
- **Texte long** : la hauteur suit le contenu sans transition ; au-delà de dix lignes, le champ défile.
- **Mois** : choisir un mois sans année (ou l'inverse) laisse le Champ incomplet ; l'erreur le dit à l'envoi.
- **Couleur** : une valeur hexadécimale invalide laisse la pastille à la dernière valeur valide, et l'erreur apparaît à la sortie du champ.
- **Toucher** : dans l'app, le champ et ses Boutons d'icône font au moins `target-touch` ; le clavier qui s'ouvre suit le type (`TextInputType.emailAddress`, `phone`, `number`).

<!-- exemple champ:app -->

## Rédaction

- **Règle** · Reflex · relecture : le libellé nomme la donnée (« Nom officiel », « Adresse e-mail »), sans deux-points ni astérisque.
- **Règle** · Reflex · relecture : un champ facultatif le dit à la fin de son libellé, « (facultatif) » ; un champ obligatoire ne porte aucune marque (arbitrage de Victor, #24 ; la plupart des champs des Outils sont obligatoires, et marquer l'exception allège l'écran).
- **Règle** · Reflex · relecture : l'invite (`placeholder`) donne un exemple (« U.S. de Valbourg »), jamais la consigne, qui va dans l'aide (« Comme l'écrit la fédération »).
- **Règle** · Reflex · relecture `error-message` : l'erreur dit ce qui s'est passé, puis quoi faire (« Cette adresse n'a pas de @ : ajoutez-le. »), sans « Veuillez » ni « Champ invalide ».
- **Règle** · Reflex · relecture : l'erreur d'une couleur montre la forme attendue (« Cette couleur n'est pas un code hexadécimal : écrivez-la sous la forme #1a2b3c. »).
- **Règle** · Floor · lint `french-typography` : espace insécable avant les deux-points d'une aide ou d'une erreur, et dans les guillemets.
- **Règle** · Reflex · lint `email-spelling` : « Adresse e-mail », jamais « Email » ni « Mail ».

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 3.3, 7.1, 10.7, 11.1, 11.2, 11.5, 11.6, 11.10, 11.11, 11.13.

- **Nom** : le `<label for>` (web), `labelText` relié par `InputDecoration` ou `Semantics(label:)` (Flutter). Un Champ n'est jamais nommé par sa seule invite, qui disparaît à la saisie.
- **Description** : l'aide, ou l'erreur qui prend sa place, est reliée par `aria-describedby` ; l'erreur pose `aria-invalid="true"` (WCAG 1.3.1, 3.3.1). Un champ obligatoire porte `required` (`aria-required`).
- **Identifiant** : l'`id` vient de `useId` (React) ou d'un compteur du rendu (PHP), jamais du libellé : deux Champs « Nom » d'un même écran restent distincts.
- **Finalité** : un champ qui demande une donnée de la personne porte son `autocomplete` (`name`, `email`, `tel`, `organization`, `postal-code`), WCAG 1.3.5.
- **Mois** : le `<fieldset>` et sa `<legend>` donnent le contexte, chaque liste garde son libellé ; le lecteur d'écran lit « Date de l'AG, Mois ».
- **Couleur** : la pastille est nommée « Nuancier de <libellé> », le champ hexadécimal par le libellé ; la valeur est toujours écrite, jamais portée par la seule pastille.
- **Recherche** : rôle `searchbox` natif ; le Bouton « Effacer la recherche » est un Bouton d'icône nommé.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | entre dans le champ, ou en sort |
| Échap | vide une recherche |
| Entrée | envoie le formulaire d'un texte court ; passe à la ligne dans un texte long |
| Flèches, chiffres | règlent la date dans le sélecteur natif |

<!-- jetons:debut champ-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | repos, saisie | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | libellé, sur le fond | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | invite, aide, icône | `surface` | 4,5:1 | 6,19:1 | oui |
| `text-muted` | aide, sur le fond | `background` | 4,5:1 | 5,56:1 | oui |
| `field-border` | repos, filet | `surface` | 3:1 | 3,59:1 | oui |
| `field-border` | repos, filet sur le fond | `background` | 3:1 | 3,23:1 | oui |
| `text` | survol, filet | `surface` | 3:1 | 17,33:1 | oui |
| `error` | erreur, filet et message | `surface` | 4,5:1 | 8,11:1 | oui |
| `error` | erreur, message sur le fond | `background` | 4,5:1 | 7,29:1 | oui |
| `text-muted` | désactivé | `background` | 4,5:1 | 5,56:1 | oui |
| `field-border` | désactivé, bordure tiretée | `background` | 3:1 | 3,23:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
| `focus` | focus, sur le fond | `background` | 3:1 | 15,57:1 | oui |
<!-- jetons:fin -->

Le Champ ne porte aucun rôle du Thème : ses paires sont les mêmes sous tout Club. Le contraste de la pastille de couleur avec son fond n'est pas exigé (une donnée, pas un composant), d'où son filet `field-border`. Le passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : relier chaque message au Champ par son aide ou son erreur, jamais par un paragraphe posé à côté.
- **À éviter** · Reflex · relecture : un Champ nommé par sa seule invite, sans libellé.
- **À faire** · Floor · relecture `meaning-by-color-alone` : l'erreur avec son icône et sa phrase, en plus du filet `error`.
- **À éviter** · Floor · lint `outline-none` : retirer l'anneau de focus d'un champ pour garder un filet coloré à sa place.
- **À faire** · Reflex · relecture : deux Listes de choix, mois et année, pour une date connue au mois ; jamais `<input type="month">`.
- **À éviter** · Reflex · relecture : `type="number"` pour un numéro de téléphone ou d'affiliation.
- **À éviter** · Floor · relecture `text-scaling-blocked` : une hauteur de champ fixée en pixels qui coupe la saisie agrandie à 200 %.

## Jetons consommés

<!-- jetons:debut champ-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond du champ |
| `background` | `#eef1f4` | le fond du désactivé |
| `text` | `#15191e` | la saisie, le libellé ; le filet au survol |
| `text-muted` | `#56616e` | l'invite, l'aide, les icônes ; le désactivé |
| `field-border` | `#7a8796` | le filet ; la bordure tiretée du désactivé ; le filet de la pastille |
| `error` | `#96184f` | le filet et le message d'erreur |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
| `font-text` | `"DM Sans", sans-serif` | le libellé, la saisie, l'aide, l'erreur |
| `font-weight-semibold` | 600 | le libellé |
| `font-size-body-dense` | 14 px | le libellé ; la saisie sur le web |
| `line-height-body-dense` | 20 px | le libellé ; la saisie sur le web, une ligne du texte long |
| `font-size-body` | 16 px | la saisie dans l'app et sur téléphone |
| `line-height-body` | 24 px | la saisie dans l'app et sur téléphone |
| `font-size-table` | 14 px | l'erreur |
| `line-height-table` | 20 px | l'erreur |
| `font-size-caption` | 12 px | l'aide |
| `line-height-caption` | 16 px | l'aide |
| `radius-control` | 4 px | l'arrondi du champ et de la pastille |
| `space-4` | 4 px | l'écart du libellé, de l'aide et de l'erreur au champ |
| `space-8` | 8 px | l'écart entre le champ et ses icônes, entre la pastille et la valeur, entre le mois et l'année |
| `space-12` | 12 px | la marge intérieure horizontale |
| `control-height` | 40 px | la hauteur sur le web |
| `control-height-compact` | 32 px | la hauteur en compact |
| `target-pointer` | 24 px | la cible minimale des Boutons d'icône sur le web |
| `target-touch` | 48 px | la hauteur et la cible dans l'app |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| Flutter | `WSTextField`, avec `WSTextField.search`, `.multiline`, `.date`, `.month` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre que l'`InputDecorationTheme` (ADR 0011) | `TextFormField` habillé par le `ThemeData` ; `minLines` et `maxLines` pour le texte long ; `showDatePicker` pour la date ; deux `WSSelect` pour le mois. Pas de variante couleur tant qu'aucun écran de l'app ne saisit de couleur |
| PHP | `.ws-text-field`, avec `--search`, `--multiline`, `--date`, `--month`, `--color`, `--compact` | le plugin : le rendu dans `include/dashboard/components/`, la feuille du tableau de bord pour les styles | `<input>` natif de son type, `<textarea>`, `<input type="date">`, deux `<select>` dans un `<fieldset>`, `<input type="color">` et `<input type="text">` |
| React | `<TextField>`, ses variantes par la prop `variant` (`search`, `multiline`, `date`, `month`, `color`) | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | les mêmes éléments natifs (ADR 0013) ; aucune primitive de Base UI |

L'`InputDecorationTheme` du paquet borde aujourd'hui le champ de `line-strong`, qui ne tient pas 3:1 (1,76:1) : il doit passer à `field-border`.

## Migration

Le Champ remplace les `TextFormField` bruts de l'app, les « Form Elements » et les `.pr-*`, `.wsa-input`, `.footclub-form-*`, `.webisport-input`, `.webisport-textarea` et `.webisport-color-input` du tableau de bord, les `type="date"` et les `showDatePicker` bruts. Son type recherche remplace `ClubSearchField`, `WikiSearchBar`, `PartnerSearchBar`, `InscriptionsSearchField` et `VendorProductSearch`.
