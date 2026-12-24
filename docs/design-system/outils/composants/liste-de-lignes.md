---
nom: Liste de lignes
statut: Spécifiée
identifiant: [LineList]
plateformes: [react]
theme: [dérivé]
resume: Une liste de lignes courtes de texte libre, qu'on ajoute par un Champ au pied et qu'on retire une à une, chaque geste enregistré pour sa seule ligne ; les gestes passent sous le texte en colonne étroite.
---

# Liste de lignes

## Usage

La Liste de lignes tient des lignes courtes de texte libre, que l'équipe ajoute et retire une à une : les listes « Pas encore précisé » et « Hors du Chantier » de l'Aperçu d'un Chantier de Webigestion (#36). Chaque ligne est une phrase ; elle peut porter une mention (la Tâche Écartée qui y a conduit) et un ou deux gestes (« En faire une Tâche », « Retirer »). Elle n'est employée que par Webigestion<!-- provenance:debut --> : elle entre en P1 par l'amendement de l'ADR 0012<!-- provenance:fin -->.

- **Des éléments de plusieurs champs** (une catégorie, un tarif) se saisissent dans une [Grille de saisie](grille-de-saisie.md), qui suit l'enregistrement de son formulaire ; la Liste de lignes enregistre chaque geste seul.
- **Un texte long** ou mis en forme est un [Champ](champ.md) de texte long, ou une [Saisie de texte mis en forme](saisie-de-texte-mis-en-forme.md).
- **Des éléments qui ont un état, un responsable ou une échéance** sont des fiches, dans une [Table](table.md) : une Tâche n'est pas une ligne.
- **Lire** une liste sans pouvoir la changer est la variante Lecture.
- Une ligne ne se modifie pas sur place (arbitrage de Victor, #36) : pour la corriger, on la retire puis on l'ajoute de nouveau. Ainsi chaque geste vaut pour une seule ligne, et deux personnes ne s'écrasent jamais un texte.

## Anatomie

La Liste de lignes se pose dans une [Carte](carte.md), sous un [Titre de section](titre-de-section.md) qui la nomme (« Hors du Chantier »).

1. **Liste** : un `<ul>` nommé par le Titre de section, sans puces visibles.
2. **Ligne** : son texte, en `text`, DM Sans `font-size-body-dense` et `line-height-body-dense` ; retrait vertical de `space-16` ; un filet `line` de 1 px sépare deux lignes.
3. **Mention** (facultative) : à la suite du texte, entre parenthèses, en `text-muted` (« (Tâche Écartée « Choisir un outil de programmation des posts ») »).
4. **Gestes** : un ou deux [Boutons](bouton.md) discrets compacts, en `colored-text`, chacun avec son icône et son libellé visible (`add_task` « En faire une Tâche », `close` « Retirer »), à droite du texte, alignés en haut, à `space-16` du texte et à `space-8` l'un de l'autre.
5. **Ajout** : au pied de la liste, à `space-16` sous la dernière ligne, un [Champ](champ.md) de texte court, à libellé visible (« Ajouter une question »), et à sa droite un Bouton secondaire « Ajouter », à la Teinte du Thème, précédé de l'icône `add`. Pas de Fenêtre.
6. **Vide** : une phrase en `text-muted` à la place de la liste, donnée par l'appelant (« Rien d'écarté pour l'instant. »), au-dessus de l'Ajout.

<!-- exemple liste-de-lignes:saisie -->

## Variantes

| Variante | Pour | Ce qui change |
|---|---|---|
| Saisie (défaut) | une personne qui a le droit de changer la liste | les gestes de chaque ligne et l'Ajout au pied |
| Lecture | une personne sans ce droit, une liste close | le texte et la mention seuls, sans gestes ni Ajout |

Le Support fixe les gestes d'une liste : « Retirer » seul, ou « Retirer » et un geste métier (« En faire une Tâche »). Il n'y en a jamais plus de deux.

<!-- exemple liste-de-lignes:lecture -->

**Colonne étroite** : quand le conteneur passe sous 480 px (requête de conteneur), les gestes passent sous le texte, alignés à gauche, à `space-8` de lui ; le texte prend toute la largeur. Le texte n'est jamais écrasé par les gestes. Le Bouton « Ajouter » passe de même sous le Champ.

<!-- exemple liste-de-lignes:etroite -->

## États

| État | Ce qui change |
|---|---|
| Repos | les lignes, leurs gestes discrets en `colored-text` |
| Survol d'une ligne | rien : la ligne n'est pas une cible, seuls ses gestes le sont |
| Focus | l'anneau `focus` du geste, du Champ ou du Bouton qui a le focus |
| Ajout en cours | le Bouton « Ajouter » en cours (Fiche Bouton), le Champ garde sa saisie |
| Ajout échoué | l'erreur du Champ, la saisie gardée |
| Ligne retirée | la ligne ôtée, et une [Annonce](annonce.md) « Ligne retirée » qui propose « Annuler » jusqu'à ce qu'on la ferme |
| Retrait échoué | la ligne reste, et une Annonce au ton erreur dit quoi faire |
| Vide | la phrase de l'appelant, et l'Ajout |
| Lecture | le texte et les mentions, sans gestes |

<!-- exemple liste-de-lignes:etats -->

<!-- exemple liste-de-lignes:refus -->

## Comportement

- **Ajouter** : Entrée dans le Champ, ou le Bouton « Ajouter ». La saisie est rognée de ses espaces ; vide, elle est refusée par l'erreur du Champ (« La ligne est vide : écrivez-la avant de l'ajouter. »). Le Support fixe une longueur maximale, au-delà de laquelle le Champ refuse la saisie par son erreur : une ligne tient en une phrase. La ligne paraît en bas de la liste à la réponse du serveur ; le Champ se vide et garde le focus, pour en ajouter une autre. Une région `role="status"` dit « Ligne ajoutée ».
- **Retirer** : tout de suite, sans [Confirmation](confirmation.md) ; la ligne est ôtée dès la réponse du serveur, sans autre attente. L'Annonce « Ligne retirée » propose « Annuler », et reste jusqu'à ce qu'on la ferme ou qu'on agisse (Fiche Annonce) ; « Annuler » rétablit la ligne avec son identifiant, donc à son rang dans l'ordre d'ajout, et sa mention. Le focus passe au premier geste de la ligne suivante, ou de la précédente pour la dernière ; au Champ d'ajout si la liste est vide.
- **Autre geste** : un geste métier (« En faire une Tâche ») est défini par le Support ; s'il ôte la ligne, il suit les règles du retrait (Annonce, focus).
- **Une ligne par geste** : chaque ajout et chaque retrait est enregistré pour sa seule ligne, désignée par son identifiant ; la liste n'est jamais réécrite en entier. Deux personnes qui ajoutent en même temps gardent toutes deux leur ligne.
- **Ordre** : celui de l'ajout ; une nouvelle ligne arrive en bas. Les lignes ne se réordonnent pas.
- **Changements d'autrui** : les lignes qu'une autre personne, ou un Agent, ajoute ou retire paraissent et disparaissent sans annonce et sans déplacer le focus. Si la ligne qui a le focus est retirée par quelqu'un d'autre, le focus passe à la ligne suivante, comme pour un retrait.
- **Mouvement** : une ligne ajoutée ou retirée paraît ou disparaît sans animation (`fade-in-on-entry`).

## Rédaction

- **Règle** · Reflex · relecture : une ligne est une phrase courte, qui se lit seule : une question pour « Pas encore précisé » (« Faut-il sponsoriser certaines Publications ? »), un constat pour « Hors du Chantier ».
- **Règle** · Reflex · relecture `button-label` : un geste dit un verbe (« Retirer », « En faire une Tâche ») ; son nom accessible ajoute le texte de sa ligne.
- **Règle** · Reflex · relecture : le libellé du Champ d'ajout dit ce qu'on ajoute (« Ajouter une question », « Ajouter ce qui est hors du Chantier »).
- **Règle** · Reflex · relecture `empty-state-message` : la phrase du vide dit ce qui manque (« Rien d'écarté pour l'instant. ») ; l'Ajout, dessous, est l'action qui le remplit.
- **Règle** · Reflex · relecture : la mention nomme d'où vient la ligne, entre parenthèses, sans répéter le texte.

## Accessibilité

**Critères RGAA** (4.1.2) : 7.1, 7.3, 7.5, 9.3, 10.7, 10.11, 11.1, 11.2, 11.9, 11.10, 12.8.

- **Structure** : un `<ul>` nommé par le Titre de section (`aria-labelledby`), une ligne par `<li>` ; le lecteur d'écran annonce le nombre de lignes.
- **Gestes** : des `<button>` natifs ; leur nom accessible commence par le libellé visible et ajoute le texte de la ligne (« Retirer : Faut-il sponsoriser certaines Publications ? »), par `aria-labelledby` sur le libellé et le texte (WCAG 2.5.3). L'icône est décorative.
- **Résultat** : l'ajout est annoncé dans la région `role="status"` de la liste, le retrait par l'Annonce qui propose « Annuler » ; jamais les deux. Les changements d'autrui ne sont pas annoncés.
- **Ordre du focus** : ligne après ligne, les gestes de gauche à droite ; puis le Champ d'ajout et son Bouton.
- **Agrandissement** : à 200 % du texte et à 320 px de large, les gestes passent sous le texte, sans défilement horizontal.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passent d'un geste à l'autre, ligne après ligne, puis au Champ et au Bouton |
| Entrée | dans le Champ, ajoute la ligne |
| Entrée, Espace | sur un geste, l'accomplit |

<!-- jetons:debut liste-de-lignes-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | texte d'une ligne | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | mention, vide | `surface` | 4,5:1 | 6,19:1 | oui |
| `colored-text` | gestes | `surface` | 4,5:1 | 7,98:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `colored-text` sur `surface` est une paire déclarée de la source, vérifiée sur chaque Thème de référence (`contrast-pairs`). Le filet `line` est décoratif. Les contrastes du Champ, des Boutons et de l'Annonce sont dans leurs Fiches. Le passage au lecteur d'écran (NVDA, VoiceOver) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : enregistrer chaque ajout et chaque retrait pour sa seule ligne, jamais la liste entière.
- **À éviter** · Reflex · relecture : modifier une ligne sur place, ou ouvrir une Fenêtre pour en ajouter une.
- **À faire** · Reflex · relecture : passer les gestes sous le texte sous 480 px de conteneur.
- **À éviter** · Floor · relecture `text-scaling-blocked` : un texte écrasé en colonne de quelques mots par ses gestes, ou une liste qui défile à l'horizontale.
- **À éviter** · Floor · relecture `fake-success` : montrer une ligne ajoutée, ou annoncer un retrait, avant la réponse du serveur.
- **À éviter** · Reflex · relecture : déplacer le focus ou annoncer quand une autre personne change la liste.
- **À éviter** · Reflex · relecture `card-kit` : une Carte par ligne, à la place des lignes de la liste.

## Jetons consommés

<!-- jetons:debut liste-de-lignes-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond, dans une Carte |
| `line` | `#dde2e7` | le filet entre deux lignes |
| `text` | `#15191e` | le texte d'une ligne |
| `text-muted` | `#56616e` | la mention, la phrase du vide |
| `colored-text` | `#004aad` | les gestes |
| `font-text` | `"DM Sans", sans-serif` | le texte, la mention |
| `font-size-body-dense` | 14 px | le texte, la mention |
| `line-height-body-dense` | 20 px | le texte, la mention |
| `control-height-compact` | 32 px | la hauteur des gestes |
| `space-8` | 8 px | l'écart entre deux gestes ; entre le texte et les gestes passés dessous |
| `space-16` | 16 px | le retrait vertical d'une ligne ; l'écart entre le texte et les gestes ; au-dessus de l'Ajout |
| `target-pointer` | 24 px | la cible minimale d'un geste |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| React | `<LineList labelledBy="hors-du-chantier" lines={lignes} actions={['remove']} addLabel="Ajouter ce qui est hors du Chantier" emptyText="Rien d'écarté pour l'instant." onAdd={…} onRemove={(id) => …} />` | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) | `<ul>` natif, les Boutons et le Champ de Webigestion, la requête de conteneur en CSS (`container-type: inline-size`) ; aucune primitive de Base UI (ADR 0013) ; chaque geste est une écriture de sa seule ligne |
