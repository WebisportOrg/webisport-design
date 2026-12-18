# Hiérarchie d'une fiche : design system ou projet par projet ?

Note de recherche du 18 décembre 2026, préparatoire à une séance de questions. Elle ne tranche rien.

**Déclencheur.** La Fenêtre d'une Tâche de Chantier dans Webigestion pose tout au même poids : titre, Statuts, ligne « X responsable, sans échéance », actions Modifier / Écarter / Supprimer, « Description », les colonnes « Bloquée par » / « Débloque », « Commentaires et Journal », puis le pied « Confier à un Agent », « Annuler », « Prendre la Tâche ». Farid demande du relief dans les cartes, une description matérialisée comme l'information principale, les blocages plus bas, et des blocs pour s'y repérer. La question est de savoir si cette hiérarchie (ce qui est principal, les blocs, le relief, l'ordre) se spécifie dans `webisport-design` ou dans chaque projet.

**Emplacement.** `webisport-design` n'avait aucun dossier de notes de recherche (`docs/` ne contient que `adr/`, `agents/` et `design-system/`), et `webisport-context` range ses relevés datés sous `docs/audits/<date>-<sujet>/`. La note est donc posée dans un nouveau dossier, `webisport-design/docs/recherches/`, hors de `docs/design-system/`, que lisent les tests de cohérence.

---

## 1. Ce que disent déjà les sources du workspace

### 1.1 Ce qui est tranché

**Le relief par l'ombre est interdit, en Floor.**

- Règle `hard-shadow-misused` : « L'ombre dure décalée (Signature 2) ne se pose que sous une Boîte de chiffres ; aucune autre surface n'a d'ombre. » (`webisport-design/docs/design-system/socle/regles.md:70`)
- Règle `gradient-or-glow` : « Ni dégradé, ni ombre floue, ni halo… » (`socle/regles.md:81`). Elle est vérifiée par lint (ADR 0008).
- Direction des Outils : « Élévation : aucune ombre floue. L'ombre dure décalée de 2/3 est réservée aux Boîtes de chiffres. Les dialogues se posent sur un voile, avec un filet. » (`webisport-design/docs/adr/0005-direction-visuelle-des-outils.md:46`)
- La Carte a un cadre `surface`, un filet `line`, le rayon `radius-card`, « Aucune ombre » (`outils/composants/carte.md:23`). L'ombre floue de l'ancien `WSCard` est à éviter (`carte.md:77`).
- La Fenêtre a son conteneur « sur `surface`, un filet de 1 px en `line` […] **aucune ombre** » (`outils/composants/fenetre.md:24`).
- Le jeton `shadow-hard` est à éviter sur « Une Carte, une Fenêtre ; toute ombre floue » (`webisport-design/tokens/outils.tokens.json:725-732`).
- La personnalité « Dense et calme » veut « beaucoup d'information, aucune décoration » (`docs/adr/0001-personnalite-et-signatures.md:11`).

Le « relief » que demande Farid ne peut donc pas venir d'une ombre sans rouvrir une décision Floor et une Signature. Le design system offre d'autres leviers, déjà jetonnés :

- les deux fonds, `background` (« Le fond de l'écran, sous le contenu ») et `surface` (« Le fond d'une Carte, d'un panneau, d'une table ») (`tokens/outils.tokens.json:2-24`) ;
- le filet `line` ;
- la Carte « Mise en avant », au filet `colored-text`, « pour la seule Carte qui porte ce qu'il faut faire maintenant sur l'écran […] une par écran au plus » (`carte.md:33`) ;
- le Titre de section, avec son trait oblique d'accent (`outils/composants/titre-de-section.md:14`, `:23`).

**La hiérarchie d'une fiche en page est spécifiée par un Modèle.** Le Modèle « Liste et sa fiche » (statut Spécifiée) fixe la fiche d'un objet :

- un En-tête de page avec le nom en `h1`, les Statuts dessous et les actions à droite (`outils/modeles/liste-et-sa-fiche.md:39`) ;
- une colonne d'identité à gauche, faite de Cartes « chacune ouverte par un Titre de section » (`:40`) ;
- une colonne de travail à droite, qui commence au besoin par « une Carte de ce qui est à faire maintenant », puis porte les Onglets, avec des Sections repliables « pour ce qu'on ouvre rarement » (`:41`) ;
- des largeurs (identité à 320 px, écart `space-24`, Cartes à `space-16`) et un ordre conservé sur téléphone (`:58-59`).

La hiérarchie d'une fiche (ce qui va en tête, en Carte, en repli) relève donc déjà, pour une page, du design system, au niveau du **Modèle**.

**Les briques de la hiérarchie existent.**

- Titre de section : 22 px dans un écran, 17 px dans une Carte, en Fjalla One (`titre-de-section.md:30-35`). Le niveau du titre est donné par l'appelant (`:37`).
- Carte : un conteneur seul ; « les cartes métier se bâtissent dessus » (`carte.md:14`).
- Section repliable : « Ce qu'il faut lire pour agir reste déplié » (`outils/composants/section-repliable.md:14-16`).
- Liste de définitions : les données d'une fiche (`outils/composants/liste-de-definitions.md:14-16`).
- Règle `card-kit` (Floor) : « Ni carte dans une carte, ni rangée de cartes égales… » (`socle/regles.md:85`).
- Règle `heading-levels` (Finish) : les titres ne sautent pas de niveau (`socle/regles.md:130`).

**Le partage des responsabilités est posé en principe.**

- « Un Modèle n'a jamais de code dans un paquet (ADR 0012) : la liste, ses données et ses actions restent dans chaque Support » (`liste-et-sa-fiche.md:22`). Le glossaire définit le Modèle comme « Une composition récurrente de Composants dans une Gamme, décrite par une Fiche et un exemple, jamais livrée comme du code » (`webisport-design/GLOSSARY.md:89-90`).
- « Webigestion ne code aucun écran avant que la Fiche de ses Composants soit Spécifiée : pour lui, la Fiche est le contrat de l'écran. » (`docs/adr/0012-inventaire-de-depart-des-gammes.md:13`)
- Un élément qui ne sert qu'à un Support y reste ; la Fiche naît au deuxième Support de la Gamme (`GLOSSARY.md:86`).

### 1.2 Ce qui est absent

- **La Fiche Élévation** n'existe pas. Elle est annoncée pour le second lot, « avant la v1 » (`socle/README.md:5`, `docs/adr/0011-cinq-pilotes-avant-la-v1-et-ordre-de-migration.md:60`). Le voile de la Fenêtre est d'ailleurs provisoire en attendant cette Fiche (`fenetre.md:23`). Les Fiches Espacement et Rayon manquent elles aussi, alors que leurs valeurs sont déjà employées.
- **Il n'y a aucun Modèle pour une fiche lue dans une Fenêtre.** La Fenêtre est faite pour « une tâche courte » (`fenetre.md:14`). Son corps est une colonne à l'écart `space-16` (`:26`), sans ordre de contenu, sans blocs et sans section principale. Pour une fiche, elle renvoie au Modèle « Liste et sa fiche » ou au Panneau (`:17`), et ce Panneau est P2, sans Fiche (`outils/inventaire.md:69`).
- **Il n'y a pas de principe général de hiérarchie.** Le mot « hiérarchie » n'apparaît qu'une fois dans les ADR, au principe « Lisible au bord du terrain : […] la hiérarchie se voit d'abord » (`docs/adr/0001-personnalite-et-signatures.md:10`). Aucune Fiche ne dit comment désigner l'information principale d'un écran, ni comment ordonner les sections d'une fiche hors du Modèle cité.
- **Il n'y a pas de sous-titre de Fenêtre.** La Typographie a trois Titres (30, 22, 17 px : `socle/fondations/typographie.md:54-56`), mais rien ne dit quel titre prend une section dans le corps d'une Fenêtre, dont le titre est déjà un Titre 2 (`fenetre.md:25`).
- **`webisport-context` ne dit rien** sur la hiérarchie visuelle (ni dans `CONTEXT.md`, ni dans `docs/adr/`).
- **Le glossaire et les ADR de Webigestion** ne parlent pas de la forme de la Fenêtre d'une Tâche. L'ADR 0015 ne tranche que les deux vues de l'onglet Tâches (`webigestion/docs/adr/0015-l-onglet-taches-offre-deux-vues-au-choix.md:9`).

### 1.3 Ce qui est en tension ou contradictoire

1. **La Fenêtre sert de fiche, contre sa propre Fiche.** La Fenêtre d'une Tâche (`webigestion/apps/client/src/fenetres/TaskDialogs.tsx:265`, `:421-426`, variante `large`) et celle d'une Publication (`fenetres/PublicationDialog.tsx:35`, `:356`) sont des fiches complètes, avec description, blocages, journal et commentaires. Or la Fiche Fenêtre réserve la Fenêtre aux tâches courtes et renvoie les fiches ailleurs (`fenetre.md:14-18`). Le Modèle classe aussi « la fiche dans une fenêtre par-dessus la liste, sans adresse propre » en À éviter (`liste-et-sa-fiche.md:108`). Webigestion respecte la moitié « adresse » de cette règle, par `?tache=<id>` et `?publication=<id>` (`webigestion/README.md:62`, `PublicationDialog.tsx:35-37`), mais pas la forme.
2. **Les sous-titres sont au corps de texte.** Dans la Fenêtre de Tâche, « Description », « Bloquée par », « Débloque » et « Commentaires et Journal » sont des `h3` en DM Sans 14 px semi-gras (`TaskDialogs.tsx:540`, `:661`, `:671`, `:718`, `:762`). Ce n'est pas le Titre de section, et cela explique en grande partie l'impression de « tout au même poids ». À l'inverse, l'Aperçu d'un Chantier pose bien ses blocs en Cartes titrées (« Objectif », « Décisions prises » : `webigestion/apps/client/src/ecrans/chantier/OverviewTab.tsx:135`, `:298`), dans une grille de deux colonnes (`:91`). La fiche d'un Club suit le Modèle, avec sa colonne de 320 px (`ecrans/ClubSheetScreen.tsx:1052`). Le même produit a donc deux régimes de hiérarchie.
3. **On ne peut pas mettre des Cartes dans une Fenêtre sans arbitrage.** Des « blocs » dans la Fenêtre poseraient des Cartes sur `surface` dans un conteneur `surface`. La règle `card-kit` n'interdit que « carte dans une carte », mais la Fenêtre a le même cadre qu'une Carte (filet, `radius-card`), donc le cas est ambigu.
4. **Le « relief » demandé se heurte à une Signature.** Une ombre sur les Cartes enfreint `hard-shadow-misused`. Il faudrait passer par `background` contre `surface`, par la Carte Mise en avant ou par l'espacement.

---

## 2. Le même problème ailleurs (exemples représentatifs)

| Où | Ce qui se répète |
|---|---|
| Webigestion, Fenêtre d'une Publication (`fenetres/PublicationDialog.tsx:35`, `:353-356`) | une fiche large dans une Fenêtre : Brouillons en tête, champs, visuel, bouton qui fait avancer ; même question de l'information principale |
| Webigestion, Fenêtre d'un fil d'Échange (`fenetres/ThreadDialog.tsx:83-90`, `large`) | du contenu à lire dans une Fenêtre |
| Webigestion, Aperçu d'un Chantier (`ecrans/chantier/OverviewTab.tsx:91`, `:135`, `:219`, `:298`, `:361`) | contre-exemple : des blocs en Cartes titrées, deux colonnes `3fr/2fr`, choisis écran par écran |
| Applications, `WSCard` (`Applications/webisport/lib/core/widgets/ws_card.dart:16`) | le relief actuel de l'app, une ombre floue (`blurRadius: 50`), que la Fiche Carte retire (`carte.md:101`) : ceux qui attendent du « relief » la retrouveront chez l'app, avant sa migration |
| Applications, pages de détail (`features/projects/project_details_page/project_details_page.dart:492-547`, et une douzaine de `*_detail_page` dans `features/`) | une colonne de textes séparés par des `SizedBox(height: 16)` : même aplatissement, en Flutter |
| plugin, tableau de bord (`plugin-webisport/include/dashboard/class-webisport-dashboard-section.php:105`, `:467`, `:509` ; `sections/section-convocations.php:142`) | `render_card_with_actions`, `render_info_grid`, `render_spec_panel` (des groupes titrés) et un en-tête de détail fait main : chaque écran compose ses blocs |

Le besoin existe dans les trois Supports des Outils, ce qui remplit le critère de naissance d'un Modèle (deuxième Support de la Gamme, `GLOSSARY.md:86`). La forme concrète (fiche en page ou en Fenêtre) varie d'un Support à l'autre.

---

## 3. Ce que font les design systems reconnus (sources officielles)

Les pages de m3.material.io et du HIG d'Apple sont rendues en JavaScript. Material 3 est donc cité par la documentation Android officielle, et le HIG par son point de données DocC, le même contenu. L'ancien site Polaris (`polaris-react.shopify.com`) redirige vers `shopify.dev`. Polaris est cité là, dans sa version actuelle, App Home.

### 3.1 Material Design 3 (Google)

- **(a) Jetons.** « Material 3 represents elevation mainly using tonal color overlays. » « Emphasis in M3 is provided using variations of color and its on-color combinations. » (https://developer.android.com/develop/ui/compose/designsystems/material3)
- **(b) Composants.** « Cards typically present a single coherent piece of content. » La Card est « generally a smaller UI element inside a larger layout » (https://developer.android.com/develop/ui/compose/components/card). Le Dialog « creates an interruptive UI experience » (https://developer.android.com/develop/ui/compose/components/dialog).
- **(c) Gabarits.** Les layouts canoniques : « Supporting pane layout organizes app content into primary and secondary display areas. » « Secondary pane content is meaningful only in relation to the primary content. » « For compact-width displays, place the supporting content below the main content or inside a bottom sheet. » (https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts)
- **(d) Produit.** Le gabarit nomme les zones principale et secondaire. Ce qui est principal dans un écran donné n'est pas dit : c'est au produit de le remplir.

### 3.2 IBM Carbon

- **(a) Jetons.** Le relief passe par des couches de couleur : « There are four layers within a theme: base layer, layer 01, layer 02, and layer 03. » « Designers only need to be concerned with the layering tokens. » (https://carbondesignsystem.com/elements/color/usage/) L'espacement porte la hiérarchie : « The amount of space between items creates relationships and hierarchy. » « Elements that have more spacing around them tend to be perceived as higher in importance. » « Sections of a UI are allowed to be dense, but the whole page should not be crowded. » (https://carbondesignsystem.com/elements/spacing/overview/)
- **(b) Composants.** « Tiles reside on the same plane as the page background layer and do not have elevation. » « Do not add a drop shadow to tiles… » « Tiles have no preset styles and are purposely flexible so product teams can determine their tile content. » (https://carbondesignsystem.com/components/tile/usage/) La Modal sert aux « short and non-frequent tasks », et « If the large modal height is still not enough space then a full page might be needed instead. » (https://carbondesignsystem.com/components/modal/usage/)
- **(c) Patterns.** « Patterns are best-practice solutions that help users achieve goals through reusable combinations of components. » L'index n'a **aucun** pattern de page de détail ou de panneau d'objet (https://carbondesignsystem.com/patterns/overview/). Le pattern Dialogs dit « Don't recreate a full app or page in a dialog » et « If a user needs access to additional information then consider using a full page instead » (https://carbondesignsystem.com/building-blocks/core/patterns/dialogs).
- **(d) Produit.** Le contenu des Tiles est laissé « to product teams » (page Tile, ci-dessus).

### 3.3 Atlassian Design System

- **(a) Jetons.** « Elevations are layered surfaces that form the foundation of UI. » « To create flat cards, pair with a border. » Le surélevé est « reserved for cards that can be moved, such as Jira and Trello cards ». « Raised elevations can create visual noise, so don't use to group content when a border or white space would suffice. » « If using for emphasis, limit to one section or focal point of the screen. » (https://atlassian.design/foundations/elevation) « Hierarchy is used to rank elements and influence the order in which users view them. » (https://atlassian.design/foundations/spacing) « Use heading styles, rather than bold or a change of font size, as they're important for accessibility. » (https://atlassian.design/foundations/typography)
- **(b) Composants.** « Use a modal dialog to present an immediate task a user needs to perform. » « Don't use a modal dialog for complex interactions or large tables. » (https://atlassian.design/components/modal-dialog/usage)
- **(c) Patterns.** Les pages `/patterns`, `/components/page-layout` (marquée Deprecated) et `/components/drawer` ont renvoyé un corps vide : rien de sourcé ici.
- **(d) Produit.** Rien d'explicite dans les pages lues.

### 3.4 GOV.UK Design System

- **(a) Styles.** « Your main content should always be in a two-thirds column… » « Most GOV.UK pages follow a 'two-thirds and one-third' layout. » (https://design-system.service.gov.uk/styles/layout/) Aucune règle d'ombre ou de profondeur.
- **(b) Composants.** « Use a summary list to show information as a list of key facts. » Les summary cards servent à « multiple summary lists that all describe the same type of thing ». « Do not use summary cards if you only need to show a small amount of related information. » (https://design-system.service.gov.uk/components/summary-list/)
- **(c) Patterns.** « Patterns are best practice design solutions for specific user-focused tasks and page types. » « Patterns often use one or more components and explain how to adapt them to the context. » (https://design-system.service.gov.uk/patterns/) Check answers : « break the content up into sections when you can », « only show sections that are relevant to users » (https://design-system.service.gov.uk/patterns/check-answers/).
- **(d) Produit.** Le service adapte le pattern et le teste : « You should test this approach with your users… » (page Summary list).

### 3.5 Shopify Polaris (App Home)

- **Typologie.** « Templates: Full page patterns for common Shopify app pages. » « Compositions: Smaller groupings of web components and APIs that solve specific tasks in your pages. » (https://shopify.dev/docs/api/app-home/patterns)
- **(c) Gabarit de détail.** C'est le seul système de la liste qui publie un gabarit « Details » : « Use the primary column for information that defines the resource. Use the secondary column for supporting information such as status, metadata, and summaries. » « Group the page into sections, and put anything that describes or acts on a whole section in its header rather than its body. » (https://shopify.dev/docs/api/app-home/latest/patterns/templates/details) Il ne donne aucune règle d'ordre explicite au-delà de ce critère.
- **(b) Composant Section.** « Use section to organize page content into logical blocks, each with its own heading and visual container. » « Shopify controls their visual treatment. » Une section imbriquée « doesn't draw its own card ». (https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/section)
- **Principes.** « Containers compartmentalize content and create a natural hierarchy between parts of an interface. » « Avoid placing paragraphs of text directly on the background. » (https://shopify.dev/docs/apps/design/layout) « Avoid using only color to distinguish a heading to convey hierarchy. » (https://shopify.dev/docs/apps/design/visual-design)

### 3.6 Apple HIG

- **Principes.** « Order content by relative importance. » « Group related items to clearly express related information or functions. » « Use progressive disclosure to make layouts cleaner and easier to interact with. » (https://developer.apple.com/tutorials/data/design/human-interface-guidelines/layout.json, contenu de https://developer.apple.com/design/human-interface-guidelines/layout)
- **Sheets.** « For complex or prolonged user flows, consider alternatives to sheets. » « Keep sheet interactions brief and occasional. » (https://developer.apple.com/tutorials/data/design/human-interface-guidelines/sheets.json)

### 3.7 Ce qui ressort

1. **Les jetons de relief vivent partout dans le design system**, et la tendance est contraire à l'ombre : couches tonales (M3, Carbon), bordure pour une carte plate et surélévation réservée à un point focal (Atlassian), aucune ombre (GOV.UK). Cette tendance rejoint ce que Webisport a tranché.
2. **Les principes de hiérarchie** (ordonner par importance, grouper, divulguer progressivement) sont publiés par le design system (Apple, Carbon, Atlassian, Polaris). Ils restent généraux.
3. **Le gabarit de fiche d'objet** n'existe que chez Polaris (Details) et, sous forme de layout, chez M3 (supporting pane, list-detail). Carbon et GOV.UK n'en ont pas ; GOV.UK a des patterns par tâche (Check answers).
4. **Le choix de ce qui est principal dans un écran donné** reste au produit partout. Le design system fournit au mieux un critère : chez Polaris, « information that defines the resource » ; chez M3, le secondaire n'a de sens que rapporté au principal.
5. **Tous écartent une fiche longue dans une modale** : Carbon (« Don't recreate a full app or page in a dialog »), Atlassian (pas pour des interactions complexes), Apple (pas pour des flux longs). C'est ce que dit déjà la Fiche Fenêtre de Webisport.

---

## 4. Options pour Webisport

| Option | Ce qu'elle implique dans les dépôts | Avantages | Risques |
|---|---|---|---|
| **A. Tout projet par projet** | rien dans `webisport-design` ; Webigestion corrige sa Fenêtre seul | rapide ; aucune Question à ouvrir | contredit « Webigestion ne code aucun écran sans Fiche Spécifiée » (ADR 0012, amendement) ; l'app et le plugin réinventent chacun ; la tension Fenêtre/fiche reste |
| **B. Primitives et principes dans le design system, écrans dans les projets** | Fiche Élévation (second lot, déjà due) qui dit comment faire du relief sans ombre (`background`/`surface`, filet, Mise en avant) ; une section « Hiérarchie » (Socle ou Outils : une information principale par écran, blocs titrés, ordre principal → contexte → historique, repli du rare), peut-être en règles Reflex `relecture` ; chaque projet décide de son contenu | conforme à la frontière Fondation/Modèle déjà posée ; c'est ce que font Carbon et Atlassian | des principes sans exemple pèsent peu en relecture ; la Fenêtre-fiche reste non couverte |
| **C. Un Modèle « Fiche en Fenêtre » (ou « Fiche d'un élément ») dans la Gamme Outils** | une Fiche de Modèle dans `outils/modeles/` : en-tête (titre, Statuts, responsable), bloc principal (description) en tête, blocs secondaires, journal en dernier, actions au pied ; règle Carte dans Fenêtre ; Webigestion l'applique à la Tâche et à la Publication, l'app et le plugin à leurs détails | aligné sur la mécanique des Modèles (Fiche + exemple, pas de code, ADR 0012) ; deux Supports et plus en ont besoin ; un contrat de relecture concret pour Farid | institutionnalise une fiche longue dans une modale, que la Fiche Fenêtre, Carbon, Atlassian et Apple déconseillent |
| **D. Étendre « Liste et sa fiche » et sortir la Tâche de la Fenêtre** | la Tâche (et la Publication ?) devient une page ou un Panneau ; on monte le Panneau de P2 à P1 avec sa Fiche ; le Modèle gagne une variante « fiche sans colonne d'identité » | cohérent avec la Fiche Fenêtre et les systèmes de référence ; la hiérarchie est déjà spécifiée (Cartes titrées, Carte Mise en avant, Sections repliables) | gros changement dans Webigestion (navigation, `?tache=`, « Ma journée ») ; spécifier le Panneau prend du temps |
| **E. B + C ou B + D** | Fondations (Élévation) et principes dans le Socle, un Modèle pour la forme récurrente, le contenu dans le projet | c'est la répartition la plus fréquente chez les systèmes lus : jetons et principes, puis gabarit (Polaris, M3), puis produit | plus de travail de spécification avant de corriger l'écran |

Quelle que soit l'option, une correction locale est possible sans décision de design system : passer les sous-titres de la Fenêtre au Titre de section (variante de Carte, 17 px) au lieu de DM Sans 14 semi-gras (`TaskDialogs.tsx:540`) jouerait déjà sur « tout au même poids ».

---

## 5. Questions ouvertes pour la séance

1. **Où est la frontière ?** Le design system doit-il dire *quelle* information est principale, ou seulement *comment* on la marque une fois que le projet l'a choisie ? Le Modèle « Liste et sa fiche » va déjà jusqu'au contenu (« une Carte de ce qui est à faire maintenant »).
2. **Fenêtre ou page ?** La Tâche et la Publication doivent-elles rester des Fenêtres ? Si oui, faut-il amender la Fiche Fenêtre (variante « fiche ») et lever le « À éviter » du Modèle, qui ne vise peut-être que l'absence d'adresse ? Si non, est-ce une page ou le Panneau, qu'il faudrait passer en P1 ?
3. **Que veut dire « relief » ?** Faut-il garder sans exception `hard-shadow-misused` (Floor) et traduire le relief par `background` contre `surface`, le filet et la Carte Mise en avant ? Ou la Fiche Élévation doit-elle rouvrir une élévation d'un cran ? Qui valide (Victor seul, comme pour les tracés) ?
4. **Des blocs dans une Fenêtre ?** Une Carte peut-elle se poser dans le corps d'une Fenêtre, ou est-ce un cas de `card-kit` ? Ou bien la Fenêtre prend-elle `background` dans son corps pour accueillir des Cartes `surface` ?
5. **Quel niveau de règle ?** « Une information principale par écran », « les blocs titrés par un Titre de section », « l'historique en dernier » : Reflex ou Finish, vérifiés en `relecture` seulement ?
6. **Où vit le principe ?** Dans le Socle, où il vaudrait aussi pour la Publication, ou seulement dans la Gamme Outils ? Faut-il une Fiche de Fondation « Hiérarchie » ou « Mise en page », alors que le second lot prévoit déjà Espacement et Élévation ?
7. **Quel ordre pour la fiche d'une Tâche** (en-tête → description → ce qui bloque → journal) ? Est-ce propre à la Tâche de Chantier, ou un ordre générique (identité → contenu principal → relations → historique) à poser dans un Modèle ?
8. **Quel calendrier ?** Corriger la Fenêtre de Tâche tout de suite (sous-titres, ordre), puis spécifier ? Ou spécifier d'abord, comme le veut l'amendement de l'ADR 0012 ?
9. **Comment entendre Farid ?** Son retour vaut-il pour les autres Supports (l'app et son `WSCard` à ombre, le tableau de bord) ? Le Pilote Webigestion doit-il servir de cas d'essai avant d'écrire la règle commune ?
