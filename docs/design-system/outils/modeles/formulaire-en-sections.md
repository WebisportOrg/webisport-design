---
nom: Formulaire en sections
statut: Spécifiée
theme: []
resume: Un formulaire long découpé en sections titrées, sur une colonne de lecture, enregistré au fil de la saisie ou à l'envoi, et repris avec la remarque de l'équipe quand il est à corriger.
---

# Formulaire en sections

## Problème et usage

Un formulaire de plus de quelques Champs se perd en une seule colonne de libellés : on ne sait plus où l'on en est, ni ce qui reste. Chaque Support recode le sien : `LicenceSectionCard` et `EventFormSection` dans l'app, les cartes de réglages et la modale de formulaire du tableau de bord, et les cinq formulaires du Portail Club de Webigestion (identité, informations légales, groupes, cotisations, planning), que des Dirigeants bénévoles remplissent souvent sur téléphone, en plusieurs fois (#30). Ce Modèle fixe leur forme commune : des sections titrées, sur une colonne de lecture, un enregistrement qui ne perd rien, et une reprise claire quand l'équipe demande une correction.

Il a deux façons d'enregistrer, que l'écran choisit :

- **Au fil de la saisie** : chaque Champ s'enregistre à la sortie, sans bouton « Enregistrer » ; un Bouton « Envoyer » remet le formulaire, complet, à quelqu'un qui le traite (le Portail Club envoie à Webisport). C'est la forme d'un formulaire qu'on remplit en plusieurs fois.
- **À l'envoi** : rien n'est enregistré avant le Bouton principal (« Enregistrer », « Créer l'événement ») ; quitter la page avec des changements le fait confirmer. C'est la forme d'un réglage ou d'une création qu'on fait d'une traite.

Il ne s'applique pas :

- à un formulaire de deux à six Champs, qui tient dans une [Fenêtre](../composants/fenetre.md) ;
- à un réglage pris dès qu'on le touche, qui est un [Interrupteur](../composants/interrupteur.md) dans une liste de réglages ;
- à une création dont chaque étape dépend des précédentes, qui est l'[Assistant en étapes](assistant-en-etapes.md) ; ce que l'assistant a créé se modifie ensuite ici, avec les mêmes Champs, une section par étape.

Un Modèle n'a jamais de code dans un paquet (ADR 0012) : le formulaire, ses données et son enregistrement restent dans chaque Support.

## Composition

- Dans l'[Enveloppe](enveloppe.md), ou dans sa variante page seule pour le Portail Club.
- L'[En-tête de page](../composants/en-tete-de-page.md) : le lien de retour, le nom du formulaire (`h1`, « Remplir la grille des cotisations ») et, dessous, son [Statut](../composants/statut.md) (« À faire », « En retard », « À corriger », « Envoyé ») et ses [Étiquettes](../composants/etiquette.md).
- **La remarque de l'équipe**, quand le formulaire est à corriger : un [Avis](../composants/avis.md) d'attention, le premier bloc sous l'En-tête, titré « À corriger », qui cite la remarque (« Le numéro RNA commence par W suivi de 9 chiffres : celui saisi en a 8. »).
- **Ce qu'on attend**, au besoin : une [Carte](../composants/carte.md) avec une [Liste de définitions](../composants/liste-de-definitions.md) (ce qu'on attend, pourquoi, combien de temps, un exemple) et un [Lien](../composants/lien.md) vers un guide.
- **Les sections** : chacune une [Carte](../composants/carte.md), ouverte par un [Titre de section](../composants/titre-de-section.md) (`h2`), qui porte ses [Champs](../composants/champ.md), [Listes de choix](../composants/liste-de-choix.md), [Cases à cocher](../composants/case-a-cocher.md), [Choix uniques](../composants/choix-unique.md), [Grilles de saisie](../composants/grille-de-saisie.md) et [Envois de fichier](../composants/envoi-de-fichier.md). Une section rarement remplie peut être une [Section repliable](../composants/section-repliable.md).
- **L'état de l'enregistrement** (au fil de la saisie) : une ligne courte en `text-muted` (« Enregistré à l'instant »), dans le pied du formulaire, à côté du Bouton d'envoi.
- **Le pied** : le Bouton principal (« Envoyer à Webisport », « Enregistrer »), un Bouton secondaire au besoin (« Annuler »), et l'état de l'enregistrement.
- **Le résumé des erreurs**, à l'envoi : un Avis d'erreur en tête du formulaire, sous l'En-tête, qui liste chaque erreur en [Lien](../composants/lien.md) vers son Champ.

## Disposition

- **Une colonne de lecture** : les sections s'empilent sur une colonne de 720 px au plus, à gauche du contenu dans l'Enveloppe (centrée dans la variante page seule), avec un écart de `space-16` entre les Cartes. Une Grille de saisie prend la largeur de sa section, jamais plus.
- **Dans une section** : les Champs s'empilent avec un écart de `space-16` ; deux Champs courts et liés (code postal et commune, date de début et de fin) se posent côte à côte au-dessus de 640 px de section, et s'empilent dessous. Jamais plus de deux par ligne.
- **Le pied** suit la dernière section, dans le flux de la page : il ne colle pas au bas de l'écran (un pied collé prend une part de l'écran que l'agrandissement du texte rend trop grande). L'état de l'enregistrement se pose à gauche du Bouton principal au-dessus de 640 px, et sous lui dessous.
- **Sur téléphone** : la même colonne, les Cartes sur toute la largeur du contenu, les Boutons du pied en largeur pleine (Fiche [Bouton](../composants/bouton.md)), le principal en premier.

## Comportement

### Enregistrer au fil de la saisie

- **Quand** : un Champ s'enregistre à sa sortie (`blur`, ou le choix fait dans une Liste de choix), s'il a changé ; une Grille de saisie à la sortie de chaque cellule modifiée ; un fichier dès qu'il est envoyé. Jamais à chaque frappe.
- **Ce qu'on voit** : l'état de l'enregistrement passe à « Enregistrement… », puis à « Enregistré à l'instant » après la réponse du serveur (`fake-success`), qui vieillit ensuite (« Enregistré il y a 5 minutes », puis « Enregistré le 14 déc. à 21 h 12 »). Aucune [Annonce](../composants/annonce.md) à chaque enregistrement.
- **Échec** : l'état passe à « Non enregistré : la connexion a échoué. » suivi d'un Bouton discret « Réessayer », en `error` avec son icône ; la saisie reste dans le Champ, rien n'est perdu, et un nouvel essai part à la prochaine sortie de Champ. Quitter la page tant qu'un changement n'est pas enregistré le fait confirmer par le navigateur.
- **Une valeur invalide** (un SIRET de 13 chiffres) s'enregistre quand même, en brouillon, et son erreur se montre à la sortie du Champ (règle du Champ) : on peut s'arrêter au milieu et revenir.

### Envoyer

- **Le Bouton d'envoi n'est jamais désactivé** (Fiche [Bouton](../composants/bouton.md)) : l'envoyer incomplet pose en tête le résumé des erreurs, qui en dit le nombre puis liste chacune (« Il manque 1 tarif : Seniors. »), y met le focus, et marque chaque Champ en erreur. Chaque erreur du résumé est un Lien qui met le focus dans son Champ.
- **Complet** : l'envoi part ; après la réponse du serveur, une [Annonce](../composants/annonce.md) le confirme (« Cotisations envoyées à Webisport »), le Statut passe à « Envoyé », et le formulaire passe en lecture.
- **En lecture** : envoyé, le formulaire se lit seulement jusqu'au retour de l'équipe : les Champs deviennent du texte (une [Liste de définitions](../composants/liste-de-definitions.md) par section, une Grille de saisie devient une Table), sans pied ni Bouton d'envoi. Un Avis neutre dit ce qui va suivre (« Webisport relit vos cotisations ; vous serez prévenu s'il faut corriger. »).

### Reprendre un formulaire à corriger

- L'équipe le renvoie avec une remarque : le Statut passe à « À corriger », le formulaire redevient modifiable, l'Avis d'attention « À corriger » cite la remarque en tête, et le Champ que vise la remarque est marqué en erreur avec la même phrase quand l'équipe l'a désigné.
- Corriger et envoyer suit le même chemin que le premier envoi ; l'Avis reste jusqu'au nouvel envoi.

### Enregistrer à l'envoi

- Le Bouton principal (« Enregistrer ») envoie tout ; les erreurs suivent le même résumé ; après la réponse du serveur, une Annonce confirme et l'écran revient d'où l'on venait, ou reste sur le formulaire si l'on y travaille encore.
- Quitter la page avec des changements non enregistrés ouvre une [Confirmation](../composants/confirmation.md) (« Quitter sans enregistrer ? »), ou celle du navigateur pour une fermeture d'onglet.

### Chargement et mouvement

- Le formulaire charge par des [Squelettes](../composants/squelette.md) de la forme de ses sections ; rien n'apparaît en fondu (`fade-in-on-entry`).

## Accessibilité

**Critères RGAA** (4.1.2) : 7.1, 7.5, 9.1, 11.1, 11.2, 11.5, 11.6, 11.10, 11.11, 12.6, 12.8.

- **Titres et régions** : le `h1` de l'En-tête nomme le formulaire ; chaque section est un `<section>` nommé par son Titre de section (`h2`, `aria-labelledby`) ; les titres ne sautent pas de niveau (`heading-levels`). Le formulaire entier est un seul `<form>`, nommé par le `h1`.
- **Groupes** : des Champs liés (une adresse, un Choix unique) sont dans un `<fieldset>` et sa `<legend>` (RGAA 11.5, 11.6).
- **État de l'enregistrement** : une région `role="status"` (`aria-live="polite"`), qui annonce « Enregistré » et « Non enregistré » sans déplacer le focus (WCAG 4.1.3) ; « Enregistrement… » n'est pas annoncé, pour ne pas parler à chaque sortie de Champ.
- **Erreurs** : le résumé est un Avis d'erreur qui prend le focus à l'envoi (`tabindex="-1"`), son titre lu en premier ; chaque Champ en erreur porte `aria-invalid="true"` et son message par `aria-describedby` (RGAA 11.10, 11.11).
- **Remarque de l'équipe** : l'Avis « À corriger » est le premier bloc après le `h1`, lu avant les sections ; il n'est pas une région live (il est là au chargement).
- **Ordre du focus** : le lien de retour, l'Avis à corriger et ses liens, les Champs section après section, le pied. L'ordre est le même sur téléphone.
- **Tests** : le Formulaire passe axe-core (`axe-core`) au repos, avec le résumé d'erreurs ouvert, et en lecture.

## Exemple

L'exemple est décrit ici ; la Fiche passera Spécifiée avec sa Planche, sous l'identité Webisport et sur téléphone.

**La grille des cotisations du Portail Club, sous l'identité Webisport** (données fictives), dans l'Enveloppe page seule :

- le lien de retour « Toutes vos actions », « Remplir la grille des cotisations » en `h1`, le Statut « En retard » et l'Étiquette « Kit d'entrée » ;
- la Carte « Ce qu'on attend » : sa Liste de définitions (« Ce qu'on attend », « Pourquoi », « Combien de temps », « Exemple ») et le Lien « Guide pas à pas : la grille des cotisations » ;
- la section « Grille des cotisations, saison 2026-2027 » : la Grille de saisie (« U7 – U9 », « 2018 – 2020 », « 150 », « 3 fois » ; « Seniors », « 2008 et avant », le tarif vide), « Ajouter une catégorie », puis le Champ texte long « Réductions (facultatif) » et son aide ;
- le pied : « Enregistré à l'instant » et le Bouton principal « Envoyer à Webisport » ; envoyé incomplet, l'Avis d'erreur en tête dit « Il manque 1 tarif : Seniors. », en Lien vers le Champ ;
- sur téléphone, à 390 px, chaque catégorie devient un bloc empilé, ses quatre Champs avec leur libellé.

**Les informations légales à corriger** : le Statut « À corriger » ; l'Avis d'attention « À corriger » cite « Le numéro RNA commence par W suivi de 9 chiffres : celui saisi en a 8. Il figure sur le récépissé de la préfecture. » ; le Champ « Numéro RNA » en erreur avec la même phrase.

## À faire / À éviter

- **À faire** · Reflex · relecture : dire l'état de l'enregistrement près du Bouton d'envoi, dans une région `status`.
- **À éviter** · Floor · relecture `fake-success` : « Enregistré » avant la réponse du serveur.
- **À faire** · Reflex · relecture : laisser le Bouton d'envoi actif, et dire à l'envoi ce qui manque, en lien vers chaque Champ.
- **À éviter** · Reflex · relecture : un Bouton d'envoi désactivé, avec « Il manque 1 tarif » dessous.
- **À faire** · Reflex · relecture : poser la remarque de l'équipe en tête, dans un Avis d'attention, quand le formulaire est à corriger.
- **À éviter** · Reflex · relecture : une Annonce « Enregistré » à chaque sortie de Champ.
- **À faire** · Finish · relecture `heading-levels` : un `h2` par section, sous le `h1` du formulaire.
- **À éviter** · Reflex · relecture `card-kit` : une Carte dans une Carte de section.
