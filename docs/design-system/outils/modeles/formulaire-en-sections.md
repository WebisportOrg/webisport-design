---
nom: Formulaire en sections
statut: Spécifiée
theme: [chrome, accent]
resume: Un formulaire long mené en page, sous un en-tête au chrome, ses sections numérotées et ses Étapes à gauche, enregistré au fil de la saisie ou à l'envoi, et repris avec la remarque de l'équipe quand il est à corriger.
---

# Formulaire en sections

## Problème et usage

Un formulaire de plus de quelques Champs se perd en une seule colonne de libellés : on ne sait plus où l'on en est, ni ce qui reste. Les cinq formulaires du Portail Club de Webigestion (identité, informations légales, groupes, cotisations, planning) se remplissent souvent sur téléphone, en plusieurs fois, par des Dirigeants bénévoles (#30). Ce Modèle fixe leur forme commune : une page, des sections numérotées, la liste des Étapes à gauche, un enregistrement qui ne perd rien, et une reprise claire quand l'équipe demande une correction.

**Un formulaire de plusieurs sections va toujours en page** (`long-form-on-page`), jamais dans une Fenêtre ni un Panneau : la secrétaire voit tout le plan, passe d'une section à l'autre et retrouve sa place, y compris au téléphone avec un Parent.

**Une seule section** (la grille des cotisations) garde ce Modèle quand elle mérite sa page et son adresse, sous sa forme simple : l'En-tête de page ordinaire, sans numéro ni Étapes, et tout le reste sans changement.

Il a deux façons d'enregistrer, que l'écran choisit :

- **Au fil de la saisie** : chaque Champ s'enregistre à la sortie, sans bouton « Enregistrer » ; un Bouton « Envoyer » remet le formulaire, complet, à quelqu'un qui le traite (le Portail Club envoie à Webisport). C'est la forme d'un formulaire qu'on remplit en plusieurs fois.
- **À l'envoi** : rien n'est enregistré avant le Bouton principal (« Enregistrer », « Créer l'événement ») ; quitter la page avec des changements le fait confirmer. C'est la forme d'un réglage ou d'une création qu'on fait d'une traite.

Il ne s'applique pas :

- à une fiche qui existe déjà et qu'on modifie sur place depuis sa liste (une Publication), même à plusieurs Cartes : elle peut rester dans un [Panneau](../composants/panneau.md) non modal (Modèle [Liste et sa fiche](liste-et-sa-fiche.md), #73) ;
- à un formulaire d'une section et de deux à six Champs, qui tient dans une [Fenêtre](../composants/fenetre.md), ou dans un [Panneau](../composants/panneau.md) modal si sa saisie est longue ;
- à un réglage pris dès qu'on le touche, qui est un [Interrupteur](../composants/interrupteur.md) dans une liste de réglages ;
- à une création dont chaque étape dépend des précédentes, qui est l'[Assistant en étapes](assistant-en-etapes.md) ; ce que l'assistant a créé se modifie ensuite ici, avec les mêmes Champs, une section par étape.

Un Modèle n'a jamais de code dans un paquet (ADR 0012) : le formulaire, ses données et son enregistrement restent dans chaque Support.

## Composition

- Dans l'[Enveloppe](enveloppe.md), ou dans sa variante page seule pour le Portail Club.
- L'[En-tête de page](../composants/en-tete-de-page.md), **au chrome**, avec le coin et le petit groupe de bandes : le lien de retour, le nom du formulaire en Affiche (`h1`, « Ajouter un licencié ») et, dessous, une phrase (« Saison 2026-2027. Tous les Champs sont obligatoires, sauf mention contraire. ») ou son [Statut](../composants/statut.md) (« À faire », « En retard », « À corriger », « Envoyé ») et ses [Étiquettes](../composants/etiquette.md).
- **Les [Étapes](../composants/etapes.md)**, à gauche, dans leur variante libre : une par section, toutes cliquables, chacune dite faite, courante, à venir ou à corriger.
- **La remarque de l'équipe**, quand le formulaire est à corriger : un [Avis](../composants/avis.md) d'attention, le premier bloc sous l'En-tête, titré « À corriger », qui cite la remarque (« Le numéro RNA commence par W suivi de 9 chiffres : celui saisi en a 8. »).
- **Ce qu'on attend**, au besoin : une [Carte](../composants/carte.md) avec une [Liste de définitions](../composants/liste-de-definitions.md) (ce qu'on attend, pourquoi, combien de temps, un exemple) et un [Lien](../composants/lien.md) vers un guide.
- **Les sections** : chacune une [Carte](../composants/carte.md), ouverte par un [Titre de section](../composants/titre-de-section.md) (`h2`) **précédé de son numéro**, celui de son étape. Elle porte ses [Champs](../composants/champ.md), [Listes de choix](../composants/liste-de-choix.md), [Cases à cocher](../composants/case-a-cocher.md), [Choix uniques](../composants/choix-unique.md), [Grilles de saisie](../composants/grille-de-saisie.md) et [Envois de fichier](../composants/envoi-de-fichier.md). Une section rarement remplie peut être une [Section repliable](../composants/section-repliable.md).
- **L'état de l'enregistrement** (au fil de la saisie) : une ligne courte en `text-muted` (« Enregistré à l'instant »), dans le pied du formulaire, à côté du Bouton d'envoi.
- **Le pied**, après la dernière section : le Bouton principal (« Envoyer à Webisport », « Enregistrer »), un Bouton secondaire au besoin (« Annuler »), et l'état de l'enregistrement.
- **Le résumé des erreurs**, à l'envoi : un Avis d'erreur en tête du formulaire, sous l'En-tête, qui liste chaque erreur en [Lien](../composants/lien.md) vers son Champ.

<!-- exemple formulaire-en-sections:sections -->

## Disposition

- **Grand écran** (au-dessus du point de rupture large de l'[Enveloppe](enveloppe.md), 1024 px) : l'en-tête au chrome prend toute la largeur ; dessous, deux colonnes alignées en haut, avec un écart de `space-24` : les Étapes, sur 240 px, qui restent en vue quand la page défile, et les sections, sur une colonne de lecture de 720 px au plus. La première rangée monte de `space-48` sur le chrome (Fiche [En-tête de page](../composants/en-tete-de-page.md)). Les Cartes s'empilent avec un écart de `space-24`. Une Grille de saisie prend la largeur de sa section, jamais plus.
- **Une seule section** : pas d'Étapes, la même colonne de 720 px, à gauche du contenu dans l'Enveloppe, centrée dans la variante page seule.
- **Dans une section** : les Champs se posent sur une grille, avec un écart de `space-16`. **Jusqu'à trois Champs courts et liés par ligne** (date, ville de naissance et genre ; code postal, ville et pays) au-dessus de 640 px de section ; deux, pour des Champs moyens (nom et prénom) ; un seul, pour une adresse ou un texte long. Jamais plus de trois. Sous 640 px, tous s'empilent, dans l'ordre du code. La largeur d'un Champ dit la longueur de ce qu'on y écrit ; des Champs sans lien ne partagent pas une ligne pour gagner de la place.
- **Le pied** suit la dernière section, dans le flux de la page : **il ne colle jamais au bas de l'écran**. Une barre collée mange l'écran quand la personne agrandit le texte, et masque le Champ qu'on remplit. Il n'a ni Carte ni relief. L'état de l'enregistrement se pose à gauche du Bouton principal au-dessus de 640 px, et sous lui dessous.
- **Sur téléphone** : une seule colonne. L'en-tête au chrome prolonge la barre haute, le titre à 30 px ; les Étapes passent dans une Section repliable fermée, au-dessus de la première section (« Étape 2 sur 4 : Licence ») ; les Cartes prennent toute la largeur du contenu, au retrait de `space-16` ; les Boutons du pied sont en largeur pleine (Fiche [Bouton](../composants/bouton.md)), le principal en premier.

<!-- exemple formulaire-en-sections:telephone -->

## Comportement

### Passer d'une section à l'autre

- Toutes les sections sont sur la page, ouvertes ; on les remplit dans l'ordre qu'on veut. Une étape mène au titre de sa section et y met le focus, sans rien vérifier ni perdre.
- Une étape devient **faite** quand chaque Champ obligatoire de sa section est rempli et valide ; **à corriger** après un envoi qui y trouve une erreur, ou quand l'équipe y renvoie. L'étape **courante** suit la section qu'on remplit.

### Enregistrer au fil de la saisie

- **Quand** : un Champ s'enregistre à sa sortie (`blur`, ou le choix fait dans une Liste de choix), s'il a changé ; une Grille de saisie à la sortie de chaque cellule modifiée ; un fichier dès qu'il est envoyé. Jamais à chaque frappe.
- **Ce qu'on voit** : l'état de l'enregistrement passe à « Enregistrement… », puis à « Enregistré à l'instant » après la réponse du serveur (`fake-success`), qui vieillit ensuite (« Enregistré il y a 5 minutes », puis « Enregistré le 14 déc. à 21 h 12 »). Aucune [Annonce](../composants/annonce.md) à chaque enregistrement.
- **Échec** : l'état passe à « Non enregistré : la connexion a échoué. » suivi d'un Bouton discret « Réessayer », en `error` avec son icône ; la saisie reste dans le Champ, rien n'est perdu, et un nouvel essai part à la prochaine sortie de Champ. Quitter la page tant qu'un changement n'est pas enregistré le fait confirmer par le navigateur.
- **Une valeur invalide** (un SIRET de 13 chiffres) s'enregistre quand même, en brouillon, et son erreur se montre à la sortie du Champ (règle du Champ) : on peut s'arrêter au milieu et revenir.

<!-- exemple formulaire-en-sections:une-section -->

### Envoyer

- **Le Bouton d'envoi n'est jamais désactivé** (Fiche [Bouton](../composants/bouton.md)) : l'envoyer incomplet pose en tête le résumé des erreurs, qui en dit le nombre puis liste chacune (« Il manque 1 tarif : Seniors. »), y met le focus, et marque chaque Champ en erreur ; l'étape de chaque section fautive passe à « à corriger ». Chaque erreur du résumé est un Lien qui met le focus dans son Champ.
- **Complet** : l'envoi part ; après la réponse du serveur, une [Annonce](../composants/annonce.md) le confirme (« Cotisations envoyées à Webisport »), le Statut passe à « Envoyé », et le formulaire passe en lecture.
- **En lecture** : envoyé, le formulaire se lit seulement jusqu'au retour de l'équipe : les Champs deviennent du texte (une [Liste de définitions](../composants/liste-de-definitions.md) par section, une Grille de saisie devient une Table), sans pied ni Bouton d'envoi. Les Étapes restent, pour s'y repérer. Un Avis neutre dit ce qui va suivre (« Webisport relit vos cotisations ; vous serez prévenu s'il faut corriger. »).

<!-- exemple formulaire-en-sections:lecture -->

### Reprendre un formulaire à corriger

- L'équipe le renvoie avec une remarque : le Statut passe à « À corriger », le formulaire redevient modifiable, l'Avis d'attention « À corriger » cite la remarque en tête, et le Champ que vise la remarque est marqué en erreur avec la même phrase quand l'équipe l'a désigné.
- Corriger et envoyer suit le même chemin que le premier envoi ; l'Avis reste jusqu'au nouvel envoi.

<!-- exemple formulaire-en-sections:a-corriger -->

### Enregistrer à l'envoi

- Le Bouton principal (« Enregistrer ») envoie tout ; les erreurs suivent le même résumé ; après la réponse du serveur, une Annonce confirme et l'écran revient d'où l'on venait, ou reste sur le formulaire si l'on y travaille encore.
- Quitter la page avec des changements non enregistrés ouvre une [Confirmation](../composants/confirmation.md) (« Quitter sans enregistrer ? »), ou celle du navigateur pour une fermeture d'onglet.

### Chargement et mouvement

- Le formulaire charge par des [Squelettes](../composants/squelette.md) de la forme de ses sections ; rien ne se met en scène à l'arrivée (`fade-in-on-entry`), et aller à une section ne fait pas défiler la page en douceur.

## Accessibilité

**Critères RGAA** (4.1.2) : 7.1, 7.5, 9.1, 9.3, 11.1, 11.2, 11.5, 11.6, 11.10, 11.11, 12.6, 12.8.

- **Titres et régions** : le `h1` de l'En-tête nomme le formulaire ; chaque section est un `<section>` nommé par son Titre de section (`h2`, `aria-labelledby`) ; les titres ne sautent pas de niveau (`heading-levels`). Le formulaire entier est un seul `<form>`, nommé par le `h1`.
- **Étapes** : un `<nav>` nommé « Sections du formulaire », une liste ordonnée de liens vers les sections, `aria-current="step"` sur la courante (Fiche [Étapes](../composants/etapes.md)). Le numéro d'une section est décoratif (`aria-hidden="true"`) : la liste ordonnée dit déjà le rang.
- **Groupes** : des Champs liés (une adresse, un Choix unique) sont dans un `<fieldset>` et sa `<legend>` (RGAA 11.5, 11.6).
- **État de l'enregistrement** : une région `role="status"` (`aria-live="polite"`), qui annonce « Enregistré » et « Non enregistré » sans déplacer le focus (WCAG 4.1.3) ; « Enregistrement… » n'est pas annoncé, pour ne pas parler à chaque sortie de Champ.
- **Erreurs** : le résumé est un Avis d'erreur qui prend le focus à l'envoi (`tabindex="-1"`), son titre lu en premier ; chaque Champ en erreur porte `aria-invalid="true"` et son message par `aria-describedby` (RGAA 11.10, 11.11).
- **Remarque de l'équipe** : l'Avis « À corriger » est le premier bloc après le `h1`, lu avant les sections ; il n'est pas une région live (il est là au chargement).
- **Ordre du focus** : le lien de retour, l'Avis à corriger et ses liens, les Étapes, les Champs section après section et ligne après ligne, le pied. L'ordre est le même sur téléphone.
- **Tests** : le Formulaire passe axe-core (`axe-core`) au repos, avec le résumé d'erreurs ouvert, et en lecture.

## Exemple

L'exemple est décrit ici ; Clubs et personnes sont fictifs.

**Ajouter un licencié, dans le tableau de bord du FC Exemple, sous « Jaune et bleu nuit »** :

- l'en-tête bleu nuit : le lien de retour « Inscriptions », « Ajouter un licencié » en Affiche, « Saison 2026-2027. Tous les Champs sont obligatoires, sauf mention contraire. », trois bandes à droite, et le contenu clair au coin haut droit arrondi ;
- à gauche, les Étapes « Identité » et « Licence » faites, « Contact » à venir, « Adresse » courante, sur sa Teinte du Thème ;
- quatre Cartes numérotées : « 1 Identité » (nom et prénom sur une ligne ; date de naissance, ville de naissance et genre sur la suivante), « 2 Licence » (les catégories en Cases à cocher encadrées, puis le rôle et la nature de la demande), « 3 Contact » (e-mail et téléphone, facultatifs), « 4 Adresse » (l'adresse seule, puis code postal, ville et pays) ;
- sous la quatrième Carte, le Bouton secondaire « Annuler » et le Bouton principal « Créer la fiche ». Pressé avec un code postal de quatre chiffres, il pose en tête l'Avis « 1 erreur à corriger », en Lien vers le Champ, et l'étape « Adresse » passe à corriger ;
- à 390 px, l'en-tête garde ses bandes, les Étapes se replient en une ligne, et chaque Champ prend toute la largeur.

**La grille des cotisations du Portail Club, sous l'identité Webisport**, dans l'Enveloppe page seule. Elle n'a qu'une section, donc l'En-tête de page ordinaire, sans Étapes :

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
- **À faire** · Reflex · relecture `long-form-on-page` : une page, un en-tête au chrome, des sections numérotées et leurs Étapes, dès qu'un formulaire a deux sections.
- **À éviter** · Reflex · relecture `long-form-on-page` : le même formulaire dans une Fenêtre ou un Panneau modal.
- **À éviter** · Reflex · relecture : une barre d'actions collée au bas de l'écran.
- **À éviter** · Reflex · relecture : quatre Champs sur une ligne, ou trois Champs sans lien pour raccourcir la page.

## Migration

Chaque Support recode le sien, que ce Modèle remplace : `LicenceSectionCard` et `EventFormSection` dans l'app, les cartes de réglages et la modale de formulaire du tableau de bord, et les cinq formulaires du Portail Club de Webigestion.
