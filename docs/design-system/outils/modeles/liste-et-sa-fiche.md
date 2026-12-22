---
nom: Liste et sa fiche
statut: Spécifiée
theme: []
resume: Une liste dense filtrée par une Bande de chiffres, puis la fiche de l'élément choisi : en page, son identité à gauche et ses onglets à droite ; ou en Panneau, à côté de la liste, son information principale en tête.
---

# Liste et sa fiche

## Problème et usage

Le cœur d'un Outil est une liste de fiches qu'on parcourt, qu'on filtre, puis qu'on ouvre une à une : les Clubs suivis dans Webigestion, les Membres, les inscriptions ou les partenaires d'un Club dans le tableau de bord, les achats ou les licences dans l'app. Chaque Support la recode : la liste filtrée puis le détail de l'app, la liste puis la fiche à identité et onglets du tableau de bord (`render_table`, `render_stat_card`, `render_tabs`, `render_info_grid`), et le suivi des Clubs que Webigestion prépare. Ce Modèle fixe leur forme commune, d'après la direction « Programme » (ADR 0005) : la liste dense, en tableau à filets, sous une seule bande de chiffres clés.

Il s'applique dès qu'un écran montre plusieurs fiches de même sorte, et qu'on ouvre chacune pour la lire ou la traiter. Il ne s'applique pas :

- à quelques paires libellé-valeur d'une seule fiche : c'est une [Liste de définitions](../composants/liste-de-definitions.md) ;
- à une liste de tâches datées à traiter dans la journée (« Ma journée » de Webigestion), qui se lit par échéance et non par colonnes : elle se compose de lignes, sans Table ;
- au kanban de Webigestion et à la comparaison avant/après d'une fiche, qui restent propres à Webigestion (hors inventaire).

La fiche a toujours **sa propre adresse** : on la partage, on y revient, et le bouton retour du navigateur ou de l'app ramène à la liste. Elle prend l'une de deux formes (ADR 0014) :

- **la fiche en page** (défaut), quand la fiche a une identité et des Onglets et qu'on la lit pour elle-même : un Club, un licencié, un partenaire ;
- **la fiche en Panneau**, quand on traite les fiches à la chaîne depuis la liste ou un kanban et que la fiche tient en une colonne, sans Onglets : une Tâche, une Publication. Elle s'ouvre dans un [Panneau](../composants/panneau.md) non modal, à côté de la liste qu'il pousse.

Les deux formes suivent la Fondation [Hiérarchie](../../socle/fondations/hierarchie.md). Ce Modèle en donne la composition et un exemple. Le contenu principal de chaque fiche reste au Support, qui le choisit.

Un Modèle n'a jamais de code dans un paquet (ADR 0012) : la liste, ses données et ses actions restent dans chaque Support, dans le code partagé des Applications, le plugin ou Webigestion.

## Composition

### La liste

- Dans l'[Enveloppe](enveloppe.md).
- L'[En-tête de page](../composants/en-tete-de-page.md) : le nom de la liste (`h1`) et son action principale (« Ajouter un Club »), un [Bouton](../composants/bouton.md) principal.
- La [Bande de chiffres](../composants/bande-de-chiffres.md) qui filtre : le nombre de fiches par valeur d'un critère (les Clubs par Étape), chaque [Boîte de chiffres](../composants/boite-de-chiffres.md) un bouton bascule (`aria-pressed`). C'est la seule bande de chiffres de l'écran (`key-figures-band`).
- La [Barre de filtres](../composants/barre-de-filtres.md) : le [Champ](../composants/champ.md) de recherche et les [Listes de choix](../composants/liste-de-choix.md) des filtres qui n'ont pas de nombre à montrer (un Référent, un sport), ou des [Puces de filtre](../composants/puces-de-filtre.md).
- La [Table](../composants/table.md) : la cellule d'identité en tête, dont le nom est un [Lien](../composants/lien.md) qui ouvre la fiche ; les états en [Statut](../composants/statut.md), les classements en [Étiquette](../composants/etiquette.md), les nombres en Fjalla One `tnum` ; la colonne d'action en dernier, avec son [Menu](../composants/menu.md) ou son seul Bouton.
- La [Pagination](../composants/pagination.md) sous la Table, quand la liste dépasse une page.
- Selon l'état : des [Squelettes](../composants/squelette.md) à la place des lignes, l'[État vide](../composants/etat-vide.md) dans le cadre de la Table, un [Avis](../composants/avis.md) d'erreur au-dessus.

### La fiche

- Dans l'[Enveloppe](enveloppe.md), l'entrée de la liste toujours active dans la navigation.
- L'[En-tête de page](../composants/en-tete-de-page.md) de la fiche : un [Lien](../composants/lien.md) « Revenir à la liste des Clubs », l'Écusson du Club ou ses initiales (Fondation [Écusson](../../socle/fondations/ecusson.md)), ou le [Portrait](../composants/portrait.md) d'une personne, le nom de la fiche (`h1`) et, dessous, ses [Statuts](../composants/statut.md) et [Étiquettes](../composants/etiquette.md) ; à droite, ses actions : un Bouton principal au plus (`two-filled-buttons`), des Boutons secondaires, des [Menus](../composants/menu.md) (« Changer l'Étape »), et au besoin « Passer au Club suivant ».
- **La colonne d'identité**, à gauche : des [Cartes](../composants/carte.md), chacune ouverte par un [Titre de section](../composants/titre-de-section.md), qui portent ce qui dit qui est la fiche : une [Liste de définitions](../composants/liste-de-definitions.md) (identité, coordonnées), la liste des personnes à joindre avec leurs [Liens](../composants/lien.md) `tel:` et `mailto:`.
- **La colonne de travail**, à droite : en tête, la [Carte](../composants/carte.md) Mise en avant de l'information principale, choisie par le Support (la prochaine action d'un Club ; `one-main-information`, dont une fiche à Onglets est dispensée) ; puis les [Onglets](../composants/onglets.md) et leurs panneaux : un [Fil daté](../composants/fil-date.md) (les échanges, le journal), des listes de lignes, des [Sections repliables](../composants/section-repliable.md) pour ce qu'on ouvre rarement. Un onglet porte un [Compteur](../composants/compteur.md) quand il a des éléments à traiter.
- Les messages de la fiche : un [Avis](../composants/avis.md) au-dessus du contenu qu'il concerne, une [Annonce](../composants/annonce.md) après une action, une [Confirmation](../composants/confirmation.md) avant une action destructrice.

### La fiche en Panneau

- Dans un [Panneau](../composants/panneau.md) non modal, à droite de la liste, qui reste visible et utilisable. La ligne de la fiche montrée porte `aria-current`.
- **Pas de colonne d'identité** : la fiche tient en une colonne.
- **L'en-tête du Panneau** : le nom de la fiche (`h2`) et le bouton Fermer ; dessous, ses [Statuts](../composants/statut.md) et [Étiquettes](../composants/etiquette.md), puis une ligne de métadonnées en `text-muted` (le responsable avec son [Portrait](../composants/portrait.md), l'échéance) ; puis ses actions : un Bouton principal au plus (`two-filled-buttons`), des Boutons secondaires, un [Menu](../composants/menu.md) pour le reste.
- **La [Carte](../composants/carte.md) Mise en avant**, en tête du corps, porte l'information principale de la fiche, choisie par le Support (`one-main-information`). Pour une Tâche, c'est sa description.
- **Les Blocs secondaires**, en Cartes simples, chacune ouverte par un [Titre de section](../composants/titre-de-section.md) (`block-opens-with-heading`), dans l'ordre de la Fondation Hiérarchie : le contexte, puis les relations. Pour une Tâche, une Carte « Bloquée par » et une Carte « Débloque », chacune une [Liste de lignes](../composants/liste-de-lignes.md), ou une seule Carte « Blocages » à deux colonnes quand le Panneau le permet.
- **L'historique en dernier** (`block-order`) : les commentaires et le journal, dans une Carte « Commentaires et journal » qui porte un [Fil daté](../composants/fil-date.md) et le [Champ](../composants/champ.md) d'un nouveau commentaire.
- Des [Sections repliables](../composants/section-repliable.md) pour ce qu'on ouvre rarement, jamais pour l'information principale.
- Les messages de la fiche : un [Avis](../composants/avis.md) en tête du corps, une [Annonce](../composants/annonce.md) après une action, une [Confirmation](../composants/confirmation.md) avant une action destructrice.

### Dans l'app

L'app n'a pas de Table (voir sa Fiche) : la liste est une colonne de lignes, filtrée par la Bande de chiffres ou par des [Puces de filtre](../composants/puces-de-filtre.md) ; la fiche est un écran poussé, son retour dans le chrome de l'Enveloppe, son identité en haut et ses [Onglets](../composants/onglets.md) dessous. Une fiche en Panneau y est aussi un écran poussé, dans le même ordre de Blocs.

## Disposition

### La liste

- De haut en bas : l'En-tête de page, la Bande de chiffres, la Barre de filtres, la Table et sa Pagination, avec l'écart de `space-24` de l'Enveloppe entre ces blocs.
- La Table prend toute la largeur du contenu. Quand sa zone devient étroite, elle passe elle-même en liste, par une requête de conteneur (voir la Fiche de la [Table](../composants/table.md)) : chaque ligne devient un élément, la cellule d'identité en titre, et **la colonne d'action passe en tête de chaque élément**, à droite du titre, sur la même ligne, pour rester à portée sans parcourir l'élément. Elle ne devient jamais une grille de Cartes (`card-kit`).
- La Bande de chiffres garde tous ses chiffres visibles en largeur étroite (voir sa Fiche) ; la Barre de filtres empile ses contrôles.

### La fiche

- **Grand écran** : sous l'En-tête de page, deux colonnes alignées en haut : la colonne d'identité, étroite, 320 px (arbitrage de Victor, #24 ; de quoi tenir une Liste de définitions sans couper ses libellés), et la colonne de travail dans le reste, avec un écart de `space-24`. Les Cartes de la colonne d'identité s'empilent avec un écart de `space-16`.
- **Téléphone** (sous le point de rupture large de l'[Enveloppe](enveloppe.md)) : une seule colonne. L'ordre du code ne change pas : l'en-tête, puis la colonne d'identité, puis la colonne de travail. Pour que ce qui est à faire reste dans le premier écran, chaque Carte de la colonne d'identité devient une [Section repliable](../composants/section-repliable.md) fermée, son Titre de section pour résumé (arbitrage de Victor, #24 ; des Sections repliables gardent le même ordre de lecture à toutes les largeurs). Les actions de l'en-tête passent sous le nom, à la ligne.

### La fiche en Panneau

- **Au-dessus de 1280 px de fenêtre** (le point de rupture du [Panneau](../composants/panneau.md)) : la liste à gauche, le Panneau de 560 px à droite, avec un écart de `space-24`. La Table, resserrée, passe en liste par sa requête de conteneur. Dans le Panneau, les Cartes s'empilent avec un écart de `space-16`, sur le corps en `background`.
- **En dessous** : le Panneau devient une page plein écran à la même adresse, avec le Lien « Revenir à la liste » en tête. L'ordre des Blocs ne change pas, et l'information principale reste dans le premier écran.

## Comportement

- **Ouvrir une fiche** : le Lien du nom mène à la page de la fiche, ou l'ouvre dans le Panneau ; la ligne entière n'est pas une cible (voir la Fiche de la Table). Dans le Panneau, un autre Lien de la liste remplace la fiche sans fermer le Panneau, et Échap ou Fermer rend le focus à la ligne (voir la Fiche du [Panneau](../composants/panneau.md)). Dans l'app, toucher la ligne pousse l'écran de la fiche.
- **Filtrer** : presser une Boîte de chiffres filtre la Table sur sa valeur, en presser une autre déplace le filtre, presser la Boîte pressée le retire ; les chiffres de la Bande suivent les autres filtres (voir sa Fiche). Chercher ou choisir dans la Barre de filtres met la Table à jour sur place. Tout filtre ramène la Pagination à la première page.
- **Adresse** : le tri, les filtres et la page vivent dans l'URL de la liste, l'onglet ouvert dans celle de la fiche, et la fiche en Panneau dans celle de la liste (`?tache=<id>`) : un rechargement, un lien partagé ou un retour arrière les garde (méthode de Katalyx). « Revenir à la liste » ramène à la liste telle qu'on l'a quittée.
- **Passer au suivant** : « Passer au Club suivant » ouvre la fiche suivante dans l'ordre et sous les filtres de la liste d'où l'on vient.
- **Résultat** : après un tri ou un filtre, une région `role="status"` hors de la Table dit le résultat (« 6 Clubs ») ; le focus reste sur le contrôle pressé. Après un changement de page, le focus et l'annonce suivent la règle de la [Pagination](../composants/pagination.md).
- **Chargement** : des Squelettes de la hauteur d'une ligne à la place des lignes, la Bande et la Barre de filtres gardant leur place ; la fiche montre ses Squelettes dans chaque colonne. Rien n'apparaît en fondu (`fade-in-on-entry`).
- **Vide** : sans fiche du tout, l'État vide dit ce qui manque et porte l'action qui le remplit (« Aucun Club suivi pour l'instant. » et « Ajouter un Club ») ; sous des filtres, il dit qu'aucune fiche ne leur correspond et porte « Effacer les filtres » (`empty-state-message`).
- **Erreur** : une liste qui ne se charge pas montre un Avis d'erreur au-dessus de la Table, qui dit ce qui s'est passé puis quoi faire (`error-message`), jamais une Table vide ni une Bande à zéro.
- **Après une action** : une action de la fiche qui réussit le dit par une Annonce, après la réponse du serveur (`fake-success`) ; la fiche se met à jour sur place, sans recharger la page ni perdre l'onglet ouvert.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 5.4, 5.6, 5.7, 6.1, 7.1, 7.3, 7.5, 9.1, 10.11, 11.9, 12.8.

- **Titres** : la liste a pour `h1` le nom de la liste ; la fiche a pour `h1` le nom de la fiche ; chaque Titre de section de la fiche est un `h2`, et les titres ne sautent pas de niveau (`heading-levels`). Dans le Panneau, à côté de la liste, le nom de la fiche est un `h2` et ses Titres de section des `h3` ; quand le Panneau devient une page, `h1` et `h2`. Les onglets ne sont pas des titres : leurs panneaux sont nommés par leur onglet.
- **Table** : nommée par sa légende (masquée quand l'En-tête de page la dit déjà), ses en-têtes de colonne déclarés, la cellule d'identité en en-tête de ligne, le tri dit par `aria-sort` ; en liste, sa sémantique de table reste lue (voir sa Fiche).
- **Filtres** : la Bande est un groupe nommé (« Filtrer par Étape ») de boutons `aria-pressed` ; le résultat est annoncé par la région `role="status"` de la liste (RGAA 7.5), pas par la Bande.
- **Liens** : le nom d'une fiche est un Lien explicite par lui-même ; « Revenir à la liste des Clubs » nomme sa destination. Un Bouton répété sur chaque ligne (« Marquer comme faite ») est relié au nom de sa ligne par `aria-describedby`, pour qu'on sache laquelle il traite (RGAA 11.9).
- **Ordre du focus** : la liste : l'action de l'En-tête de page, les Boîtes de la Bande, la Barre de filtres, les boutons de tri, puis ligne après ligne le Lien du nom et la colonne d'action, enfin la Pagination. La fiche : le Lien de retour, les actions de l'en-tête, la colonne d'identité, puis la liste d'onglets et le panneau ouvert. La fiche en Panneau : le titre, qui reçoit le focus à l'ouverture, le bouton Fermer, les actions de l'en-tête, puis les Cartes dans l'ordre des Blocs. L'ordre est le même sur téléphone, parce que la disposition ne change pas l'ordre du code.
- **Couleur** : un Statut dit son état par son libellé et son icône, jamais par sa couleur seule (`meaning-by-color-alone`).

## Exemple

L'exemple est décrit ici ; la Fiche passera Spécifiée avec sa Planche, sous l'identité Webisport et sur téléphone.

**Les Clubs de Webigestion, sous l'identité Webisport** (données fictives, avec la Mention de démonstration de l'Enveloppe) :

- l'En-tête de page « Clubs » et son Bouton principal « Ajouter un Club » ;
- la Bande de chiffres « Filtrer par Étape » : « 6 À contacter », « 3 Contacté », « 2 Rendez-vous », « 2 Proposition », « 1 Signé », « 1 Actif », « 1 Perdu », « 0 Parti » ; pressée, « Contacté » passe en aplat de chrome bleu ;
- la Barre de filtres : « Rechercher un Club », les Listes de choix « Référent » et « Sport » ;
- la Table, triée par échéance : « A.S. Port-Lavande » en Lien avec sa commune dessous, l'Étape « Proposition » en Étiquette, l'échéance « En retard de 4 jours » en Statut d'erreur avec son icône, la prochaine action, l'Équipier référent, les licenciés en Fjalla One `tnum`, un Compteur de Brouillons ; sur téléphone, chaque Club devient un élément, son nom en titre et son Menu d'actions sur la même ligne, à droite.

**La fiche du FC Exemple** : le Lien « Revenir à la liste des Clubs » ; les initiales « FE » sur le chrome de son Thème résolu (le seul endroit où ses couleurs entrent dans Webigestion, Fondation Écusson), « FC Exemple » en `h1`, l'Étiquette « Rendez-vous » ; les actions « Passer au Club suivant » et les Menus « Lancer un Agent » et « Changer l'Étape ». À gauche, les Cartes « Interlocuteurs », « Identité » ; à droite, la Carte « Prochaine action » avec le Portrait « Fa » de l'Équipier, puis les Onglets « Échanges », « Brouillons » (avec un Compteur « 3 »), « Jalons », « Journal », ce dernier en Fil daté.

**La fiche en Panneau d'une Tâche de Webigestion, sous l'identité Webisport** (données fictives) : l'onglet Tâches du Chantier « Convocations du FC Exemple », sa Table resserrée à gauche, la ligne « Écrire le gabarit des Convocations » marquée comme courante. À droite, le Panneau :

- l'en-tête : « Écrire le gabarit des Convocations » en `h2`, le bouton « Fermer le panneau » ; le Statut « En cours » ; le Portrait « Ca » et « Camille, responsable, échéance le 12 janvier » ; les actions « Prendre la Tâche » (Bouton principal), « Confier à un Agent » (Bouton secondaire) et le Menu « Modifier », « Écarter », « Supprimer » ;
- la Carte Mise en avant « Description » : trois paragraphes qui disent ce qu'il faut écrire et pour qui ;
- la Carte « Blocages », à deux colonnes : « Bloquée par » (« Choisir les champs d'une Convocation », faite) et « Débloque » (« Envoyer la première Convocation ») ;
- la Carte « Commentaires et journal », en dernier : le Champ « Ajouter un commentaire », puis le Fil daté, du plus récent au plus ancien.

Sous 1280 px de fenêtre, la même fiche devient une page, le Lien « Revenir à la liste des Tâches » en tête, dans le même ordre.

**Les licenciés du tableau de bord du FC Exemple, sous « Jaune et bleu nuit »** : la même forme, la Bande de chiffres par Statut de licence, la Boîte pressée en aplat bleu nuit ; la fiche d'un licencié, son Portrait et son nom à gauche avec sa Liste de définitions, ses onglets à droite.

## À faire / À éviter

- **À faire** · Reflex · relecture `key-figures-band` : une seule Bande de chiffres au-dessus de la liste, qui la filtre.
- **À faire** · Reflex · relecture : mettre la colonne d'action en tête de chaque élément quand la Table passe en liste.
- **À faire** · Floor · relecture `colored-text-role` : le nom d'une fiche en Lien `colored-text`, jamais en Bouton ni à l'accent.
- **À faire** · Reflex · relecture `aligned-figures` : les nombres d'une colonne en Fjalla One `tnum`.
- **À éviter** · Reflex · relecture `card-kit` : une grille de Cartes égales à la place de la Table, sur ordinateur comme sur téléphone.
- **À éviter** · Reflex · relecture `card-kit` : une Carte posée dans une Carte de la colonne d'identité.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : une échéance en retard dite par la seule couleur de sa ligne.
- **À éviter** · Reflex · relecture : la fiche dans une fenêtre par-dessus la liste, sans adresse propre.
- **À faire** · Reflex · relecture `one-main-information` : dans la fiche en Panneau, l'information principale en tête du corps, dans la Carte Mise en avant.
- **À éviter** · Finish · relecture `block-order` : les blocages ou le journal avant l'information principale de la fiche.
- **À éviter** · Reflex · relecture `block-opens-with-heading` : des Blocs de fiche titrés en gras au corps de texte (« Description » en 14 px semi-gras) au lieu d'un Titre de section.
- **À éviter** · Reflex · relecture : une fiche à identité et à Onglets dans un Panneau ; elle prend sa page.
