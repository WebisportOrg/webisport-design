# Règles de la Gamme Outils

Les règles propres aux Outils, dont la direction est « Club-house » (ADR 0016) : apps Flutter des Clubs et apps sportives, tableau de bord, Webigestion. Elles s'ajoutent à celles du [Socle](../socle/regles.md), qu'une Gamme ne redéfinit jamais. Chaque règle a un identifiant en anglais, unique dans tout le design system, un niveau (Floor, Reflex ou Finish) et un ou plusieurs vérificateurs (`lint`, `test`, `capture`, `relecture`) ; la [Fiche Règles](../socle/fondations/regles.md) du Socle les explique. Le Floor est regroupé en tête, pour être recopié tel quel dans le skill `design-system`.

## Floor

Ces règles bloquent, et aucune Levée ne les autorise.

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `meets-guideline` | Floor | test | Les tests de widgets d'une app passent `meetsGuideline` : taille des cibles (`androidTapTargetGuideline`, `iOSTapTargetGuideline`), cibles nommées (`labeledTapTargetGuideline`) et contraste du texte (`textContrastGuideline`). | ADR 0009 ; récit 84 |
| `axe-core` | Floor | test | Une page web des Outils (tableau de bord, Webigestion) passe axe-core sans violation. | ADR 0009 ; récit 97 |
| `colored-text-role` | Floor | relecture | Sur fond clair, ce qui porte la couleur du Club (un lien, un onglet actif, un texte coloré ou son filet) prend `colored-text`, dérivé du chrome, jamais l'accent ni une teinte de l'accent. Un filet à la couleur d'un sujet relève de `one-color-one-subject` : celui d'une Carte de chiffres (l'aplat du sujet, ou `chrome` pour le sujet Club), d'un Avis ou d'un élément du Calendrier (l'encre de son état). Le filet d'une entrée du Menu de l'app et le bord vif d'une Carte, décoratifs, relèvent d'`accent-is-rare` : ils prennent `theme-mark`. Les liens d'un partenaire, dans l'app, prennent leurs `partner-link-*`. | ADR 0005, 0015 ; #55, #65 |
| `one-color-one-subject` | Floor | relecture | Une Couleur de sujet ne désigne que son sujet ; sans sujet, on prend le neutre ou la couleur du Club. Un Bouton n'en prend une que pour répondre « Présent » ou « Absent » dans l'app. La couleur qu'un Club donne à une Étiquette, et le fond que l'auteur donne à sa publication, ne sont ni une Couleur de sujet ni un état : ce sont des choix, qui ne disent rien et ne servent nulle part ailleurs. Les liens d'un partenaire, dans l'app, ont leurs couleurs fixes (`partner-link-*`), qui ne disent rien non plus et ne servent qu'à eux. | ADR 0015, 0016 |
| `status-with-icon` | Floor | relecture | Un Statut porte toujours une icône et un mot. | ADR 0015, 0016 |

## Reflex

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `button-label` | Reflex | relecture | Un bouton dit un verbe et son objet (« Envoyer la convocation »), jamais « OK », « Valider », « Oui » ni « Confirmer » seuls. Dans l'app, la réponse « Présent » ou « Absent » et « Voir plus » font exception : leur groupe ou leur nom accessible dit le reste. | ADR 0009 ; #99 |
| `confirmation-question` | Reflex | relecture | Une confirmation a pour titre une question avec un verbe et un objet (« Supprimer ce match ? »), et son bouton reprend le verbe. | ADR 0009 |
| `error-message` | Reflex | relecture | Une erreur dit ce qui s'est passé, puis quoi faire, sans erreur brute, sans « Veuillez » ni « Une erreur est survenue » seul. | ADR 0009 |
| `empty-state-message` | Reflex | relecture | Un état vide dit ce qui manque, puis l'action qui le remplit. | ADR 0009 |
| `exclamation-mark` | Reflex | relecture | Pas de point d'exclamation dans un texte d'interface (« Inscription enregistrée », pas « Inscription validée ! »). | ADR 0009 |
| `dashboard-body-size` | Reflex | relecture | Dans le tableau de bord, le corps de texte fait au moins 13 px ; le 12 px est réservé aux légendes. | ADR 0005 |
| `key-figures-band` | Reflex | relecture | Une seule rangée de Cartes de chiffres par écran ; une Carte sans information ne s'affiche pas. | ADR 0005, 0016 |
| `click-cue` | Reflex | relecture | Ce qui se clique se voit sans le deviner (les Repères de clic) : un Lien du contenu est souligné au repos, une Carte de chiffres pressable porte son indication (« Filtrer », « Filtre actif », « Voir »), le Menu d'une ligne de Table s'ouvre par un Bouton « Actions ». Les entrées de la Barre latérale, les Onglets et les Boutons gardent leur forme. | #45 ; ADR 0016 |
| `button-or-link` | Reflex | relecture | Un Bouton agit, un Lien mène ailleurs. Un Bouton peut ouvrir la page où l'action commence (« Ajouter un licencié »). Dans l'app, « Voir plus », sur la ligne d'un titre de section, est un Bouton secondaire, et les liens d'un partenaire sont des Boutons. | ADR 0015, 0016 ; #99 |
| `grey-button` | Reflex | relecture | Aucun Bouton gris : le secondaire prend la Teinte du Thème, le gris reste au désactivé. | ADR 0016 |
| `tag-neutral-or-reserved` | Reflex | relecture | Une Étiquette est neutre ou prend une teinte de classement ; ni icône, ni Teinte du Thème, ni Couleur de sujet. Dans l'app, une valeur dont le Club choisit la couleur (secteur d'un partenaire, catégorie du wiki) garde cette couleur en fond, sous l'encre que rend `inkOn`. | ADR 0015, 0016 ; #99 |
| `chart-series-limit` | Reflex | relecture | Trois séries du Club au plus dans un graphique, puis « Autres » en gris. | ADR 0015, 0016 |
| `long-form-on-page` | Reflex | relecture | Un formulaire de plusieurs sections prend une page, avec des sections numérotées et l'en-tête au chrome. Une seule section reste en Fenêtre ou en Panneau modal. Une fiche qui existe déjà et qu'on modifie sur place n'est pas un formulaire : elle peut rester en Panneau non modal, même à plusieurs Cartes. | ADR 0016 |

## Finish

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `active-icon-filled` | Finish | relecture | Une icône ne passe au plein que pour l'état actif (onglet, élément de menu sélectionné). | ADR 0005 |
