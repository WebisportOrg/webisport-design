---
nom: Assistant en étapes
statut: Spécifiée
theme: []
resume: Une création longue dont chaque étape dépend des précédentes, menée en page, à sa propre adresse, ses étapes listées à gauche, son brouillon enregistré au fil de la saisie, vérifiée étape par étape puis à la Confirmation.
---

# Assistant en étapes

## Problème et usage

Le tableau de bord crée un événement en huit étapes (Type, Informations, Date et heure, Visibilité, Tarification, Galerie, Contact, Confirmation). Lui et ses assistants de licence passent par une Fenêtre multi-étapes (`event-wizard.js`, `form-wizard.js`). Dans une Fenêtre, on ne voit ni où l'on en est ni ce qui reste. Recharger la page perd tout, et la Tarification n'a pas la place d'une [Grille de saisie](../composants/grille-de-saisie.md). Le prototype de la coquille du tableau de bord (plugin-webisport#142) a comparé trois formes : la Fenêtre en étapes, l'Assistant en page et le Formulaire en sections. L'Assistant en page a été retenu (arbitrage de Victor, [#47](https://github.com/WebisportOrg/webisport-design/issues/47)) : il a sa propre adresse et enregistre son brouillon. Ses étapes sont listées à gauche (faites, courante, à venir), et l'on peut revenir sur une étape faite.

Il s'applique à une **création** de trois à huit étapes, quand une étape dépend des précédentes : le Type d'un événement décide des Champs qui suivent, et l'âge d'un licencié décide des pièces à fournir. On la mène une fois, souvent sans connaître la suite.

Il ne s'applique pas :

- à la **modification après coup** de ce qu'il a créé, qui prend le [Formulaire en sections](formulaire-en-sections.md), avec les mêmes Champs (voir « Le lien avec le Formulaire en sections ») ;
- à une tâche courte, de deux à six Champs, qui tient dans une [Fenêtre](../composants/fenetre.md). Une Fenêtre ne porte jamais d'étapes ;
- à un formulaire dont les parties ne dépendent pas les unes des autres : c'est un Formulaire en sections, même s'il est long.

Le tableau de bord est le premier Support à l'employer. Les assistants de licence de l'app gardent pour l'instant leur forme Flutter, hors de cette Fiche, et Webigestion l'emploiera quand une de ses créations aura des étapes. Un Modèle n'a jamais de code dans un paquet (ADR 0012) : l'assistant, ses données et son enregistrement restent dans chaque Support.

## Composition

- Dans l'[Enveloppe](enveloppe.md).
- **L'[En-tête de page](../composants/en-tete-de-page.md)** : le Lien de retour (« Revenir aux événements »), le nom de la tâche (`h1`, « Créer un loto ») et, dessous, le [Statut](../composants/statut.md) neutre « Brouillon » et « Étape 3 sur 8 » en `text-muted`. À droite, un Bouton discret danger « Supprimer le brouillon », qui ouvre une [Confirmation](../composants/confirmation.md) (« Supprimer ce brouillon ? »). Il n'existe qu'une fois le brouillon enregistré.
- **La liste des étapes** : une liste ordonnée, dans un `<nav>` nommé « Étapes ». Chaque étape a un repère, son numéro ou son icône, devant son nom. Le repère est un disque de 24 px : numéro en Fjalla One (`font-display`, `tnum`) ou icône Material Symbols Rounded de 18 px. Le nom est en DM Sans `font-size-body-dense` et `line-height-body-dense`. Ses états sont décrits plus bas.
- **L'étape courante** : une [Carte](../composants/carte.md) ouverte par un [Titre de section](../composants/titre-de-section.md) (`h2`), le nom de l'étape (« Date et heure »). Elle porte ses [Champs](../composants/champ.md), [Listes de choix](../composants/liste-de-choix.md), [Choix uniques](../composants/choix-unique.md), [Cases à cocher](../composants/case-a-cocher.md), [Grilles de saisie](../composants/grille-de-saisie.md) (la Tarification) et [Envois de fichier](../composants/envoi-de-fichier.md). Une étape est une seule Carte, jamais une Carte dans une Carte (`card-kit`).
- **Le résumé des erreurs de l'étape** : un [Avis](../composants/avis.md) d'erreur en tête de la Carte de l'étape. Il paraît quand « Suivant » trouve une erreur, et liste chaque erreur en [Lien](../composants/lien.md) vers son Champ.
- **Le pied de l'étape**, sous la Carte : à gauche, le [Bouton](../composants/bouton.md) secondaire « Précédent » (icône `chevron_left`), absent à la première étape ; à droite, l'état du brouillon, puis le Bouton principal « Suivant : Date et heure » (icône `chevron_right` après le libellé). À la dernière étape, le Bouton principal dit le verbe de la tâche et son objet (« Créer le loto », `button-label`).
- **L'état du brouillon** : une ligne courte en `text-muted`, à gauche du Bouton principal (« Brouillon enregistré à 14 h 32 »). Ses états sont ceux du Formulaire en sections.
- **La Confirmation**, dernière étape : un récapitulatif, une [Liste de définitions](../composants/liste-de-definitions.md) par étape, chacune sous un Titre de section (`h3`) suivi d'un Lien « Modifier : Date et heure » qui ramène à l'étape. En tête de la Confirmation, au besoin, le résumé des erreurs qui restent (voir Comportement).

### Les états d'une étape dans la liste

| État | Repère | Nom | Élément |
|---|---|---|---|
| Faite | `check`, en `colored-text`, dans un disque au filet `line-strong` | en [Lien](../composants/lien.md) isolé, `colored-text`, demi-gras, souligné (Repères de clic, `click-cue`) | un lien vers l'étape |
| Courante | son numéro, en `on-chrome`, sur un disque en aplat de `chrome` | en `text`, `font-weight-semibold` | un texte, `aria-current="step"` |
| À venir | son numéro, en `text-muted`, dans un disque au filet `line-strong` | en `text-muted` | un texte, sans lien |
| À corriger | `error`, en `error`, dans un disque au filet `error` | en Lien isolé, suivi de « à corriger » en `error` | un lien vers l'étape |

Une étape est **faite** dès que « Suivant » l'a passée sans erreur. Elle passe **à corriger** quand une donnée qu'elle porte n'est plus valable : on a changé une étape précédente (le Type), ou une vérification du serveur l'a refusée. L'état ne repose jamais sur la seule couleur : le repère change de forme (coche, numéro, disque plein, icône d'erreur), et le texte dit « à corriger ». Le disque plein de l'étape courante porte un numéro, jamais une icône : ce n'est pas une icône sur pastille (`icon-on-tinted-disc`).

## Disposition

- **Grand écran** (au-dessus du point de rupture large de l'[Enveloppe](enveloppe.md), 1024 px) : deux colonnes. À gauche, la liste des étapes, sur 240 px, de quoi tenir « Date et heure » et « à corriger » sur une ligne. À droite, à `space-24`, l'étape courante, sur une colonne de lecture de 720 px au plus, comme le Formulaire en sections. Les étapes s'empilent avec un écart de `space-4`, chaque ligne d'au moins `target-pointer` (24 px) de haut. La liste ne colle pas au haut de l'écran et défile avec la page, comme le pied du Formulaire en sections : un élément collé prend une part de l'écran que l'agrandissement du texte rend trop grande.
- **Le pied** suit la Carte de l'étape, dans le flux de la page : « Précédent » à gauche, l'état du brouillon et le Bouton principal à droite. Au-dessous de 640 px de colonne, l'état du brouillon passe sous les Boutons.
- **Téléphone** (sous le point de rupture large) : une seule colonne. Les étapes passent au-dessus de l'étape courante, repliées dans une [Section repliable](../composants/section-repliable.md) fermée, dont le résumé dit l'étape courante (« Étape 3 sur 8 : Date et heure »). Dépliée, elle montre la même liste. Les Boutons du pied passent en largeur pleine, empilés dans l'ordre du code, « Précédent » puis le Bouton principal, et l'état du brouillon passe dessous. L'ordre du code ne change pas d'une largeur à l'autre.

## Comportement

### L'adresse

- L'assistant a sa propre adresse, et chaque étape la sienne : le brouillon a un identifiant dès son premier enregistrement (`?brouillon=42&etape=date`). Recharger la page reprend le brouillon à la même étape. Un lien vers une étape à venir ramène à la dernière étape atteinte.
- Passer d'une étape à l'autre ajoute une entrée à l'historique du navigateur : le retour du navigateur ramène à l'étape précédente, sans rien perdre.

### Suivant et Précédent

- **Suivant** vérifie les Champs de l'étape, selon les règles du [Champ](../composants/champ.md), et au besoin auprès du serveur. **Il n'est jamais désactivé** (Fiche [Bouton](../composants/bouton.md)).
  - **Avec des erreurs** : l'étape reste affichée. Le résumé des erreurs paraît en tête de la Carte : il en dit le nombre, puis liste chacune (« Il manque 1 tarif : Seniors. »). Il prend le focus, et chaque Champ en erreur est marqué. Chaque erreur du résumé est un Lien qui met le focus dans son Champ.
  - **Sans erreur** : l'étape est enregistrée et passe à « faite ». L'étape suivante s'affiche, et le focus va à son titre (`h2`). Le haut de l'étape revient dans l'écran.
- **Précédent** revient à l'étape d'avant sans la vérifier ; ce qui a été saisi reste, enregistré dans le brouillon.
- **Dans la liste**, une étape faite ou à corriger se rejoint d'un clic, sans vérifier l'étape qu'on quitte, dont la saisie reste enregistrée. Une étape à venir ne se rejoint que par « Suivant ».
- Changer une étape faite peut en invalider une suivante : changer le Type change les Champs de la Tarification. L'étape suivante passe alors à « à corriger », et ses Champs devenus sans objet sont retirés du brouillon, jamais gardés en silence.

### Le brouillon

- Il s'enregistre **au fil de la saisie**, avec les mêmes règles que le Formulaire en sections : à la sortie d'un Champ qui a changé, à la sortie d'une cellule de la Grille de saisie, dès qu'un fichier est envoyé, et à chaque changement d'étape. Jamais à chaque frappe, et sans bouton « Enregistrer le brouillon ».
- Il naît au premier enregistrement ; l'adresse prend alors son identifiant, sans recharger la page.
- **Ce qu'on voit** : « Enregistrement… », puis « Brouillon enregistré à 14 h 32 » après la réponse du serveur (`fake-success`). Aucune [Annonce](../composants/annonce.md) à chaque enregistrement.
- **Échec** : « Non enregistré : la connexion a échoué. », suivi d'un Bouton discret « Réessayer », en `error` avec son icône. La saisie reste, et un nouvel essai part au prochain enregistrement. « Suivant » attend que l'étape soit enregistrée avant de passer. Quitter la page tant qu'un changement n'est pas enregistré le fait confirmer par le navigateur.
- **Quitter** : quand tout est enregistré, le Lien de retour ou la Barre latérale quittent l'assistant sans confirmation. Tant qu'un enregistrement est en cours ou a échoué, quitter par un lien de l'Outil ouvre une [Confirmation](../composants/confirmation.md) (« Quitter sans enregistrer ? »), comme la fermeture de l'onglet ouvre celle du navigateur ; rien ne part en silence. Le brouillon reste dans la liste d'où l'on vient, avec son Statut « Brouillon » ; le rouvrir reprend à la dernière étape atteinte.

### La Confirmation

- Elle récapitule chaque étape, en lecture, avec son Lien « Modifier ».
- **Le résumé des erreurs qui restent** : un brouillon repris, une donnée changée entre-temps ou une vérification du serveur peuvent laisser des erreurs dans une étape déjà faite. La Confirmation les liste alors en tête, dans un Avis d'erreur, groupées par étape. Chaque erreur est un Lien qui ouvre son étape et met le focus dans son Champ (« Tarification : il manque 1 tarif : Seniors. »).
- **Le Bouton principal** (« Créer le loto ») n'est jamais désactivé. Pressé avec des erreurs, il met le focus sur le résumé. Sans erreur, la création part. Après la réponse du serveur, une Annonce la confirme (« Loto créé »), et l'écran ouvre la fiche de ce qui a été créé (Modèle [Liste et sa fiche](liste-et-sa-fiche.md)). Le brouillon disparaît.

### Le lien avec le Formulaire en sections

- Modifier après coup ce que l'assistant a créé ouvre un [Formulaire en sections](formulaire-en-sections.md) enregistré **à l'envoi**. Il reprend les mêmes Champs, dans le même ordre : une section par étape, sous le même titre. La Confirmation n'y a pas de section. Une étape dont le choix ne se change plus après la création n'y a pas de section non plus ; sa valeur se lit dans l'En-tête de page (le Type d'un événement en [Étiquette](../composants/etiquette.md)).
- Un Champ, son libellé, son aide et ses règles s'écrivent une fois par Support et servent aux deux formes : une étape et sa section ne divergent jamais.

### Chargement et mouvement

- L'assistant charge par des [Squelettes](../composants/squelette.md) de la forme de la liste des étapes et de la Carte de l'étape.
- Le passage d'une étape à l'autre est instantané : pas de glissement de côté, pas de fondu (`fade-in-on-entry`).

## Accessibilité

**Critères RGAA** (4.1.2) : 7.1, 7.5, 8.6, 9.1, 9.3, 11.1, 11.2, 11.5, 11.6, 11.10, 11.11, 12.6, 12.8.

- **Titre de la page** : le `<title>` donne l'étape, la tâche puis le Support, séparés par des tirets (« Date et heure, étape 3 sur 8 - Créer un loto - Tableau de bord »). Il change à chaque étape (RGAA 8.6).
- **Titres et régions** : le `h1` de l'En-tête nomme la tâche ; le `h2` de la Carte nomme l'étape, et la Confirmation titre ses récapitulatifs en `h3` (`heading-levels`). L'étape courante est un seul `<form>`, nommé par son `h2`.
- **La liste des étapes** : un `<nav aria-label="Étapes">` qui porte un `<ol>` (RGAA 9.3). L'étape courante porte `aria-current="step"`. Chaque étape dit son état dans son nom : « Informations, faite », « Date et heure, étape courante », « Visibilité, à venir », « Tarification, à corriger ». Ce nom est un seul texte masqué visuellement, et le nom visible de l'étape, comme « à corriger », sont masqués aux technologies d'assistance (`aria-hidden="true"`) : un état masqué posé après le nom visible serait lu « Date et heure , étape courante », Chromium insérant une espace avant chaque bloc (`composed-accessible-name`, Fondation [Accessibilité](../../socle/fondations/accessibilite.md)). Les repères sont décoratifs (`aria-hidden="true"`).
- **Changement d'étape** : le focus va au `h2` de la nouvelle étape (`tabindex="-1"`), qui est lu en premier ; aucune région live n'est nécessaire, puisque le focus porte le changement.
- **État du brouillon** : une région `role="status"` (`aria-live="polite"`), qui annonce « Brouillon enregistré » et « Non enregistré » sans déplacer le focus (WCAG 4.1.3). « Enregistrement… » n'est pas annoncé.
- **Erreurs** : le résumé est un Avis d'erreur qui prend le focus (`tabindex="-1"`), son titre lu en premier. Chaque Champ en erreur porte `aria-invalid="true"` et son message par `aria-describedby` (RGAA 11.10, 11.11).
- **Groupes** : des Champs liés (une date et une heure, un Choix unique) sont dans un `<fieldset>` et sa `<legend>` (RGAA 11.5, 11.6).
- **Ordre du focus** : le Lien de retour, « Supprimer le brouillon », les étapes faites de la liste, les Champs de l'étape, puis le pied (« Précédent », « Réessayer » au besoin, le Bouton principal). Sur téléphone, la Section repliable des étapes prend la place de la liste dans cet ordre.
- **Tests** : l'assistant passe axe-core (`axe-core`) à une étape au repos, avec le résumé d'erreurs ouvert, et à la Confirmation.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passe des étapes faites aux Champs de l'étape, puis au pied |
| Entrée sur une étape faite | ouvre l'étape |
| Entrée sur « Suivant » | vérifie l'étape, puis passe à la suivante ou montre ses erreurs |

## Exemple

L'exemple est décrit ici ; la Fiche passera Prête avec sa Planche, sous un Thème de référence et sur téléphone.

**Créer un loto, dans le tableau de bord du FC Exemple** (Thème de référence fictif, données fictives) :

- le Lien « Revenir aux événements », « Créer un loto » en `h1`, le Statut « Brouillon » et « Étape 5 sur 8 » ; à droite, « Supprimer le brouillon » ;
- à gauche, la liste : « Type », « Informations », « Date et heure », « Visibilité » faites, en Liens soulignés ; « Tarification » courante, sur son disque de chrome ; « Galerie », « Contact », « Confirmation » à venir ;
- l'étape « Tarification » : la Grille de saisie des tarifs (« Carton simple », « 5 », « 3 € » ; « Plaque de 6 », « 25 », le prix vide) et « Ajouter un tarif » ;
- le pied : « Précédent », « Brouillon enregistré à 14 h 32 », « Suivant : Galerie » ; pressé, ce dernier pose en tête de la Carte l'Avis « Il manque 1 prix : Plaque de 6. », en Lien vers la cellule ;
- sur téléphone, à 390 px, la Section repliable « Étape 5 sur 8 : Tarification » au-dessus de la Carte, chaque tarif empilé avec ses Champs, les Boutons en largeur pleine.

**La Confirmation** : le récapitulatif des sept étapes, chacune avec « Modifier : … » ; en tête, l'Avis « 1 erreur à corriger avant de créer le loto » et « Date et heure : la date du tirage est passée. », en Lien vers le Champ.

## À faire / À éviter

- **À faire** · Reflex · relecture : une création de plusieurs étapes dépendantes en Assistant en page, à sa propre adresse.
- **À éviter** · Reflex · relecture : une Fenêtre qui porte des étapes, comme `event-wizard.js` et `form-wizard.js`.
- **À faire** · Reflex · relecture `button-label` : « Suivant : Date et heure », qui nomme l'étape suivante ; à la dernière, le verbe de la tâche (« Créer le loto »).
- **À éviter** · Reflex · relecture `button-label` : « Suivant » seul, ou « Valider » à la dernière étape.
- **À faire** · Reflex · relecture : laisser « Suivant » actif, et dire en tête de l'étape ce qui manque, en lien vers chaque Champ.
- **À éviter** · Reflex · relecture : une étape à venir qu'on peut ouvrir depuis la liste avant d'avoir passé les précédentes.
- **À faire** · Reflex · relecture : dire l'état du brouillon près du Bouton principal, dans une région `status`.
- **À éviter** · Floor · relecture `fake-success` : « Brouillon enregistré » avant la réponse du serveur.
- **À faire** · Floor · relecture `meaning-by-color-alone` : distinguer les états d'une étape par leur repère et leur texte, pas par leur seule couleur.
- **À éviter** · Reflex · relecture : une modification après coup refaite en assistant ; elle prend le Formulaire en sections, avec les mêmes Champs.
