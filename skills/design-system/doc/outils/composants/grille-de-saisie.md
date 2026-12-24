---
nom: Grille de saisie
statut: Spécifiée
identifiant: [EditableGrid]
plateformes: [php, react]
theme: [dérivé]
resume: Une table dont on saisit les cellules et à laquelle on ajoute ou retire des lignes, qui passe en blocs empilés quand la place manque.
---

# Grille de saisie

## Usage

La Grille de saisie fait saisir plusieurs éléments de même forme d'un coup, une ligne par élément : la grille des cotisations d'un Club sur le Portail Club de Webigestion (catégorie, années de naissance, tarif, paiement en une, trois ou quatre fois), ses groupes (nom, catégorie, entraîneur). Elle est née du Portail Club (#30), qui la demande utilisable à 390 px.

- **Lire ou comparer** des fiches, sans les saisir, est une [Table](table.md). La Grille de saisie n'a ni tri, ni filtre, ni pagination.
- **Un seul élément** se saisit par des [Champs](champ.md) dans un [Formulaire en sections](../modeles/formulaire-en-sections.md).
- **Plus de six colonnes**, ou une cellule qui demande un texte long, ne tiennent pas dans une ligne : chaque élément devient une section d'un Formulaire en sections, ou s'ouvre dans une [Fenêtre](fenetre.md).
- **Plus d'une trentaine de lignes** se gèrent en liste ([Liste et sa fiche](../modeles/liste-et-sa-fiche.md)), pas dans une grille.

## Anatomie

1. **Légende** : le nom de la grille (« Grille des cotisations, saison 2026-2027 »), qui la nomme pour le lecteur d'écran ; masquée quand le Titre de section au-dessus la dit déjà.
2. **En-tête** : le libellé de chaque colonne (« Catégorie », « Années de naissance », « Tarif (€) », « Paiement en »), en `text-muted`, `font-size-label`, sur un filet `line-strong`. Une colonne obligatoire le dit par sa légende commune (voir Rédaction), pas par une étoile.
3. **Lignes** : une par élément, séparées d'un filet `line`. Chaque cellule porte un [Champ](champ.md) ou une [Liste de choix](liste-de-choix.md) à la hauteur `control-height-compact`, sans libellé visible : l'en-tête de sa colonne le nomme.
4. **Retrait de ligne** : en bout de ligne, un [Bouton](bouton.md) d'icône seule `delete`, discret (en `colored-text`, Fiche Bouton), nommé par la ligne (« Retirer la ligne U11 – U13 »).
5. **Ajout** : sous la grille, un Bouton secondaire « Ajouter une ligne », précédé de l'icône `add`.
6. **Erreurs** : l'erreur d'une cellule se pose sous son Champ, comme celle d'un Champ ; un [Avis](avis.md) en tête du formulaire résume les erreurs de la grille à l'envoi.

La grille se pose dans une [Carte](carte.md), ou dans une section d'un Formulaire en sections, sur toute sa largeur.

<!-- exemple grille-de-saisie:grille -->

## Variantes

Une seule variante. Ce qui change d'une grille à l'autre est la liste des colonnes, que fixe le Support : le type de chaque cellule (texte, nombre, date, choix), sa largeur relative et son caractère obligatoire. Une grille peut fixer un nombre de lignes au moins (une ligne vide au départ, jamais zéro) et au plus ; arrivée au plus, « Ajouter une ligne » est désactivé, et l'aide dit pourquoi (« 12 catégories au plus »).

<!-- exemple grille-de-saisie:maximum -->

## États

| État | Ce qui change |
|---|---|
| Repos | les Champs au repos ; le Bouton de retrait discret, en `colored-text` |
| Survol d'une ligne | rien : la ligne n'est pas une cible, seuls ses Champs le sont |
| Focus | l'anneau `focus` du Champ ou du Bouton qui a le focus (Fiche [Champ](champ.md)) |
| Cellule en erreur | le Champ en erreur, son message dessous, `aria-invalid="true"` |
| Ligne ajoutée | la nouvelle ligne, vide, sous la dernière ; le focus dans sa première cellule |
| Dernière ligne | le Bouton de retrait reste actif ; retirer la seule ligne la vide au lieu de l'ôter |
| Désactivé (formulaire envoyé, en lecture) | la grille se lit comme une [Table](table.md) : les valeurs en texte, sans Champs, sans Boutons |

<!-- exemple grille-de-saisie:erreur -->

<!-- exemple grille-de-saisie:lecture -->

## Comportement

- **Saisie** : chaque cellule se saisit comme son Champ ; la grille n'ajoute aucune navigation au clavier propre (pas de grille ARIA aux flèches) : Tab passe d'une cellule à la suivante, ligne après ligne, comme dans un formulaire. Les flèches restent aux Champs (curseur, Liste de choix).
- **Ajouter** : « Ajouter une ligne » ajoute une ligne vide à la fin et y met le focus. Une région `role="status"` dit « Ligne 5 ajoutée ».
- **Retirer** : le Bouton de retrait ôte la ligne sans Confirmation, et une [Annonce](annonce.md) le dit et propose « Annuler » pendant sa durée ; c'est elle qui l'annonce au lecteur d'écran, pas la région `status` de la grille. Le focus passe au Bouton de retrait de la ligne suivante, ou de la précédente pour la dernière. Retirer la seule ligne la vide sans l'ôter, et le focus va à sa première cellule.
- **Enregistrer** : la grille n'enregistre rien seule ; elle suit l'enregistrement de son formulaire (au fil de la saisie dans un [Formulaire en sections](../modeles/formulaire-en-sections.md), à la sortie de chaque cellule modifiée).
- **Validation** : celle du Champ : à l'envoi, ou à la sortie d'une cellule déjà remplie, jamais pendant la première frappe. Une ligne entièrement vide n'est pas une erreur : elle est ignorée à l'envoi.
- **Largeur étroite** : quand le conteneur passe sous 640 px (requête de conteneur, comme la [Table](table.md)), chaque ligne devient un bloc empilé : ses Champs l'un sous l'autre, chacun avec son libellé visible (celui de sa colonne), le Bouton de retrait en tête du bloc, à droite de la valeur de la première cellule ; les blocs se séparent d'un filet `line` et d'un écart de `space-16`. Jamais de défilement horizontal, à 390 px comme à 200 % du texte.
- **Mouvement** : une ligne ajoutée ou retirée paraît ou disparaît sans animation (`fade-in-on-entry`).

<!-- exemple grille-de-saisie:etroite -->

## Rédaction

- **Règle** · Reflex · relecture : l'en-tête d'une colonne nomme la donnée, avec son unité entre parenthèses (« Tarif (€) »), jamais une consigne (« Saisissez le tarif »).
- **Règle** · Reflex · relecture `button-label` : « Ajouter une ligne », ou « Ajouter une catégorie » quand la ligne a un nom métier.
- **Règle** · Reflex · relecture : le Bouton de retrait est nommé par la valeur de la première cellule de sa ligne (« Retirer la ligne U11 – U13 »), ou par son rang si elle est vide (« Retirer la ligne 4 »).
- **Règle** · Reflex · relecture `error-message` : l'erreur d'une cellule dit ce qui manque et dans quelle ligne, dans l'Avis qui résume (« Seniors : le tarif manque. »).
- **Règle** · Reflex · relecture : une légende sous la grille dit ce qui est obligatoire (« Toutes les colonnes sont obligatoires ») plutôt qu'une étoile par en-tête.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 5.4, 5.6, 5.7, 7.1, 7.5, 10.7, 10.11, 11.1, 11.2, 11.10, 12.8.

- **Structure** : un `<table>` nommé par sa `<caption>` (légende), ses en-têtes `<th scope="col">` ; chaque Champ d'une cellule est nommé par l'en-tête de sa colonne et la valeur de la première cellule de sa ligne (`aria-labelledby`, « Tarif (€), U11 – U13 »), ou son rang quand elle est vide. La grille n'emploie pas le rôle `grid` d'ARIA : ses cellules sont des contrôles de formulaire, atteints par Tab.
- **Largeur étroite** : en blocs empilés, la sémantique de table reste lue ; les libellés visibles de chaque Champ sont masqués aux technologies d'assistance pour ne pas doubler le nom (`aria-hidden="true"`).
- **Résultat** : l'ajout d'une ligne est annoncé dans la région `role="status"` de la grille, son retrait par l'Annonce qui propose « Annuler » (RGAA 7.5) ; jamais les deux.
- **Ordre du focus** : ligne après ligne, les cellules de gauche à droite puis le Bouton de retrait ; enfin « Ajouter une ligne ».
- **Erreur** : chaque Champ en erreur porte `aria-invalid="true"` et son message par `aria-describedby` ; l'Avis de résumé lie chaque erreur à son Champ.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passe d'une cellule à l'autre, ligne après ligne, puis aux Boutons |
| Entrée, Espace | sur un Bouton, ajoute ou retire une ligne |

<!-- jetons:debut grille-de-saisie-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text-muted` | en-tête | `surface` | 4,5:1 | 6,19:1 | oui |
| `colored-text` | repos, Bouton de retrait | `surface` | 3:1 | 7,98:1 | oui |
| `text` | lecture, valeurs | `surface` | 4,5:1 | 17,33:1 | oui |
| `error` | cellule en erreur, message | `surface` | 4,5:1 | 8,11:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les contrastes des Champs, des Listes de choix et des Boutons sont dans leurs Fiches. Les filets `line` et `line-strong` sont décoratifs : une ligne se lit par ses Champs, et les filets ne portent aucune information.

## À faire / À éviter

- **À faire** · Reflex · relecture : passer chaque ligne en bloc empilé, libellés visibles, sous 640 px de conteneur.
- **À éviter** · Floor · relecture `text-scaling-blocked` : une grille qui défile à l'horizontale sur téléphone ou à 200 % du texte.
- **À faire** · Floor · lint `icon-button-without-name` : nommer chaque Bouton de retrait par sa ligne.
- **À éviter** · Reflex · relecture : un Champ de cellule sans nom accessible, ou nommé par sa seule colonne quand la grille a plusieurs lignes.
- **À faire** · Reflex · relecture : une ligne vide au départ, prête à saisir.
- **À éviter** · Reflex · relecture `card-kit` : une Carte par ligne, à la place des lignes de la grille.

## Jetons consommés

<!-- jetons:debut grille-de-saisie-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond de la grille et des lignes |
| `line` | `#dde2e7` | le filet sous chaque ligne, entre deux blocs |
| `line-strong` | `#b9c2cc` | le filet sous l'en-tête |
| `text` | `#15191e` | les valeurs en lecture |
| `text-muted` | `#56616e` | l'en-tête |
| `colored-text` | `#004aad` | le Bouton de retrait |
| `error` | `#96184f` | le message d'une cellule en erreur |
| `font-text` | `"DM Sans", sans-serif` | l'en-tête et les valeurs |
| `font-size-label` | 13 px | l'en-tête |
| `line-height-label` | 16 px | l'en-tête |
| `font-size-table` | 14 px | les valeurs en lecture |
| `line-height-table` | 20 px | les valeurs en lecture |
| `control-height-compact` | 32 px | la hauteur des Champs d'une cellule |
| `space-8` | 8 px | le retrait vertical d'une cellule ; l'écart entre deux colonnes |
| `space-12` | 12 px | le retrait horizontal d'une cellule ; l'écart sous la grille, avant « Ajouter une ligne » |
| `space-16` | 16 px | l'écart entre deux blocs empilés |
| `target-pointer` | 24 px | la cible du Bouton de retrait |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| PHP | `.ws-editable-grid` | le plugin : le rendu dans `include/dashboard/components/`, la feuille du tableau de bord pour les styles et la requête de conteneur | `<table>` natif et ses Champs (`.ws-text-field`, `.ws-select`) |
| React | `<EditableGrid caption="Grille des cotisations" columns={columns} rows={rows} onRowsChange={…} />` | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) | `<table>` natif et les Champs de Webigestion, la requête de conteneur en CSS (`container-type: inline-size`) ; aucune primitive de Base UI (ADR 0013) |
