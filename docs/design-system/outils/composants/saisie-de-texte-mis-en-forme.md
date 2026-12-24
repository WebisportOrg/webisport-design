---
nom: Saisie de texte mis en forme
statut: Spécifiée
identifiant: [RichTextField]
plateformes: [php, react]
theme: [dérivé]
resume: Un texte long mis en forme légèrement (titres, listes, gras, liens), saisi en Markdown avec son aperçu, ou à l'écran et enregistré en HTML dans le tableau de bord, puis rendu en lecture aux styles de la Gamme.
---

# Saisie de texte mis en forme

## Usage

La Saisie de texte mis en forme fait écrire un document court, mis en forme sans plus : les Pages d'un Chantier de Webigestion (brief, ligne éditoriale, trame), que l'équipe écrit et que les Agents lisent avant d'écrire (#34) ; dans le tableau de bord, le contenu d'un projet, d'un partenaire, d'un article ou d'un produit, et le texte d'un E-mail du club.

Elle a deux formes, que le lecteur du texte départage, jamais le goût de l'écran :

| Forme | Quand la prendre | Ce qu'on voit en écrivant | Ce qui s'enregistre |
|---|---|---|---|
| **Markdown** | des Agents lisent le texte, ou il se compare d'une version à l'autre : Webigestion | la syntaxe, et son aperçu à côté | du Markdown restreint |
| **Visuelle** | le contenu est du HTML, qu'un site ou une app lit et parfois écrit : le tableau de bord | le texte déjà mis en forme, sans aucune syntaxe | du HTML |

Un même contenu ne passe jamais de l'une à l'autre : convertir le HTML en Markdown perdrait l'italique, le souligné, les citations, les alignements et les liens `tel:` (arbitrage de Victor, #93).

- **Un texte sans mise en forme** (un message, une remarque, une note) est un [Champ](champ.md) de texte long.
- **Une mise en forme riche** (image, tableau, couleur, colonnes) ne se crée pas dans les Outils : un tel document se fait dans la Gamme Publication ou dans WordPress. La Visuelle garde celle qu'un contenu a déjà (voir « Mise en forme héritée »).
- **Lire** un texte mis en forme sans le saisir est la variante Lecture de ce Composant, jamais un rendu écrit à la main par l'écran.

### Ce que la Markdown admet

Le texte est enregistré en **Markdown restreint** (arbitrage de Victor, #34) : ce que l'équipe écrit, les Agents le lisent tel quel, et il se compare d'une version à l'autre. La mise en forme admise est fermée :

| Mise en forme | Syntaxe | Rendu en lecture |
|---|---|---|
| Titre | `## Titre` | Fjalla One `font-size-title-3` |
| Sous-titre | `### Sous-titre` | DM Sans `font-size-body`, `font-weight-semibold` |
| Gras | `**texte**` | `font-weight-bold` |
| Liste à puces | `- élément` | puces, retrait de `space-24` |
| Liste numérotée | `1. élément` | numéros, retrait de `space-24` |
| Lien | `[texte](https://…)` | le [Lien](lien.md) dans le texte, souligné |
| Paragraphe | une ligne vide entre deux blocs | `font-size-body`, `line-height-body` |

Toute autre syntaxe (`#` seul, italique, image, tableau, citation, code, HTML) est rendue en texte brut, telle qu'elle est écrite : rien d'autre n'est interprété, et aucun HTML n'est jamais rendu. Un lien n'est rendu que vers `https:`, `http:` ou `mailto:`.

### Ce que la Visuelle admet

| Mise en forme | HTML | Rendu, dans la zone et en Lecture | Réduite |
|---|---|---|---|
| Titre | `<h2>` | Fjalla One `font-size-title-3` | non |
| Sous-titre | `<h3>` | DM Sans `font-size-body`, `font-weight-semibold` | non |
| Gras | `<strong>` | `font-weight-bold` | oui |
| Italique | `<em>` | l'italique | oui |
| Souligné | `<u>` | un soulignement, en `text` : un Lien s'en distingue par `colored-text` | non |
| Liste à puces, liste numérotée | `<ul>`, `<ol>` | puces ou numéros, retrait de `space-24` | oui |
| Citation | `<blockquote>` | un trait de `space-4` en `line-strong` à gauche, retrait de `space-16` | non |
| Lien | `<a href>` vers `https:`, `http:`, `mailto:` ou `tel:` | `colored-text`, souligné | oui, et vers une variable |
| Paragraphe, saut de ligne | `<p>`, `<br>` | `font-size-body`, `line-height-body` | oui |

### Mise en forme héritée

Les contenus d'avant la Visuelle portent davantage. **Elle s'affiche et se garde ; aucune commande ne la crée** (arbitrage de Victor, #93).

| Héritée | Rendu |
|---|---|
| Titre 1 (`<h1>`) | Fjalla One `font-size-title-2`, un cran au-dessus du Titre ; « Mettre en titre » n'est pas enfoncée dessus, et le ramène à un Titre |
| Titres 4 à 6 | comme un Sous-titre |
| Alignement au centre ou à droite | tel qu'il est écrit |
| Liste dans une liste | un retrait de `space-24` de plus ; le collage la garde aussi |
| Image | à sa taille, jamais plus large que la zone |
| Tableau | un filet `line` par cellule, retraits `space-8` et `space-12`, jamais plus large que la zone |
| Texte préformaté | ses retours à la ligne gardés, sans défilement |

<!-- exemple saisie-de-texte-mis-en-forme:heritee -->

## Anatomie

### Markdown

1. **Libellé** : celui du [Champ](champ.md), au-dessus (« Ligne éditoriale »), et son aide dessous s'il en faut une.
2. **Onglets** « Saisie » et « Aperçu » : les [Onglets](onglets.md), variante Vue, au-dessus de la zone ; seulement en forme étroite (voir Variantes).
3. **Barre de commandes** : une rangée de [Boutons](bouton.md) d'icône seule, discrets, de `target-pointer` (24 px) de cible minimale sur `control-height-compact` (32 px) de haut, sur un filet `line` sous elle : `title` (« Mettre en titre »), `text_fields` (« Mettre en sous-titre »), `format_bold` (« Mettre en gras »), `format_list_bulleted` (« Faire une liste à puces »), `format_list_numbered` (« Faire une liste numérotée »), `link` (« Insérer un lien »). Trois groupes séparés d'un filet vertical `line` : titres, gras, listes et lien.
4. **Zone de saisie** : le `<textarea>` du Champ de texte long, en `font-text` à `font-size-body-dense` sur le web (`font-size-body` sur téléphone), qui grandit avec son contenu de 8 lignes à 24 lignes, puis défile ; c'est plus que les 3 à 10 lignes du texte long du Champ, parce qu'une Page est un document et non un message. Le reste (pas de poignée, Entrée qui passe à la ligne) est celui du Champ. La syntaxe y reste visible : la zone n'est pas un éditeur visuel.
5. **Aperçu** : le texte rendu comme en Lecture, sur `background`, au rayon `radius-control`, retrait de `space-16`, titré pour le lecteur d'écran (« Aperçu de Ligne éditoriale »).
6. **Aide** : une [Section repliable](section-repliable.md) sous la zone, fermée au départ, qui liste chaque mise en forme, sa syntaxe et son raccourci clavier.
7. **Erreur** : celle du Champ, sous la zone.

<!-- exemple saisie-de-texte-mis-en-forme:saisie -->

### Visuelle

1. **Libellé** : celui du Champ, au-dessus (« Description »).
2. **Barre de commandes** : la même rangée de Boutons d'icône, discrets et compacts, sur un filet `line`. Cinq groupes, séparés d'un filet vertical `line` :
   - `title` (« Mettre en titre »), `text_fields` (« Mettre en sous-titre ») ;
   - `format_bold` (« Mettre en gras »), `format_italic` (« Mettre en italique »), `format_underlined` (« Souligner ») ;
   - `format_list_bulleted` (« Faire une liste à puces »), `format_list_numbered` (« Faire une liste numérotée »), `format_quote` (« Mettre en citation ») ;
   - `link` (« Insérer un lien », ou « Modifier le lien » quand le curseur est dans un lien) ;
   - `undo` (« Annuler la dernière modification »), `redo` (« Rétablir la modification »), `format_clear` (« Effacer la mise en forme »).
3. **Zone de saisie** : le texte mis en forme, éditable, sur `surface`, au filet `field-border` et au rayon `radius-control` du Champ, retraits `space-8` et `space-12`. Il a la typographie et les couleurs de la Lecture, donc `font-size-body` sur tout écran. La zone fait au moins 8 lignes, 4 pour la réduite, et **grandit avec le texte, sans plafond** : elle ne défile jamais dans la page qui défile (arbitrage de Victor, #93).
4. **Aide** ou **Erreur** : celles du Champ, sous la zone.
5. **Raccourcis clavier** : une [Section repliable](section-repliable.md) simple, fermée au départ, qui liste ceux de l'éditeur, la réduite comprise. Quand un écran a plusieurs éditeurs, le premier la porte seul.
6. **Fenêtre du lien** : une [Fenêtre](fenetre.md) à deux Champs, « Adresse » puis « Texte du lien ». Une seule sert à tous les éditeurs de la page. Elle est hors du formulaire de l'écran : un formulaire n'en contient pas un autre.

La **barre reste collée** en haut de ce qui défile (la page ou le corps du Panneau), sous ce qui y est déjà collé, tant que sa zone est à l'écran : les commandes d'un long article restent sous la main.

<!-- exemple saisie-de-texte-mis-en-forme:visuelle -->

<!-- exemple saisie-de-texte-mis-en-forme:visuelle-lien -->

## Variantes

| Variante | Pour | Ce qui change |
|---|---|---|
| Markdown, large (défaut) | un conteneur d'au moins 768 px | la barre de commandes au-dessus, la zone de saisie à gauche et l'aperçu à droite, en deux colonnes égales séparées de `space-16` ; pas d'Onglets |
| Markdown, étroite | un conteneur de moins de 768 px, le téléphone | les Onglets « Saisie » et « Aperçu » ; la barre de commandes et la zone sous « Saisie », l'aperçu seul sous « Aperçu » |
| Visuelle | un contenu en HTML du tableau de bord | le texte se met en forme dans la zone ; ni Onglets ni aperçu, à aucune largeur |
| Visuelle, réduite | le texte d'un E-mail du club | gras, italique, listes, lien, et « Insérer » pour les variables |
| Lecture | un texte qu'on lit, hors saisie (une Page d'un Chantier ouverte, ce que lit un Agent dans l'écran) | le rendu seul, sur le fond de son conteneur, sans cadre, sans libellé ni barre ; le premier niveau de titre suit le niveau que fixe le Support (`h2` par défaut, sous le titre de la page) |

La forme large ou étroite de la Markdown suit la largeur du conteneur (requête de conteneur), pas celle de l'écran : une Saisie dans une [Fenêtre](fenetre.md) étroite d'un grand écran prend la forme étroite.

<!-- exemple saisie-de-texte-mis-en-forme:etroite -->

<!-- exemple saisie-de-texte-mis-en-forme:lecture -->

### Visuelle, sur un téléphone

Dans un conteneur de moins de 480 px, la barre **passe à la ligne entre deux groupes**, que l'écart `space-12` sépare à la place du filet. Aucune commande ne se cache dans un Menu, et rien ne défile à l'horizontale (arbitrage de Victor, #93).

<!-- exemple saisie-de-texte-mis-en-forme:visuelle-telephone -->

### Visuelle, réduite

Un E-mail du club n'admet que ce que sa liste blanche garde. La barre ne montre donc que gras, italique, les deux listes, le lien et « Insérer », un Bouton discret compact qui ouvre un [Menu](menu.md) des variables. Annuler et rétablir s'y font au clavier.

Une ligne du Menu dit ce que la variable donnera (« Le prénom »), et son détail, ce qui s'écrira (`{prénom}`). Les variables qui sont une adresse viennent en dernier, après un séparateur (« Un lien vers l'application »).

<!-- exemple saisie-de-texte-mis-en-forme:reduite -->

### Où la poser

La Visuelle vit **dans une page ou dans un [Panneau](panneau.md) non modal**, jamais dans une Fenêtre ni un Panneau modal : son lien s'écrit dans une Fenêtre, et rien ne s'ouvre au-dessus d'une modale, sauf une Confirmation (arbitrage de Victor, #93). Un formulaire en Fenêtre qui a besoin d'elle passe en page.

## États

| État | Ce qui change |
|---|---|
| Repos | la zone au filet `field-border`, comme le Champ ; les commandes discrètes, en `colored-text` |
| Survol d'une commande | celui du Bouton discret |
| Focus | l'anneau `focus` de la zone ou de la commande qui a le focus (Fiche [Champ](champ.md)) |
| Saisie | l'aperçu suit la saisie, au plus tard 300 ms après la dernière frappe ; il ne prend jamais le focus |
| Vide | la zone vide, sans texte indicatif qui imite un contenu ; l'aperçu dit « Rien à prévisualiser pour l'instant. » en `text-muted` |
| Erreur | celle du Champ : filet et message en `error`, `aria-invalid="true"` sur la zone |
| Désactivé ou en lecture seule | la variante Lecture, au lieu d'une zone grisée |
| Enregistrement | celui de son formulaire (au fil de la saisie dans un [Formulaire en sections](../modeles/formulaire-en-sections.md)) ; la Saisie n'enregistre rien seule |

<!-- exemple saisie-de-texte-mis-en-forme:etats -->

Ceux que la Visuelle ajoute, ou change :

| État | Ce qui change |
|---|---|
| Commande enfoncée | le curseur est dans cette mise en forme : fond `theme-tint` et filet de 1 px en `colored-text`, qui la dit sans la couleur ; au survol, `theme-tint-strong` |
| Rien à annuler, ou à rétablir | l'icône passe en `text-muted`, sans le cadre tireté du Bouton désactivé, qui pèserait plus que toute la barre ; `aria-disabled="true"`, et la commande garde le focus |
| Survol de la zone | le filet passe à `text`, comme le Champ |
| Vide | une zone vide, sans texte indicatif |
| Lecture seule | la variante Lecture, sans barre ni cadre |
| Chargement du moteur | le texte se lit déjà dans la zone, sans pouvoir s'écrire ; les commandes sont désactivées |
| Moteur absent | la variante Lecture, sous un [Avis](avis.md) d'erreur (« La mise en forme ne s'est pas chargée. Rechargez la page pour modifier ce texte. ») ; jamais le HTML brut, et rien ne s'enregistre |

<!-- exemple saisie-de-texte-mis-en-forme:visuelle-etats -->

## Comportement

### Markdown

- **Commandes** : chaque commande agit sur la sélection, ou sur la ligne du curseur sans sélection, en insérant ou en retirant sa syntaxe dans la zone, puis rend le focus à la zone, la sélection gardée. Gras entoure la sélection de `**` (ou les retire s'ils y sont) ; Titre et Sous-titre posent ou retirent `## ` et `### ` en tête de ligne ; les listes posent ou retirent `- ` ou `1. ` en tête de chaque ligne sélectionnée ; Lien entoure la sélection de `[` et `](https://)` et sélectionne `https://` pour qu'on y colle l'adresse. Aucune fenêtre ne s'ouvre.
- **Annulation** : chaque commande s'annule par Ctrl + Z (⌘ + Z), comme une frappe : la zone emploie l'insertion du navigateur, qui garde l'historique d'annulation.
- **Raccourcis** : Ctrl + B (⌘ + B) pour le gras, Ctrl + K (⌘ + K) pour le lien, Ctrl + Alt + 2 et 3 (⌘ + Option + 2 et 3) pour Titre et Sous-titre, Ctrl + Maj + 8 et 7 (⌘ + Maj + 8 et 7) pour les listes à puces et numérotée. Ils ne valent que dans la zone.
- **Listes** : Entrée au bout d'une ligne de liste continue la liste (`- ` ou le numéro suivant) ; Entrée sur un élément vide termine la liste.
- **Tabulation** : Tab sort de la zone, comme d'un Champ : il n'indente jamais, pour que le clavier ne s'y piège pas.
- **Coller** : un texte collé est inséré tel quel, en texte brut ; une adresse collée sur une sélection en fait un lien.
- **Onglets** : en forme étroite, « Aperçu » montre le rendu à jour ; revenir à « Saisie » rend le curseur où il était.
- **Mouvement** : l'aperçu se met à jour sans transition.

### Visuelle

- **Commandes** : chaque commande agit sur la sélection, ou là où l'on va écrire, puis rend le focus au texte, la sélection gardée. Enfoncée, elle retire sa mise en forme. Titre, Sous-titre et Citation agissent sur le paragraphe entier, et se remplacent l'un l'autre.
- **Effacer la mise en forme** : la sélection redevient un paragraphe sans gras, italique, souligné, titre, citation ni alignement. Les listes et les liens restent : chacun a sa commande.
- **Entrée** ouvre un paragraphe. Après un titre, c'est un paragraphe simple ; dans une liste ou une citation, elle la poursuit, et sur une ligne vide elle en sort. **Maj + Entrée** va à la ligne dans le même paragraphe.
- **Aucune syntaxe** : taper `##`, `- ` ou `>` écrit ces caractères. Les raccourcis de frappe de WordPress sont coupés : ils surprennent, et créent des mises en forme sans commande.
- **Annulation** : chaque éditeur a la sienne ; annuler dans l'un ne défait rien dans l'autre. Une frappe continue fait une seule étape.

**Lien**

- La commande, ou Ctrl + K, ouvre la Fenêtre, remplie de ce qui est sélectionné, le focus sur « Adresse », ou sur « Texte du lien » quand « Insérer » a déjà choisi l'adresse. Jamais une boîte du navigateur.
- Dans un lien, elle s'intitule « Modifier le lien », et « Retirer le lien » est seul à gauche de son pied. Le texte reste, sans le lien.
- **L'adresse se complète** : `example.com` devient `https://example.com`, une adresse e-mail prend `mailto:`, un numéro de téléphone `tel:`. Toute autre est refusée, sous le Champ. Une adresse héritée d'une autre forme se garde tant qu'on ne la change pas.
- Un texte inchangé garde sa mise en forme ; un lien a toujours un texte.
- Fermer la Fenêtre rend le focus **au texte**, et non à la commande. Y renoncer (Annuler, Échap) remet la sélection telle qu'elle était : un curseur posé dans un lien n'en sélectionne pas tout le texte.
- Une adresse collée sur une sélection en fait un lien.

**Variables** (réduite)

- Une variable s'écrit dans le texte, telle quelle (`{prénom}`), et se corrige comme du texte.
- Une variable qui est une adresse ouvre la Fenêtre du lien, adresse remplie : il reste à écrire le texte. L'adresse brute ne s'affiche donc jamais dans l'e-mail (arbitrage de Victor, #93).
- Une variable inconnue est une erreur, sous la zone, à l'enregistrement.

**Coller**

- Une page web ou un document collé est ramené à ce que la barre sait faire : un titre 1 devient un Titre, un titre 4 à 6 un Sous-titre, un tableau des paragraphes ; les couleurs, les polices et les images partent. Une liste dans une liste reste.
- Dans la réduite, un titre ou une citation devient un paragraphe, et le souligné part.
- Un passage coupé ou copié dans la Visuelle s'y recolle tel quel, sa mise en forme héritée comprise.

**Enregistrer**

- **Un texte qu'on n'a pas modifié n'est pas réécrit** : l'écran renvoie le HTML reçu, au caractère près. Un moteur d'édition réécrit tout ce qu'il ouvre (`<i>` devient `<em>`), même sans une frappe : ce qu'il rend à l'ouverture sert de repère, et tant qu'il rend la même chose, c'est l'original qui part. Un texte modifié puis annulé jusqu'au bout compte donc comme non modifié.
- **Un texte modifié garde le reste** : corriger un mot ne change ni l'alignement, ni l'image, ni le tableau d'à côté.
- Le serveur garde son nettoyage : la Visuelle ne le remplace pas, et son moteur ne retire rien de ce que le serveur garde.

**Plusieurs éditeurs sur une page**

- Dans des blocs qu'on monte et qu'on descend, le texte, la sélection et l'annulation survivent au déplacement. L'éditeur n'est ni détruit ni refait : le bloc change de place dans la page, et l'écran remet la sélection, que le navigateur perd en route. Le focus reste sur le Bouton qui déplace, pour continuer.

<!-- exemple saisie-de-texte-mis-en-forme:visuelle-blocs -->

## Rédaction

- **Règle** · Reflex · relecture : chaque commande est nommée par un verbe et la mise en forme qu'elle pose (« Mettre en gras », « Faire une liste à puces »), jamais par son icône ni sa syntaxe.
- **Règle** · Reflex · relecture : dans la Markdown, l'aide donne pour chaque mise en forme sa syntaxe et son raccourci, dans une phrase courte (« Gras : **texte**, ou Ctrl + B »).
- **Règle** · Reflex · relecture : le texte d'un lien dit où il mène (« la charte du Club »), jamais « ici » ni l'adresse seule.
- **Règle** · Reflex · relecture `error-message` : une erreur dit ce qui manque et quoi faire (« La ligne éditoriale est vide. Écrivez au moins un paragraphe. »).
- **Règle** · Reflex · relecture : l'adresse refusée dit ce qu'on attend (« Cette adresse n'est pas reconnue. Écrivez une page web, une adresse e-mail ou un numéro de téléphone. »).
- **Règle** · Reflex · relecture : aucun mot de la technique dans la Visuelle : ni « HTML », ni « balise », ni « variable » ; le Menu dit « Le prénom ».
- **Règle** · Reflex · relecture : les Onglets disent « Saisie » et « Aperçu », deux noms courts de même nature (Fiche Onglets).

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.2, 3.3, 6.1, 7.1, 7.3, 7.5, 8.9, 9.1, 9.3, 10.7, 11.1, 11.2, 11.10, 12.8, 12.9.

### Markdown

- **Nom accessible** : la zone est nommée par le libellé (`<label for>`), et décrite par l'aide et l'erreur (`aria-describedby`). Chaque commande est un `<button>` nommé (« Mettre en gras »), qui annonce son raccourci par `aria-keyshortcuts` (`Control+B`, et `Meta+B` sur Mac) ; le même raccourci est écrit dans l'aide, visible.
- **Barre de commandes** : `role="toolbar"`, nommée « Mise en forme », liée à la zone (`aria-controls`) ; un seul arrêt de tabulation, les flèches gauche et droite passent d'une commande à l'autre, Début et Fin vont à la première et à la dernière. La barre précède la zone dans l'ordre du focus.
- **Aperçu** : une région nommée (`role="region"`, « Aperçu de Ligne éditoriale ») qui n'est pas une région live : il ne s'annonce pas à chaque frappe. Sa structure est réelle : titres `h2` et `h3` (ou le niveau que fixe le Support), `<ul>`, `<ol>`, `<strong>`, `<a>`.
- **Lecture** : la même structure ; les titres suivent la hiérarchie de la page, sans saut de niveau.
- **Commandes sans souris** : tout ce que fait la barre se fait aussi par les raccourcis et par la syntaxe tapée à la main.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passent de la barre de commandes à la zone, puis à l'aide ; Tab ne s'insère jamais dans le texte |
| Flèches gauche et droite | dans la barre, passent d'une commande à l'autre |
| Entrée, Espace | sur une commande, posent ou retirent sa mise en forme |
| Ctrl + B, Ctrl + K | dans la zone, gras, lien (⌘ sur Mac) |
| Ctrl + Alt + 2, Ctrl + Alt + 3 | dans la zone, Titre, Sous-titre |
| Ctrl + Maj + 8, Ctrl + Maj + 7 | dans la zone, liste à puces, liste numérotée |

### Visuelle

- **Nom accessible** : la zone est un `role="textbox"` avec `aria-multiline="true"`, nommé par le libellé (`aria-labelledby` : un `<label for>` ne nomme qu'un contrôle natif) et décrit par l'aide ou l'erreur. Un appui sur le libellé y met le focus. Obligatoire ou en erreur, elle porte `aria-required` et `aria-invalid`.
- **Barre** : `role="toolbar"`, nommée d'après sa zone (« Mise en forme de Description »), pour que deux éditeurs se distinguent, et liée à elle par `aria-controls`. Un seul arrêt de tabulation, comme dans la Markdown.
- **Commandes** : chaque nom se lit aussi au survol, par `title`, égal à son `aria-label`. Une mise en forme est un bouton bascule (`aria-pressed`), dont le nom ne change pas ; « Insérer un lien » ouvre une Fenêtre (`aria-haspopup="dialog"`).
- **Raccourci de la barre** : Alt + F10 y mène depuis le texte, et Échap en revient. Il est **annoncé** : une phrase masquée à l'œil, dans la description de la zone, et une ligne des Raccourcis clavier.
- **AltGr n'est jamais un raccourci** : sur un clavier français, AltGr + 3 écrit `#`, et ne met rien en sous-titre. Cela vaut aussi pour la Markdown.
- **Lecture** : les titres suivent la hiérarchie de la page. Le serveur en décale les niveaux au rendu, à partir de celui que fixe le Support, et garde leur rang par une classe ; le contenu enregistré ne change pas.

| Touche, dans la zone | Effet |
|---|---|
| Tab, Maj + Tab | sortent de la zone, dans une liste aussi ; Tab n'indente jamais |
| Alt + F10 | mène à la barre ; Échap, dans la barre, rend le focus au texte |
| Ctrl + B, Ctrl + I, Ctrl + U | gras, italique, souligné (⌘ sur Mac) |
| Ctrl + Alt + 2, Ctrl + Alt + 3 | Titre, Sous-titre |
| Ctrl + Maj + 8, Ctrl + Maj + 7, Ctrl + Maj + 9 | liste à puces, liste numérotée, citation |
| Ctrl + K | la Fenêtre du lien |
| Ctrl + Z, puis Ctrl + Maj + Z ou Ctrl + Y | annuler, rétablir |
| Maj + Entrée | va à la ligne dans le paragraphe |

La réduite n'a que les raccourcis de ses commandes, et ceux d'annuler et de rétablir.

### Contrastes

<!-- jetons:debut saisie-de-texte-mis-en-forme-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | saisie, lecture | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | aperçu | `background` | 4,5:1 | 15,57:1 | oui |
| `colored-text` | repos, commandes | `surface` | 3:1 | 7,98:1 | oui |
| `colored-text` | commande enfoncée, icône et filet | `theme-tint` | 3:1 | 6,61:1 | oui |
| `colored-text` | commande enfoncée, au survol | `theme-tint-strong` | 3:1 | 5,66:1 | oui |
| `colored-text` | lien, zone Visuelle et lecture | `surface` | 4,5:1 | 7,98:1 | oui |
| `colored-text` | lien, aperçu | `background` | 4,5:1 | 7,17:1 | oui |
| `text-muted` | aperçu vide | `background` | 4,5:1 | 5,56:1 | oui |
| `field-border` | repos, contour de la zone | `surface` | 3:1 | 3,59:1 | oui |
| `error` | erreur | `surface` | 4,5:1 | 8,11:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `colored-text` sur `surface`, `background`, `theme-tint` et `theme-tint-strong` est une paire déclarée de la source, vérifiée sur chaque Thème de référence (`contrast-pairs`). Les filets `line` de la barre et des tableaux, et le trait `line-strong` d'une citation, sont décoratifs. Une commande sans effet (rien à annuler) est exemptée (WCAG 1.4.3). Les contrastes des Onglets, des Boutons et de la Section repliable sont dans leurs Fiches. Le passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : rendre le texte par la variante Lecture, qu'il soit en Markdown ou en HTML.
- **À éviter** · Reflex · relecture : dans la Markdown, rendre du HTML saisi, ou une mise en forme hors de la liste admise (image, tableau, couleur).
- **À faire** · Reflex · relecture : dans la Visuelle, renvoyer le HTML reçu, au caractère près, tant que le texte n'a pas été modifié.
- **À éviter** · Reflex · relecture : convertir en Markdown un contenu en HTML, ou en retirer une mise en forme héritée à l'ouverture.
- **À faire** · Reflex · relecture : écrire l'adresse d'un lien dans la Fenêtre du lien.
- **À éviter** · Reflex · relecture : `window.prompt()`, ou une Visuelle dans une Fenêtre ou un Panneau modal.
- **À faire** · Reflex · relecture : déplacer un bloc avec son éditeur vivant, et lui rendre sa sélection.
- **À éviter** · Reflex · relecture : un éditeur détruit puis refait à chaque déplacement, qui perd l'annulation.
- **À éviter** · Reflex · relecture : une Visuelle qui montre du HTML : un onglet « Texte », une barre de balises, ou le code quand le moteur manque.
- **À faire** · Floor · lint `icon-button-without-name` : nommer chaque commande d'un verbe et de sa mise en forme (« Mettre en gras »).
- **À faire** · Reflex · relecture : annoncer le raccourci de chaque commande par `aria-keyshortcuts`, et l'écrire dans l'aide.
- **À éviter** · Reflex · relecture : faire de Tab une indentation dans la zone.
- **À faire** · Reflex · relecture : dans la Markdown, passer en Onglets « Saisie » et « Aperçu » sous 768 px de conteneur.
- **À éviter** · Floor · relecture `text-scaling-blocked` : une barre de commandes ou un aperçu qui défile à l'horizontale sur téléphone ou à 200 % du texte ; la barre passe à la ligne.

## Jetons consommés

<!-- jetons:debut saisie-de-texte-mis-en-forme-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond de la zone de saisie et de la barre |
| `background` | `#eef1f4` | le fond de l'aperçu |
| `line` | `#dde2e7` | le filet sous la barre, entre deux groupes de commandes, d'un tableau hérité |
| `line-strong` | `#b9c2cc` | le trait d'une citation |
| `field-border` | `#7a8796` | le contour de la zone |
| `text` | `#15191e` | la saisie, le rendu |
| `text-muted` | `#56616e` | l'aperçu vide ; annuler ou rétablir, sans effet |
| `colored-text` | `#004aad` | les commandes, le filet de l'enfoncée, les liens du rendu |
| `theme-tint` | `#e1e7ff` | le fond d'une commande enfoncée |
| `theme-tint-strong` | `#cad7fc` | le même, au survol |
| `error` | `#96184f` | le contour et le message d'erreur |
| `font-display` | `"Fjalla One", sans-serif` | le Titre du rendu |
| `font-text` | `"DM Sans", sans-serif` | la saisie, le Sous-titre, les paragraphes et listes du rendu |
| `font-size-title-2` | 22 px | le titre 1 hérité |
| `line-height-title-2` | 28 px | le titre 1 hérité |
| `font-size-title-3` | 19 px | le Titre du rendu |
| `line-height-title-3` | 24 px | le Titre du rendu |
| `font-size-body` | 16 px | les paragraphes et le Sous-titre du rendu et de la zone Visuelle ; la saisie sur téléphone |
| `line-height-body` | 24 px | les paragraphes et le Sous-titre du rendu |
| `font-size-body-dense` | 14 px | la saisie sur le web |
| `line-height-body-dense` | 20 px | une ligne de la saisie sur le web |
| `font-weight-semibold` | 600 | le Sous-titre du rendu |
| `font-weight-bold` | 700 | le gras du rendu |
| `radius-control` | 4 px | le coin de la zone et de l'aperçu |
| `space-4` | 4 px | l'écart entre deux commandes ; le trait d'une citation |
| `space-8` | 8 px | l'écart entre deux paragraphes, avant une liste ; sous la barre ; le retrait haut et bas de la zone et d'une cellule |
| `space-12` | 12 px | le retrait de la zone sur les côtés ; l'écart entre deux groupes de la barre étroite |
| `space-16` | 16 px | le retrait de l'aperçu et d'une citation ; l'écart entre la zone et l'aperçu ; au-dessus d'un titre du rendu |
| `space-24` | 24 px | le retrait d'une liste |
| `control-height-compact` | 32 px | la hauteur de la barre de commandes |
| `target-pointer` | 24 px | la cible minimale d'une commande |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| PHP | `.ws-rich-text-field`, modificateurs `--visual` et `--reduced`, et `.ws-rich-text` pour la Lecture. Seule la Visuelle y existe : aucun écran du tableau de bord n'emploie la Markdown | le plugin, avec les autres Composants du Socle Outils : la classe PHP dans `include/dashboard/outils/composants/`, son jumeau et la feuille dans `assets/outils/composants/` ; le montage du moteur dans un module partagé d'`assets/outils/`, chargé par les seules pages qui l'emploient | `<div contenteditable role="textbox">` monté par TinyMCE, barre `role="toolbar"` écrite à la main (ADR 0013), Fenêtre du lien en `<dialog>`, Menu `.ws-menu` |
| React | la Markdown seule : `<RichTextField label="Ligne éditoriale" value={markdown} onChange={…} />` et `<RichText value={markdown} headingLevel={2} />` pour la Lecture | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) | `<textarea>` natif ; `Toolbar` de Base UI pour la barre de commandes (ADR 0013 ; cette Fiche fait entrer la primitive) ; `Tabs` de Base UI en forme étroite ; un analyseur Markdown réglé sur la liste fermée, sans HTML brut |

**TinyMCE**, livré avec WordPress, est le moteur de la Visuelle, et rien d'autre : ni son thème, ni ses menus, ni ses boîtes.<!-- provenance:debut --> Les réglages marqués « essayé » l'ont été sur TinyMCE 4.9.11, dans Chromium, pour #93.<!-- provenance:fin -->

- **Dans la page** (`inline: true`, `theme: false`), jamais dans un cadre isolé (`<iframe>`) : un cadre se recharge quand on déplace son bloc, et ne reçoit pas les styles de la Gamme. Ainsi monté, le texte et l'annulation survivent au déplacement ; la sélection se relève avant et se remet après (essayé).
- **Rien d'automatique** : le greffon `wptextpattern` n'est pas chargé, et la tabulation n'indente pas les listes (`lists_indent_on_tab: false`).
- **Le collage** passe par le nettoyage de la Fiche, pas par celui du moteur seul.
- **L'original se garde à part** : `getContent()` réécrit un texte intact sans se dire modifié (essayé) ; on compare donc à ce qu'il rend à l'ouverture.

Les exemples du site imitent ce moteur avec l'édition du navigateur, sans l'embarquer : ils montrent la forme et le comportement attendus, pas du code à reprendre.

## Migration

La variante Visuelle remplace les éditeurs TinyMCE du tableau de bord (projets, partenaires, Wikifoot, produits de la Boutique) et l'éditeur du texte des E-mails du club. Disparaissent des commandes, jamais des contenus : les alignements et la barre de boutons HTML du Wikifoot. La forme Markdown remplace le champ multiligne des Pages du prototype de Webigestion.
