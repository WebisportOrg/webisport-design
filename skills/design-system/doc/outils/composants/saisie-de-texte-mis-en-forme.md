---
nom: Saisie de texte mis en forme
statut: Spécifiée
identifiant: [RichTextField]
plateformes: [php, react]
theme: [dérivé]
resume: Un texte long mis en forme légèrement (titres, listes, gras, liens), saisi en Markdown avec une barre de commandes et son aperçu, puis rendu en lecture aux styles de la Gamme.
---

# Saisie de texte mis en forme

## Usage

La Saisie de texte mis en forme fait écrire un document court, mis en forme sans plus : les Pages d'un Chantier de Webigestion (brief, ligne éditoriale, trame), que l'équipe écrit et que les Agents lisent avant d'écrire (#34) ; le contenu d'un projet dans le tableau de bord.

- **Un texte sans mise en forme** (un message, une remarque, une note) est un [Champ](champ.md) de texte long.
- **Une mise en forme riche** (image, tableau, couleur, colonnes) n'existe pas dans les Outils : un tel document se fait dans la Gamme Publication ou dans WordPress.
- **Lire** un texte mis en forme sans le saisir est la variante Lecture de ce Composant, jamais un rendu écrit à la main par l'écran.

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

## Anatomie

1. **Libellé** : celui du [Champ](champ.md), au-dessus (« Ligne éditoriale »), et son aide dessous s'il en faut une.
2. **Onglets** « Saisie » et « Aperçu » : les [Onglets](onglets.md), variante Vue, au-dessus de la zone ; seulement en forme étroite (voir Variantes).
3. **Barre de commandes** : une rangée de [Boutons](bouton.md) d'icône seule, discrets, de `target-pointer` (24 px) de cible minimale sur `control-height-compact` (32 px) de haut, sur un filet `line` sous elle : `title` (« Mettre en titre »), `text_fields` (« Mettre en sous-titre »), `format_bold` (« Mettre en gras »), `format_list_bulleted` (« Faire une liste à puces »), `format_list_numbered` (« Faire une liste numérotée »), `link` (« Insérer un lien »). Trois groupes séparés d'un filet vertical `line` : titres, gras, listes et lien.
4. **Zone de saisie** : le `<textarea>` du Champ de texte long, en `font-text` à `font-size-body-dense` sur le web (`font-size-body` sur téléphone), qui grandit avec son contenu de 8 lignes à 24 lignes, puis défile ; c'est plus que les 3 à 10 lignes du texte long du Champ, parce qu'une Page est un document et non un message. Le reste (pas de poignée, Entrée qui passe à la ligne) est celui du Champ. La syntaxe y reste visible : la zone n'est pas un éditeur visuel.
5. **Aperçu** : le texte rendu comme en Lecture, sur `background`, au rayon `radius-control`, retrait de `space-16`, titré pour le lecteur d'écran (« Aperçu de Ligne éditoriale »).
6. **Aide** : une [Section repliable](section-repliable.md) sous la zone, fermée au départ, qui liste chaque mise en forme, sa syntaxe et son raccourci clavier.
7. **Erreur** : celle du Champ, sous la zone.

<!-- exemple saisie-de-texte-mis-en-forme:saisie -->

## Variantes

| Variante | Pour | Ce qui change |
|---|---|---|
| Saisie, large (défaut) | un conteneur d'au moins 768 px | la barre de commandes au-dessus, la zone de saisie à gauche et l'aperçu à droite, en deux colonnes égales séparées de `space-16` ; pas d'Onglets |
| Saisie, étroite | un conteneur de moins de 768 px, le téléphone | les Onglets « Saisie » et « Aperçu » ; la barre de commandes et la zone sous « Saisie », l'aperçu seul sous « Aperçu » |
| Lecture | un texte qu'on lit, hors saisie (une Page d'un Chantier ouverte, ce que lit un Agent dans l'écran) | le rendu seul, sur le fond de son conteneur, sans cadre, sans libellé ni barre ; le premier niveau de titre suit le niveau que fixe le Support (`h2` par défaut, sous le titre de la page) |

La forme large ou étroite suit la largeur du conteneur (requête de conteneur), pas celle de l'écran : une Saisie dans une [Fenêtre](fenetre.md) étroite d'un grand écran prend la forme étroite.

<!-- exemple saisie-de-texte-mis-en-forme:etroite -->

<!-- exemple saisie-de-texte-mis-en-forme:lecture -->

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

## Comportement

- **Commandes** : chaque commande agit sur la sélection, ou sur la ligne du curseur sans sélection, en insérant ou en retirant sa syntaxe dans la zone, puis rend le focus à la zone, la sélection gardée. Gras entoure la sélection de `**` (ou les retire s'ils y sont) ; Titre et Sous-titre posent ou retirent `## ` et `### ` en tête de ligne ; les listes posent ou retirent `- ` ou `1. ` en tête de chaque ligne sélectionnée ; Lien entoure la sélection de `[` et `](https://)` et sélectionne `https://` pour qu'on y colle l'adresse. Aucune fenêtre ne s'ouvre.
- **Annulation** : chaque commande s'annule par Ctrl + Z (⌘ + Z), comme une frappe : la zone emploie l'insertion du navigateur, qui garde l'historique d'annulation.
- **Raccourcis** : Ctrl + B (⌘ + B) pour le gras, Ctrl + K (⌘ + K) pour le lien, Ctrl + Alt + 2 et 3 (⌘ + Option + 2 et 3) pour Titre et Sous-titre, Ctrl + Maj + 8 et 7 (⌘ + Maj + 8 et 7) pour les listes à puces et numérotée. Ils ne valent que dans la zone.
- **Listes** : Entrée au bout d'une ligne de liste continue la liste (`- ` ou le numéro suivant) ; Entrée sur un élément vide termine la liste.
- **Tabulation** : Tab sort de la zone, comme d'un Champ : il n'indente jamais, pour que le clavier ne s'y piège pas.
- **Coller** : un texte collé est inséré tel quel, en texte brut ; une adresse collée sur une sélection en fait un lien.
- **Onglets** : en forme étroite, « Aperçu » montre le rendu à jour ; revenir à « Saisie » rend le curseur où il était.
- **Mouvement** : l'aperçu se met à jour sans transition.

## Rédaction

- **Règle** · Reflex · relecture : chaque commande est nommée par un verbe et la mise en forme qu'elle pose (« Mettre en gras », « Faire une liste à puces »), jamais par son icône ni sa syntaxe.
- **Règle** · Reflex · relecture : l'aide donne pour chaque mise en forme sa syntaxe et son raccourci, dans une phrase courte (« Gras : **texte**, ou Ctrl + B »).
- **Règle** · Reflex · relecture : le texte d'un lien dit où il mène (« la charte du Club »), jamais « ici » ni l'adresse seule.
- **Règle** · Reflex · relecture `error-message` : une erreur dit ce qui manque et quoi faire (« La ligne éditoriale est vide. Écrivez au moins un paragraphe. »).
- **Règle** · Reflex · relecture : les Onglets disent « Saisie » et « Aperçu », deux noms courts de même nature (Fiche Onglets).

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.2, 3.3, 6.1, 7.1, 7.3, 7.5, 9.1, 9.3, 10.7, 11.1, 11.2, 11.10, 12.8, 12.9.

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

<!-- jetons:debut saisie-de-texte-mis-en-forme-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | saisie, lecture | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | aperçu | `background` | 4,5:1 | 15,57:1 | oui |
| `colored-text` | repos, commandes | `surface` | 3:1 | 7,98:1 | oui |
| `colored-text` | lien, aperçu | `background` | 4,5:1 | 7,17:1 | oui |
| `text-muted` | aperçu vide | `background` | 4,5:1 | 5,56:1 | oui |
| `field-border` | repos, contour de la zone | `surface` | 3:1 | 3,59:1 | oui |
| `error` | erreur | `surface` | 4,5:1 | 8,11:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `colored-text` sur `surface` et `background` est une paire déclarée de la source, vérifiée sur chaque Thème de référence (`contrast-pairs`). Les filets `line` de la barre sont décoratifs. Les contrastes des Onglets, des Boutons et de la Section repliable sont dans leurs Fiches. Le passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : enregistrer le texte en Markdown restreint, et le rendre par la variante Lecture.
- **À éviter** · Reflex · relecture : rendre du HTML saisi, ou une mise en forme hors de la liste admise (image, tableau, couleur).
- **À faire** · Floor · lint `icon-button-without-name` : nommer chaque commande d'un verbe et de sa mise en forme (« Mettre en gras »).
- **À faire** · Reflex · relecture : annoncer le raccourci de chaque commande par `aria-keyshortcuts`, et l'écrire dans l'aide.
- **À éviter** · Reflex · relecture : faire de Tab une indentation dans la zone.
- **À faire** · Reflex · relecture : passer en Onglets « Saisie » et « Aperçu » sous 768 px de conteneur.
- **À éviter** · Floor · relecture `text-scaling-blocked` : une barre de commandes ou un aperçu qui défile à l'horizontale sur téléphone ou à 200 % du texte ; la barre passe à la ligne.

## Jetons consommés

<!-- jetons:debut saisie-de-texte-mis-en-forme-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond de la zone de saisie et de la barre |
| `background` | `#eef1f4` | le fond de l'aperçu |
| `line` | `#dde2e7` | le filet sous la barre, entre deux groupes de commandes |
| `field-border` | `#7a8796` | le contour de la zone |
| `text` | `#15191e` | la saisie, le rendu |
| `text-muted` | `#56616e` | l'aperçu vide |
| `colored-text` | `#004aad` | les commandes, les liens du rendu |
| `error` | `#96184f` | le contour et le message d'erreur |
| `font-display` | `"Fjalla One", sans-serif` | le Titre du rendu |
| `font-text` | `"DM Sans", sans-serif` | la saisie, le Sous-titre, les paragraphes et listes du rendu |
| `font-size-title-3` | 19 px | le Titre du rendu |
| `line-height-title-3` | 24 px | le Titre du rendu |
| `font-size-body` | 16 px | les paragraphes et le Sous-titre du rendu ; la saisie sur téléphone |
| `line-height-body` | 24 px | les paragraphes et le Sous-titre du rendu |
| `font-size-body-dense` | 14 px | la saisie sur le web |
| `line-height-body-dense` | 20 px | une ligne de la saisie sur le web |
| `font-weight-semibold` | 600 | le Sous-titre du rendu |
| `font-weight-bold` | 700 | le gras du rendu |
| `radius-control` | 4 px | le coin de la zone et de l'aperçu |
| `space-8` | 8 px | l'écart entre deux paragraphes, avant une liste |
| `space-16` | 16 px | le retrait de l'aperçu ; l'écart entre la zone et l'aperçu ; au-dessus d'un titre du rendu |
| `space-24` | 24 px | le retrait d'une liste |
| `control-height-compact` | 32 px | la hauteur de la barre de commandes |
| `target-pointer` | 24 px | la cible minimale d'une commande |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| PHP | `.ws-rich-text-field`, et `.ws-rich-text` pour la Lecture | le plugin : le rendu dans `include/dashboard/components/`, le comportement de la barre dans `assets/dist/js/dashboard/components/`, la feuille du tableau de bord pour les styles ; le rendu Markdown côté serveur, avec la même liste fermée, et converti en HTML à l'enregistrement là où WordPress l'attend | `<textarea>` natif, barre `role="toolbar"` écrite à la main (ADR 0013), Onglets `.ws-tabs` |
| React | `<RichTextField label="Ligne éditoriale" value={markdown} onChange={…} />` et `<RichText value={markdown} headingLevel={2} />` pour la Lecture | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) | `<textarea>` natif ; `Toolbar` de Base UI pour la barre de commandes (ADR 0013 ; cette Fiche fait entrer la primitive) ; `Tabs` de Base UI en forme étroite ; un analyseur Markdown réglé sur la liste fermée, sans HTML brut |

## Migration

La Saisie de texte mis en forme remplace l'éditeur TinyMCE des projets du tableau de bord, et le champ multiligne des Pages du prototype de Webigestion.
