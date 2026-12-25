---
nom: Enveloppe
statut: Spécifiée
theme: [chrome, accent]
resume: La coquille d'un Outil, chrome foncé et contenu clair posé dessus, qui porte l'Écusson ou l'Emblème et la navigation, dans l'app comme sur le web.
---

# Enveloppe

## Problème et usage

L'Enveloppe fixe la coquille commune de la Gamme Outils, d'après la direction « Club-house » (ADR 0016) et la Signature 3 (le chrome foncé et le contenu clair posé dessus, voir [Signatures](../../socle/fondations/signatures.md)) : une personne qui passe de l'app de son Club au tableau de bord retrouve le même chrome, le même Écusson et sa navigation au même endroit.

Elle enveloppe tous les écrans d'un Outil une fois la personne connectée. L'[Écran d'accès](ecran-d-acces.md) reste hors de l'Enveloppe : la navigation n'a pas de sens avant la connexion.

Elle a deux formes :

- **App** (Flutter) : un grand chrome en haut, l'Écusson à cheval sur le contenu, et la navigation basse au chrome.
- **Web** (tableau de bord, Webigestion) : la [Barre latérale](../composants/barre-laterale.md) au chrome sur toute la hauteur, et le contenu clair à côté ; sur téléphone, une barre haute au chrome et la Barre latérale en tiroir.

La forme web a une variante, **page seule**, pour un Outil qui n'a qu'une page et ses écrans de détail, sans navigation : le Portail Club de Webigestion, où les Dirigeants d'un Club suivent leur Intégration (#30). Une barre haute au chrome remplace la Barre latérale, à toutes les largeurs, et le contenu clair se pose dessous, centré. C'est une variante de l'Enveloppe et non un autre Modèle : le même chrome, la même identité, les mêmes repères ; seule la navigation manque, parce qu'il n'y a nulle part où aller (arbitrage de Victor, #30). Dès qu'un tel Outil a deux destinations, il prend la forme web entière.

Le chrome est l'aplat du rôle `chrome` du Thème résolu : celui du Club dans l'app d'un Club et dans le tableau de bord, celui de l'identité Webisport (le bleu) dans Webigestion et les apps sportives. L'Enveloppe ne change rien d'autre selon l'identité : un Support d'un Club porte son Écusson, un Support Webisport l'Emblème.

Un Modèle n'a jamais de code dans un paquet (ADR 0012) : l'Enveloppe s'assemble dans le code partagé des Applications (`webisport/lib`) pour Flutter, dans le plugin pour le tableau de bord, et dans le layout de Webigestion pour React, avec les Composants que chaque Support écrit d'après leurs Fiches.

## Composition

**Dans les deux formes**

- Le **chrome** : un aplat de `chrome`, son texte et ses icônes en `on-chrome`.
- L'**Écusson** du Club (Support d'un Club) ou l'**Emblème** (Support Webisport), suivant la Fondation [Écusson](../../socle/fondations/ecusson.md) et l'ADR 0010 : sur une pastille claire quand son bord se perd sur le chrome, l'Emblème toujours sur sa pastille blanche sur le bleu. Jamais Néo, jamais l'Emblème à côté d'un Écusson, jamais « Propulsé par Webisport » dans le chrome.
- Au plus **un petit groupe de bandes** par écran (Signature 4, `bands-misused`) : dans le grand chrome de l'app ; sur le web, seulement dans l'en-tête au chrome d'un [Formulaire en sections](formulaire-en-sections.md). La Barre latérale et les pages ordinaires n'en ont pas.
- Le **contenu clair** : le fond `background`. Son coin arrondi de `radius-corner` ne vit que là où le chrome est en haut : dans l'app, et sous l'en-tête au chrome d'un formulaire long. **Une page ordinaire du tableau de bord ou de Webigestion a des coins droits.** Les Cartes posées dessus sont sur `surface`, détachées par leur relief doux.
- Une [Annonce](../composants/annonce.md), posée une seule fois dans l'Enveloppe, pour tout le Support.

**App**

- Le grand chrome en haut : le bouton de retour quand l'écran en a un (un Bouton d'icône seule, nommé par sa destination), le titre de l'écran en Fjalla One capitales (`font-display`, `on-chrome`), les actions de l'écran (messages, notifications) en Boutons d'icône seule nommés, avec leur [Compteur](../composants/compteur.md).
- L'Écusson à cheval sur la limite du chrome et du contenu, posé à gauche.
- La **navigation basse** au chrome : de trois à cinq destinations (Material Design), chacune une icône Material Symbols Rounded et son libellé toujours visible ; la destination active en aplat d'`accent` avec `on-accent`, son icône pleine (ADR 0005, `active-icon-filled`) ; un [Compteur](../composants/compteur.md) sur l'icône quand une destination a des éléments à traiter.

**Web**

- La [Barre latérale](../composants/barre-laterale.md) au chrome : l'Écusson ou l'Emblème et le nom du Support en tête, la navigation, puis « Ouvrir l'Assistant » quand le Support en a un, et au pied la personne connectée ([Portrait](../composants/portrait.md) et nom) avec « Se déconnecter » ; dans un Support à données fictives, la Mention de démonstration (`demo-data-unmarked`). Le détail de ses parties, de son repli et de ses entrées est dans sa Fiche.
- Un lien d'évitement « Aller au contenu », le premier élément focalisable de la page, visible à son focus.
- Le contenu : l'[En-tête de page](../composants/en-tete-de-page.md) en haut, qui porte le seul `h1` de la page et son action principale, puis les blocs de la page. La fiche en page d'une personne ou d'un Club s'en passe : sa Carte de gauche porte son nom ; celle d'une chose sans Écusson ni Portrait (un Chantier) le garde (Modèle [Liste et sa fiche](liste-et-sa-fiche.md)).
- **L'Assistant** s'ouvre depuis la Barre latérale, jamais depuis une bulle posée sur le contenu. À partir de 1280 px, son [panneau](../composants/assistant.md) prend une troisième colonne et pousse la page.
- **Page seule** : la barre haute au chrome, à toutes les largeurs : l'Emblème sur sa pastille blanche et le nom de l'identité (« Webisport ») à gauche, la personne connectée à droite (son nom, qui ouvre un [Menu](../composants/menu.md) avec « Se déconnecter »). Sur un Support Webisport qui montre un Club, comme le Portail Club, la barre reste à l'identité Webisport, jamais au Thème du Club : le Club se montre dans le contenu, par son Écusson ou ses initiales dans la Carte qui porte son identité (Fondation [Écusson](../../socle/fondations/ecusson.md)). Ni Barre latérale, ni bouton menu, ni bandes. Le lien d'évitement reste.
- **Sur téléphone** : la barre haute au chrome, qui porte le bouton menu (un Bouton d'icône seule `menu`, nommé « Ouvrir la navigation »), l'Écusson ou l'Emblème et le nom du Support, et à droite l'Assistant en Bouton d'icône seule (« Ouvrir l'Assistant ») ; la Barre latérale s'ouvre en tiroir par ce bouton. Il n'y a pas de barre d'onglets en bas sur le web.

<!-- exemple enveloppe:web -->

## Disposition

### App

Le grand chrome, l'Écusson à cheval, le coin, les bandes et la navigation basse restent sous « Club-house » ; le contenu y prend le relief doux, avec `space-16` à l'intérieur des Cartes et entre elles.

- De haut en bas : le grand chrome, le contenu clair qui défile dessous, la navigation basse collée au bas de l'écran.
- L'Écusson à cheval fait 56 px, dont la moitié sur le chrome (Fondation Écusson), posé à gauche avec la marge de l'écran.
- Le coin de 24 du contenu (`radius-corner`) est le **coin haut droit**, à l'opposé de l'Écusson posé à gauche (Signature 3, tranché par Victor, #21) ; les autres coins du contenu sont droits.
- Le petit groupe de bandes du chrome : trois bandes d'épaisseur 8, dans un cadre de 96 × 70 (Signatures), à droite du chrome, jamais sous l'Écusson ni sous le titre.
- Chaque destination de la navigation basse tient au moins `target-touch` (48 dp) dans les deux sens ; la barre respecte la zone sûre du bas de l'écran.

<!-- exemple enveloppe:app -->

### Web, grand écran

- Une grille de deux colonnes sur toute la hauteur de la fenêtre : la Barre latérale à gauche, à sa largeur (voir sa Fiche), fixe au défilement ; le contenu à droite, qui seul défile.
- Le contenu prend toute la largeur restante, avec un retrait de `space-32` sur les côtés et de `space-24` en haut et en bas (relevé sur le prototype de Webigestion, capture R1). Les blocs s'empilent avec un écart de `space-24`. L'écart est le même entre deux Cartes voisines. Une page de lecture ou de formulaire limite elle-même sa colonne (voir Formulaire en sections) ; une Table prend toute la largeur.
- Le contenu d'une page ordinaire a **quatre coins droits** : à côté d'une Barre latérale, sa limite avec le chrome est une ligne verticale nette. Sous l'en-tête au chrome d'un formulaire long, le contenu arrondit son coin haut droit, comme dans l'app (Fiche [En-tête de page](../composants/en-tete-de-page.md)).

### Web, téléphone

- Sous le point de rupture large, **1024 px** de fenêtre (arbitrage de Victor, #24 ; entre 768 et 1024 px une Barre latérale ouverte laisse moins de 800 px à une Table dense), la Barre latérale quitte la grille et passe en tiroir.
- La barre haute au chrome prend toute la largeur : le bouton menu à gauche, l'Écusson ou l'Emblème à sa taille de liste (24 px au moins, Fondation Écusson) puis le nom du Support, et l'Assistant à droite. Elle ne porte pas de bandes. Elle défile avec la page (arbitrage de Victor, #24 ; une barre collée en haut prend une part de l'écran que l'agrandissement du texte à 200 % rend trop grande).
- Le contenu clair se pose sous la barre haute, à coins droits, avec un retrait de `space-16`. Un formulaire long prolonge la barre haute par son en-tête au chrome, et le contenu y retrouve son coin haut droit.
- Le tiroir : la Barre latérale entière, à sa largeur, collée au bord gauche, sur toute la hauteur, par-dessus le contenu et sur le voile de la [Fenêtre](../composants/fenetre.md).

<!-- exemple enveloppe:telephone -->

### Web, page seule

- La barre haute au chrome prend toute la largeur, à la hauteur `control-height` augmentée de `space-12` en haut et en bas, avec un retrait de `space-32` (`space-16` sous 640 px de fenêtre). Elle défile avec la page, comme la barre haute du téléphone.
- Le contenu clair se pose dessous, centré, sur 880 px au plus (de quoi tenir la colonne de 720 px du [Formulaire en sections](formulaire-en-sections.md) et ses retraits ; 1048 px pour un formulaire de plusieurs sections, avec ses [Étapes](../composants/etapes.md) à gauche), avec un retrait de `space-32` (`space-16` sous 640 px de fenêtre), sur le fond `background` de toute la page.
- Le contenu a des coins droits, comme toute page ordinaire ; un formulaire de plusieurs sections y prend l'en-tête au chrome, avec son coin et ses bandes.
- Sur téléphone, le contenu prend toute la largeur sous la barre, comme dans la forme web.

<!-- exemple enveloppe:page-seule -->

## Comportement

- **Destination courante** : la route désigne l'entrée courante de la navigation (Barre latérale ou navigation basse) et le titre de l'écran. Une page de détail garde active l'entrée de sa liste (la fiche d'un Club garde « Clubs » actif).
- **Chargement** : la coquille ne charge pas. Seul le contenu passe par des [Squelettes](../composants/squelette.md) à la place de ses blocs ; une erreur de chargement est un [État vide](../composants/etat-vide.md) d'erreur dans le contenu, la navigation restant utilisable.
- **Tiroir (web, téléphone)** : le bouton menu ouvre la Barre latérale en tiroir modal. Le tiroir glisse depuis la gauche (`translate`, `duration-slow`, 280 ms, `easing-enter` ; à la fermeture `easing-exit`) ; sous `prefers-reduced-motion`, il apparaît sans mouvement (`reduced-motion-ignored`). Il se ferme par Échap, par son bouton « Fermer la navigation », par un clic sur le voile, et dès qu'on choisit une entrée. Il garde le focus tant qu'il est ouvert et le rend au bouton menu à sa fermeture (`modal-focus`). Au passage au-dessus du point de rupture, un tiroir ouvert se ferme et la Barre latérale reprend sa place.
- **Navigation basse (app)** : toucher la destination courante ramène à sa racine. La navigation basse reste visible sur les écrans de ses destinations.
- **Retour (app)** : le bouton de retour du chrome remonte d'un écran ; le geste et le bouton retour du système font de même.
- **Défilement** : dans l'app, le chrome reste en haut et le contenu clair défile dessous ; l'Écusson à cheval appartient au haut du contenu et part avec lui (arbitrage de Victor, #24 ; un Écusson fixe resterait posé sur les lignes du contenu). Rien n'apparaît en fondu à l'entrée d'un écran (`fade-in-on-entry`).
- **Page seule** : l'Emblème mène à l'accueil de l'Outil (la page de suivi du Portail Club) ; les écrans de détail y reviennent par le lien de retour de leur [En-tête de page](../composants/en-tete-de-page.md).
- **Annonce** : l'Annonce de l'Enveloppe porte les messages de tous les écrans ; un écran n'en pose pas une seconde.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 7.1, 7.3, 8.3, 8.5, 8.6, 9.1, 10.4, 10.7, 10.11, 12.6, 12.7, 12.8, 12.9, 13.8.

- **Repères (web)** : la Barre latérale est le `<header>` (repère `banner`) de la page, et sur téléphone la barre haute est ce même `<header>`, qui porte le bouton du tiroir ; la navigation est un `<nav aria-label="Navigation principale">`, dans la Barre latérale ; le contenu est dans `<main id="contenu" tabindex="-1">`, cible du lien d'évitement ; l'Annonce est sa propre région `aria-live`, hors de `<main>`. La page déclare `lang="fr"` (`missing-lang`) et un `<title>` qui donne le titre de la page puis le nom du Support, séparés par un tiret (« Clubs - Webigestion »).
- **Titres** : un seul `h1` par page, porté par l'En-tête de page ; le nom du Support dans la Barre latérale n'est pas un titre. Dans l'app, le titre de l'écran est l'en-tête sémantique de l'écran (`Semantics(header: true)`).
- **Ordre du focus (web)** : le lien d'évitement, puis la Barre latérale (Écusson s'il mène à l'accueil, entrées de navigation, « Ouvrir l'Assistant », personne connectée, « Se déconnecter »), puis le contenu. Sur téléphone : le lien d'évitement, le bouton menu, l'Assistant, puis le contenu ; le tiroir ouvert piège le focus et le rend au bouton menu.
- **Entrée courante** : `aria-current="page"` sur le web ; dans l'app, l'état sélectionné de la destination (`Semantics(selected: true)`), lu avec son libellé et son rang (« Clubs, onglet 2 sur 4 »).
- **Bouton menu** : `aria-expanded` dit l'état du tiroir, `aria-controls` le désigne ; le tiroir est un `<dialog>` modal nommé « Navigation principale ».
- **Écusson et Emblème** : décoratifs à côté du nom du Club ou du Support (`alt=""`, `ExcludeSemantics`) ; nommés par leur destination quand ils mènent à l'accueil (« Accueil du FC Exemple »), selon la Fondation Écusson (`missing-alt`).
- **Bandes et icônes de navigation** : les bandes sont masquées aux technologies d'assistance (`decorative-not-hidden`) ; une icône de navigation est décorative, son libellé la nomme. Un Compteur ajoute son nombre au nom de l'entrée (« Brouillons, 4 à relire »).
- **Agrandissement** : à 200 % du texte, aucun libellé de la navigation basse n'est tronqué ni plafonné (`text-scaling-blocked`), et le grand chrome grandit avec son titre ; sur le web, la page passe en mise en page téléphone avant tout défilement horizontal (RGAA 10.11).
- **Tests** : l'Enveloppe de l'app passe `meetsGuideline` (`meets-guideline`), celle du web passe axe-core (`axe-core`), tiroir ouvert et fermé.

## Exemple

L'exemple est décrit ici, sous l'identité Webisport et sous le Thème de référence « Jaune et bleu nuit ». Clubs et personnes sont fictifs.

- **App du FC Exemple, sous « Jaune et bleu nuit »** : le chrome bleu nuit porte le titre « Convocations » en Fjalla One capitales, blanc ; l'Écusson fictif des Planches, à cheval à gauche, sur sa pastille claire parce que son bord se perd sur le bleu nuit ; trois bandes à droite du chrome, l'une à l'accent jaune, les autres d'une teinte claire mêlée au bleu nuit (Signature 4). Le contenu clair arrondit son coin haut droit. En bas, la navigation au chrome : « Accueil », « Matchs », « Convocations », « Messages » ; « Convocations » en aplat jaune à encre foncée, son icône pleine ; un Compteur « 2 » sur « Messages ».
- **Tableau de bord du FC Exemple, sous « Jaune et bleu nuit »** : la Barre latérale bleu nuit, sans bandes, porte l'Écusson et « FC Exemple » ; l'entrée « Inscriptions » est une forme blanche à texte bleu nuit, un filet jaune au bord gauche ; sous la navigation, « Ouvrir l'Assistant » en Bouton à filet blanc ; au pied, la personne connectée. Le contenu, à coins droits, pose ses Cartes blanches sur le fond gris clair, à 24 px l'une de l'autre.
- **Webigestion, sous l'identité Webisport** : la Barre latérale bleue porte l'Emblème sur sa pastille blanche et « Webigestion » en Fjalla One capitales ; les entrées « Ma journée », « Clubs », « Brouillons » (avec un Compteur « 4 ») ; au pied, la Mention de démonstration et le Portrait « Fa » de l'Équipier connecté. Le contenu a des coins droits ; l'En-tête de page « Ma journée » porte le Bouton principal « Ajouter un Club ».
- **Le Portail Club de Webigestion, page seule** : la barre haute bleue porte l'Emblème sur sa pastille blanche et « Webisport » à gauche, « Nadia Ferrand » à droite ; dessous, le contenu clair centré porte l'En-tête de page « Votre Intégration », la Carte du FC Exemple, avec ses initiales « FE » sur le chrome de son Thème résolu, et la Barre de progression « Ce que le Club a terminé, 3 sur 17 ».
- **Webigestion sur téléphone** : la barre haute bleue porte le bouton menu, l'Emblème et « Webigestion » ; le contenu clair se pose dessous, à coins droits ; le bouton menu ouvre la Barre latérale en tiroir sur le voile.

```html
<body>
  <a href="#contenu">Aller au contenu</a>
  <!-- Barre latérale (.ws-sidebar), voir sa Fiche : elle porte le nav -->
  <nav aria-label="Navigation principale">…</nav>
  <main id="contenu" tabindex="-1">
    <!-- En-tête de page : le seul h1 de la page -->
  </main>
  <!-- Annonce : une seule région pour tout le Support -->
</body>
```

## À faire / À éviter

- **À faire** · Reflex · relecture : poser l'Écusson à cheval à gauche et arrondir le coin haut droit du contenu, dans l'app.
- **À faire** · Reflex · relecture `bands-misused` : un seul petit groupe de bandes, dans le grand chrome de l'app ou l'en-tête d'un formulaire long.
- **À éviter** · Reflex · relecture `bands-misused` : des bandes dans la Barre latérale ou sur une page ordinaire.
- **À éviter** · Reflex · relecture : un coin arrondi au contenu d'une page ordinaire du tableau de bord.
- **À éviter** · Reflex · relecture : une bulle de l'Assistant posée sur le contenu.
- **À faire** · Finish · relecture `active-icon-filled` : l'icône de la destination active pleine, les autres au contour.
- **À faire** · Floor · relecture `modal-focus` : un tiroir qui garde le focus, se ferme par Échap et rend le focus au bouton menu.
- **À éviter** · Floor · relecture `neo-placement` : Néo dans le chrome, la Barre latérale ou en tête d'un écran.
- **À éviter** · Floor · lint `emblem-on-club-support` : l'Emblème de Webisport dans l'Enveloppe d'un Support d'un Club.
- **À éviter** · Floor · relecture `powered-by-misplaced` : « Propulsé par Webisport » dans le chrome ou au pied de la Barre latérale d'un Club.
- **À éviter** · Floor · lint `gradient-or-glow` : une ombre floue sous la navigation basse, comme celle de la barre de l'app d'aujourd'hui.
- **À éviter** · Floor · lint `deprecated-element` : l'ancienne navigation `features/navigation/main_page`.
- **À éviter** · Reflex · relecture : une barre d'onglets en bas d'un Outil web sur téléphone.
- **À faire** · Reflex · relecture : la variante page seule pour un Outil sans navigation ; la forme web entière dès qu'il a deux destinations.
- **À éviter** · Reflex · relecture : la barre haute de la page seule au Thème du Club que montre le Portail ; elle reste à l'identité Webisport.

## Migration

Chaque Outil recode sa coquille. L'Enveloppe remplace `WSScaffold`, les deux navigations de l'app et la coquille du tableau de bord.

- **L'app** a `WSScaffold`, une barre basse configurable (`ConfigurableMainPage`, `ConfigurableBottomBar`) et encore l'ancienne navigation `features/navigation/main_page`, qui est retirée (section « Retirés » de l'[inventaire](../inventaire.md)).
- `WSScaffold` garde aujourd'hui sa barre fixe : l'Écusson à cheval, lui, part avec le contenu.
- Toucher la destination courante ramène déjà à sa racine dans l'app (`goBranch` avec `initialLocation`) : c'est gardé.
- **Le tableau de bord** a sa coquille Vuexy (`render_navigation`, une barre latérale repliable). Elle passe aujourd'hui en tiroir sous 768 px ; ce sera sous 1024 px.
- **Webigestion** n'a encore aucun code.
