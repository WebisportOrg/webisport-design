# Règles de la Gamme Outils

Les règles propres aux Outils : apps Flutter des Clubs et apps sportives, tableau de bord, Webigestion. Elles s'ajoutent à celles du [Socle](../socle/regles.md), qu'une Gamme ne redéfinit jamais. Chaque règle a un identifiant en anglais, unique dans tout le design system, un niveau (Floor, Reflex ou Finish) et un ou plusieurs vérificateurs (`lint`, `test`, `capture`, `relecture`) ; la [Fiche Règles](../socle/fondations/regles.md) du Socle les explique. Le Floor est regroupé en tête, pour être recopié tel quel dans le skill `design-system`.

## Floor

Ces règles bloquent, et aucune Levée ne les autorise.

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `meets-guideline` | Floor | test | Les tests de widgets d'une app passent `meetsGuideline` : taille des cibles (`androidTapTargetGuideline`, `iOSTapTargetGuideline`), cibles nommées (`labeledTapTargetGuideline`) et contraste du texte (`textContrastGuideline`). | ADR 0009 ; récit 84 |
| `axe-core` | Floor | test | Une page web des Outils (tableau de bord, Webigestion) passe axe-core sans violation. | ADR 0009 ; récit 97 |
| `colored-text-role` | Floor | relecture | Un lien, un onglet actif, un filet ou un texte coloré sur fond clair, lavis d'un Avis compris, prend `colored-text`, dérivé du chrome, jamais l'accent ni une teinte de l'accent. | ADR 0005 ; #55 |

## Reflex

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `button-label` | Reflex | relecture | Un bouton dit un verbe et son objet (« Envoyer la convocation »), jamais « OK », « Valider », « Oui » ni « Confirmer » seuls. | ADR 0009 |
| `confirmation-question` | Reflex | relecture | Une confirmation a pour titre une question avec un verbe et un objet (« Supprimer ce match ? »), et son bouton reprend le verbe. | ADR 0009 |
| `error-message` | Reflex | relecture | Une erreur dit ce qui s'est passé, puis quoi faire, sans erreur brute, sans « Veuillez » ni « Une erreur est survenue » seul. | ADR 0009 |
| `empty-state-message` | Reflex | relecture | Un état vide dit ce qui manque, puis l'action qui le remplit. | ADR 0009 |
| `exclamation-mark` | Reflex | relecture | Pas de point d'exclamation dans un texte d'interface (« Inscription enregistrée », pas « Inscription validée ! »). | ADR 0009 |
| `dashboard-body-size` | Reflex | relecture | Dans le tableau de bord, le corps de texte fait au moins 13 px ; le 12 px est réservé aux légendes. | ADR 0005 |
| `key-figures-band` | Reflex | relecture | Les chiffres clés d'un écran tiennent dans une seule bande de Boîtes de chiffres. | ADR 0005 |
| `click-cue` | Reflex | relecture | Ce qui se clique se voit sans le deviner (les Repères de clic) : un Lien du contenu est souligné au repos, une Boîte de chiffres pressable porte son indication (« Filtrer », « Filtre actif », « Voir »), le Menu d'une ligne de Table s'ouvre par un Bouton « Actions ». Les entrées de la Barre latérale, les Onglets et les Boutons gardent leur forme. | #45 |

## Finish

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `active-icon-filled` | Finish | relecture | Une icône ne passe au plein que pour l'état actif (onglet, élément de menu sélectionné). | ADR 0005 |
