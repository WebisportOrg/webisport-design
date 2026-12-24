---
nom: Accueil
statut: Spécifiée
theme: [chrome, dérivé]
resume: Le premier écran d'un Outil, qui dit où en est le club en un regard : ce qui presse, les chiffres clés en couleurs, puis des Cartes remplies de vraies informations.
---

# Accueil

## Problème et usage

L'Accueil est l'écran qu'on ouvre plusieurs fois par jour, et le premier que voit un dirigeant en démonstration. Il répond à trois questions, dans l'ordre : **qu'est-ce qui presse, où en est-on, que se passe-t-il ?** Il est clair, coloré et rempli de vraies informations, jamais d'encarts décoratifs (ADR 0016, #63).

C'est un écran d'ensemble : il n'a pas d'information principale marquée (`one-main-information` l'en dispense). Ce qui presse passe en tête, et les chiffres clés restent égaux.

Il s'applique au tableau de bord d'un Club d'abord, et à tout Outil qui ouvre sur une vue d'ensemble. Il ne s'applique pas :

- à une liste qu'on traite, comme « Ma journée » de Webigestion ;
- à la liste d'une section, qui prend [Liste et sa fiche](liste-et-sa-fiche.md) ;
- à une page de statistiques qu'on explore, faite de graphiques et de filtres.

Un Modèle n'a jamais de code dans un paquet (ADR 0012) : le choix des chiffres et des Cartes, et leurs données, restent au Support.

## Composition

Dans l'[Enveloppe](enveloppe.md), de haut en bas :

1. **L'[En-tête de page](../composants/en-tete-de-page.md)** : le nom de l'écran (`h1`), une ligne qui dit la saison, et une ou deux actions fréquentes, dont une seule principale (« Ajouter un licencié »).
2. **L'alerte**, facultative : un [Avis](../composants/avis.md) d'attention ou d'erreur, qui dit le blocage le plus gênant, sa conséquence et l'action qui le lève (« 4 matchs à venir n'ont pas d'équipe », « Rattacher les équipes »). Un seul, le plus grave ; les autres restent dans leur section. Rien ne presse : pas d'alerte, pas de « Tout va bien ».
3. **Les chiffres clés** : une [Bande de chiffres](../composants/bande-de-chiffres.md) d'accès, de quatre à six [Cartes de chiffres](../composants/carte-de-chiffres.md), chacune à la couleur de son sujet, qui ouvre la page de ce qu'elle compte.
4. **Les Blocs** : des [Cartes](../composants/carte.md), chacune ouverte par un [Titre de section](../composants/titre-de-section.md), avec au besoin un [Lien](../composants/lien.md) vers la page entière (« Voir les paiements »).

<!-- exemple accueil:tableau-de-bord -->

Une Carte répond à une question et prend la forme qui y répond :

| Question | Contenu de la Carte |
|---|---|
| Où en est-on ? | des [Barres de progression](../composants/barre-de-progression.md) : le recouvrement des cotisations, les étapes du parcours d'inscription |
| Comment cela se partage-t-il ? | des anneaux avec leur nom et leur montant, ou un graphique selon la Fondation [Graphiques](../fondations/graphiques.md) |
| Qui faut-il relancer ? | une courte liste : le [Portrait](../composants/portrait.md), le nom, un montant, un [Statut](../composants/statut.md) |
| Que s'est-il passé ? | une [Table](../composants/table.md) courte, cinq lignes au plus, sans tri ni Pagination |

**Aucune Carte sans information** : une Carte dont le sujet n'existe pas dans le Club (la boutique fermée) ne s'affiche pas, et ses voisines prennent la place. Une Carte dont la liste est vide, mais dont le sujet compte, dit son vide en une phrase (« Aucun chèque à remettre. »). De trois à six Cartes suffisent.

**Un Club qui commence** n'a encore ni licencié ni paiement : la Bande et les Cartes laissent la place à un seul [État vide](../composants/etat-vide.md), avec la première action (« Ajouter un licencié »).

<!-- exemple accueil:club-qui-commence -->

## Disposition

- **Ordre des Blocs** : ce qui se traite d'abord, puis où l'on en est, puis ce qui s'est passé. Il est le même à toutes les largeurs.
- **Écarts** : `space-24` entre les parties et entre les Cartes ; `space-16` entre les Cartes de chiffres ; dans l'app, `space-16` partout.
- **Grand écran** (au-dessus du point de rupture large de l'Enveloppe, 1024 px) : la Bande, dont la rangée passe à la ligne selon la place (Fiche [Bande de chiffres](../composants/bande-de-chiffres.md)), puis les Cartes en rangées de deux ou de trois. Une Table prend toute la largeur, en dernier. Les Cartes d'une même rangée ont la même hauteur, leur contenu en haut.
- **Téléphone** : une seule colonne de Cartes, la Bande selon la même règle, les actions de l'en-tête sous le titre. L'alerte et les chiffres clés tiennent dans le premier écran autant que possible.
- **App** : la même composition sous le grand chrome de l'Enveloppe, qui porte le titre ; pas d'En-tête de page ni de Table, que remplacent des lignes.

<!-- exemple accueil:telephone -->

<!-- exemple accueil:app -->

## Comportement

- **Rien ne se met en scène** : ni Cartes en cascade, ni chiffres qui défilent, ni barres ou anneaux qui se remplissent (`fade-in-on-entry`). L'effet plaît une fois, et l'Accueil s'ouvre plusieurs fois par jour.
- **Chargement** : la coquille et les titres sont là tout de suite ; des [Squelettes](../composants/squelette.md) tiennent la place des chiffres et des lignes, à leur taille. Une partie lente ne retient pas les autres.
- **Erreur** : une Carte qui ne se charge pas le dit chez elle, avec « Réessayer » ; les autres restent. Si les chiffres clés échouent, un Avis d'erreur prend la place de la Bande. Jamais un « 0 » à la place d'un chiffre inconnu.
- **Droits** : une personne ne voit que les chiffres et les Cartes de ce qu'elle a le droit d'ouvrir ; un éducateur ne voit pas l'argent.
- **Saison** : tous les chiffres portent sur la même saison, dite dans l'en-tête ; une exception s'écrit dans son détail.

<!-- exemple accueil:chargement -->

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 6.1, 7.5, 9.1, 9.3, 10.11, 12.6, 12.8.

- **Titres** : l'En-tête de page porte le `h1`, chaque Carte ouvre par un `h2`. La Bande est une liste nommée (« Chiffres de la saison »).
- **Liens** : « Tout voir » répété sur plusieurs Cartes se complète pour le lecteur d'écran par le titre de sa Carte (« Tout voir : Derniers paiements »).
- **Ordre du focus** : les actions de l'en-tête, celle de l'alerte, les Cartes de chiffres, puis les Cartes dans l'ordre de lecture.
- **Couleur** : chaque couleur est doublée d'un mot, le libellé d'une Carte de chiffres ou d'un Statut (`meaning-by-color-alone`).
- **Agrandissement** : à 200 %, les Cartes passent en une colonne avant tout défilement horizontal, et la Bande suit sa règle.

## Exemple

**Le tableau de bord du FC Exemple, sous « Jaune et bleu nuit »** (Club, personnes et montants fictifs) :

- **L'en-tête** : « Tableau de bord », « Inscriptions et cotisations, saison 2026-2027 » ; « Importer Footclub » en Bouton secondaire, « Ajouter un licencié » en Bouton principal.
- **L'alerte**, à l'orange : « 4 matchs à venir n'ont pas d'équipe. Les éducateurs ne peuvent pas convoquer tant que leur Épreuve n'est pas rattachée. », et le Bouton « Rattacher les équipes ».
- **Les chiffres clés**, chacun avec « Voir » : « 70 Licenciés » à la couleur du Club, « 70 Comptes app » en violet, « 1 Dossier refusé » en rose, « 10 400 € Encaissé » en vert, « 100 € Programmé » en cyan, « 3 240 € Reste à encaisser » en orange.
- **Première rangée**, deux Cartes : « Recouvrement des cotisations », une Barre de progression verte à 76 % et sa Liste de définitions ; « Parcours d'inscription », cinq Barres à la couleur du Club, de « Comptes créés » à « Cotisations payées ».
- **Deuxième rangée**, trois Cartes : « Chèques à remettre », deux lignes et leurs Statuts « En retard » et « Programmée » ; « Modes de paiement », l'anneau « 91 % » de l'app en violet et ceux du chèque et des autres modes à la couleur du Club ; « Restent à payer », quatre personnes et leur montant.
- **En dernier**, « Derniers paiements », une Table de cinq lignes et le Lien « Tout voir ».

## À faire / À éviter

- **À faire** · Reflex · relecture `key-figures-band` : quatre à six chiffres clés dans une seule Bande, chacun une vraie information.
- **À éviter** · Reflex · relecture `key-figures-band` : une Carte de boutique à « 0 € » dans un Club sans boutique.
- **À faire** · Floor · relecture `one-color-one-subject` : l'encaissé en vert dans la Bande, dans la barre et dans les Statuts de la page.
- **À faire** · Reflex · relecture : une seule alerte en tête, avec l'action qui la lève.
- **À éviter** · Reflex · relecture `one-main-information` : grossir ou colorer un chiffre clé pour créer un point focal.
- **À éviter** · Reflex · relecture `card-kit` : une rangée de raccourcis en Cartes, une icône au-dessus d'un titre ; la Barre latérale y mène déjà.
- **À éviter** · Floor · relecture `nothing-invented` : une tendance ou un conseil que les données du Club ne donnent pas.
- **À éviter** · Reflex · relecture `fade-in-on-entry` : une entrée animée, même courte.
