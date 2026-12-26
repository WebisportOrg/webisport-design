# Règles du Socle

Les règles qui valent pour tout Support Webisport, quelle que soit sa Gamme. Chacune a un identifiant stable, un niveau, un ou plusieurs vérificateurs, un énoncé et sa source. Un garde-fou qui échoue donne l'identifiant de sa règle : on la retrouve ici, ou dans `outils/regles.md` ou `publication/regles.md`, en cherchant ce nom. La [Fiche Règles](fondations/regles.md) explique les niveaux, les Levées et le Cliquet.

<!-- provenance:debut -->
Ce fichier reprend le crible hallmark tel que Katalyx l'a déjà analysé (`docs/research/hallmark.md` du dépôt `katalyx-design`, numéros de `skills/hallmark/references/gates.md` du dépôt [Nutlope/hallmark](https://github.com/Nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92)), limité à ce qui vaut pour Webisport, et y ajoute les dérives nommées par les ADR. L'ADR 0016 a rejugé ce crible pour « Club-house ». Les ADR sont dans [docs/adr/](https://github.com/WebisportOrg/webisport-design/tree/main/docs/adr).
<!-- provenance:fin -->

### Lire ce fichier

- **Niveaux** (voir le [glossaire](https://github.com/WebisportOrg/webisport-design/blob/main/GLOSSARY.md)) :
  - **Floor** : l'accessibilité WCAG 2.2 AA, l'honnêteté, l'identité, la Rédaction de l'ADR 0009, l'emploi d'une Couleur de sujet, les dérives sans exception légitime, l'emploi d'un élément retiré. Une règle Floor bloque, et **aucune Levée ne l'autorise**. Une règle de style n'y entre que si aucun écran retenu n'en a besoin et si on ne lui trouve pas d'exception légitime (ADR 0016).
  - **Reflex** : un bon défaut qui a de vraies exceptions. Il bloque, sauf Levée. Une règle de style y est quand son abus défigure l'écran.
  - **Finish** : du soin. Il ne bloque jamais, et aucun automate ne le vérifie.
- **Vérificateurs**, un ou plusieurs par règle, séparés par une virgule :
  - `lint` : une règle ast-grep que `webisport-design verifier` lance dans un Support (ADR 0008) ;
  - `test` : un test du dépôt (chaîne des jetons, règle de dérivation, doc) ou d'un Support (`meetsGuideline`, axe-core) ;
  - `capture` : jugée sur une Planche ;
  - `relecture` : jugée par le relecteur sans contexte, puis par Victor.

  Une règle n'annonce que les vérificateurs qui la jugeront en v1. Une règle jugée à la relecture qui gagne une règle ast-grep passe à `lint` sans changer d'identifiant.
- **Identifiant** : en anglais ASCII, en minuscules et tirets, unique dans les trois `regles.md` du design system (récit 34). La règle ast-grep qui juge la règle porte le même nom. Un identifiant n'est **jamais renommé ni réemployé** : une règle retirée garde sa ligne, avec « Retirée » en tête de son énoncé.
- **Source** : l'ADR, le numéro hallmark, le récit de la spec #15 ou la Fiche qui a décidé la règle.

## Floor

Ces règles bloquent, et aucune Levée ne les autorise. Quand l'une d'elles bloque, s'arrêter et le signaler.

### Accessibilité

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `contrast-pairs` | Floor | test | Chaque rôle de couleur déclare ses paires de contraste, calculées en WCAG 2 sur les hex émis, dans chaque permutation de Gamme et de Thème : 4,5:1 pour un texte, 3:1 pour un élément non textuel. Une paire sous son seuil fait échouer `pnpm design:tokens`. Une paire non déclarée ne se pose pas. | ADR 0004, 0009 ; hallmark 40 |
| `meaning-by-color-alone` | Floor | relecture | Aucun sens n'est porté par la couleur seule : une icône ou un texte le double. Une erreur porte toujours une icône et un texte, parce que le rouge d'erreur est proche de celui de certains Clubs. WCAG 1.4.1. | ADR 0009 ; récit 42 |
| `touch-target-too-small` | Floor | test | Une cible fait au moins 48 × 48 dp dans les apps, 24 × 24 px dans le tableau de bord et sur le web, par son dessin ou par une zone élargie. WCAG 2.5.8. | ADR 0009 |
| `focus-ring` | Floor | relecture | Tout élément interactif a un anneau de focus visible de 2 px, décalé de 2 px, dans le rôle de focus fixe du Socle, jamais pris au Thème du Club, et instantané (jamais en fondu). WCAG 2.4.7, 2.4.11. | ADR 0009 ; hallmark 6, 15 |
| `outline-none` | Floor | lint | Jamais `outline: none` (ni `outline: 0`) sans un anneau de remplacement visible dans la même règle : un `outline` non nul, une `box-shadow` ou une bordure ; `outline-offset`, `outline-color` ou `outline-width` seuls ne remplacent rien. | ADR 0009 ; récit 59 |
| `text-scaling-blocked` | Floor | relecture | L'agrandissement du texte par le système n'est jamais bloqué ni plafonné, et un écran tient 200 %. WCAG 1.4.4. | ADR 0009 |
| `reduced-motion-ignored` | Floor | relecture | Sous le mouvement réduit, une transition est instantanée, ou un fondu d'opacité de 100 ms au plus. WCAG 2.3.3. | ADR 0009 ; hallmark 7 |
| `auto-moving-content` | Floor | relecture | Rien ne défile, ne clignote ni ne change seul sans pause possible. WCAG 2.2.2. | ADR 0009 ; hallmark 18 |
| `icon-button-without-name` | Floor | lint | Un bouton fait d'une seule icône a un nom accessible, un verbe et son objet (« Fermer la fiche »). | ADR 0009 ; récit 59 |
| `decorative-not-hidden` | Floor | relecture | Les bandes, les icônes décoratives et l'ombre dure sont masquées aux technologies d'assistance. | ADR 0009 |
| `missing-alt` | Floor | lint | Toute image publiée a un texte alternatif, vide si elle est décorative. L'Écusson se dit « Écusson du <Club> », et il est décoratif à côté du nom du Club. WCAG 1.1.1. | ADR 0009 ; récit 59 |
| `missing-lang` | Floor | test | Une page ou un document déclare sa langue (`lang="fr"`). WCAG 3.1.1. | ADR 0009 |
| `modal-focus` | Floor | relecture | Une modale garde le focus, se ferme avec Échap et rend le focus à son déclencheur. WCAG 2.4.3. | ADR 0009 |

### Honnêteté

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `nothing-invented` | Floor | relecture | Rien d'inventé dans un Support publié : ni chiffre, ni fonction, ni témoignage, ni promesse sans preuve du catalogue `fonctions-et-preuves.md` (par exemple « temps réel »). | ADR 0001, 0009 ; hallmark 8, 46a |
| `placeholder-published` | Floor | lint | Un fait manquant s'écrit `[À compléter]` dans un brouillon, et n'est jamais publié. | ADR 0009 |
| `fake-success` | Floor | relecture | Aucun état de succès sans l'action qui le justifie : « Envoyé » ne s'affiche qu'après la réponse du serveur. | hallmark 70 |
| `generated-imagery` | Floor | relecture | Aucune image générée dans un Support publié : ni avatar, ni photo, ni illustration produite par un modèle d'image. L'Emblème, Néo et les glyphes métier sont tracés en vecteur. | ADR 0001, 0010 |
| `demo-data-unmarked` | Floor | relecture | Toute donnée fictive, voix ou image de synthèse porte la Mention de démonstration. | ADR 0010 ; récit 103 |

### Identité et Signatures

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `hardcoded-color` | Floor | lint | Aucune couleur hors des rôles : ni hex, ni `Color(0x…)`, ni `rgb()`, ni classe Tailwind que le pont ne définit pas, ni couleur de Material (`Colors.green`). Une couleur lue dans les données (celle d'une Étiquette, choisie par le Club) n'est pas écrite dans le code : elle passe, sans repli en dur. | ADR 0002, 0008 ; hallmark 48, 74 |
| `foreign-font` | Floor | lint | Aucune police hors de Fjalla One et DM Sans, qui viennent du paquet : ni `google_fonts`, ni import Google Fonts, ni `font-family` en dur. Les E-mails du club gardent la pile du système. | ADR 0002, 0008 ; hallmark 1 |
| `manual-role-override` | Floor | lint | Aucun rôle de couleur surchargé à la main : ni `copyWith(primary:)` ni `ColorScheme.fromSeed`, ni variable `--ws-*` redéfinie hors du bloc injecté depuis le Thème résolu. | ADR 0004, 0008 |
| `raw-club-color` | Floor | relecture | Un Support d'un Club n'emploie que le Thème résolu, jamais une des deux couleurs saisies par le Club. La couleur que le Club donne à une valeur de classement (le secteur d'un partenaire) n'est pas une couleur de son Thème : elle ne sert qu'à l'Étiquette de cette valeur. | ADR 0004, 0006 ; récit 53 |
| `accent-as-error` | Floor | lint | L'accent (et le rouge `#DA1212`) ne signale jamais une erreur : une erreur prend le rôle `error`. | ADR 0002, 0008 ; récit 42 |
| `crest-altered` | Floor | lint | L'Écusson n'est ni recoloré, ni filtré, ni ombré dans le code (`ColorFiltered`, `filter`, ombre). | ADR 0004, 0008 |
| `crest-misplaced` | Floor | relecture | L'Écusson n'est ni recadré, ni déformé, ni placé dans les bandes ; il garde sa zone de protection, et se pose sur une pastille claire quand son fond ne le porte pas (voir [Écusson](fondations/ecusson.md)). | ADR 0004 |
| `emblem-on-club-support` | Floor | lint | L'Emblème et Néo ne sont jamais référencés sur un Support à l'identité d'un Club. | ADR 0001, 0008, 0010 |
| `emblem-altered` | Floor | relecture | L'Emblème et Néo ne sont ni recolorés, ni mis en dégradé, ni répétés en motif, ni placés dans les bandes ou à côté d'un Écusson, ni redessinés à la volée ; l'Emblème fait au moins 24 px avec une zone d'un quart de sa taille, Néo au moins 96 px. | ADR 0010 |
| `neo-placement` | Floor | relecture | Néo est un Guide : tutoriels, aide, carton de fin. Jamais en tête d'une page, dans un état vide ni dans une bulle de promesse ; sur fond foncé tant que sa variante aux membres bleu nuit n'est pas validée. | ADR 0010 |
| `powered-by-misplaced` | Floor | relecture | Sur un Support d'un Club, Webisport n'apparaît que par « Propulsé par Webisport », à ses places fixes (écran « À propos », pied du Menu de l'app, pied du Site public, pied des E-mails, fiches des stores), jamais dans le chrome ni à côté de l'Écusson. | ADR 0001 |
| `token-source` | Floor | test | Un jeton de la source a un nom en anglais ASCII en kebab-case sans mot d'état, une couleur en hex `srgb`, et un rôle a sa `$description`, son usage et ce qu'il faut éviter. Une valeur libre est marquée « à arbitrer » avec sa provenance. | ADR 0006 ; récits 9 à 11 |
| `museum-decor` | Floor | lint, test | Les jetons du Décor du Musée ne vivent que dans `decor.tokens.json`, ne sortent qu'en Dart, et ne s'emploient que dans la visite spatiale peinte. | ADR 0005, 0006 ; récit 17 |
| `narrow-nbsp-unreplaced` | Floor | lint | Un format de nombre maison remplace l'espace fine insécable U+202F par l'insécable U+00A0 : DM Sans n'a pas le glyphe. | ADR 0005, 0008 ; récit 36 |
| `deprecated-element` | Floor | lint | Aucun élément retiré d'un inventaire (sections « Retirés » de `outils/inventaire.md` et `publication/inventaire.md`) : `WhiteButton`, `GreenButton`, `StatusMessage`, l'ancienne navigation, `confirm()` et `alert()` natifs, `.webisport-*`, tout « Badge ». | ADR 0012 ; récit 58 |

### Dérives

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `gradient-or-glow` | Floor | lint | Ni dégradé, ni halo, ni bokeh, ni flou d'arrière-plan, ni ombre colorée. Le relief doux passe par son jeton seulement, comme l'ombre dure verte de « Présent » dans l'app (`shadow-hard-success`), seule ombre à la couleur d'un sujet. Le remplissage sous une courbe est un aplat léger. | ADR 0001, 0008, 0016 ; hallmark 2a, 29 |
| `emoji-as-icon` | Floor | lint | Aucun émoji en guise d'icône. | ADR 0008 ; hallmark 30a |
| `foreign-icon-family` | Floor | lint | Une seule famille d'icônes, Material Symbols Rounded (graisse 400, contour, plein pour l'état actif), et les glyphes métier redessinés sur sa grille : ni Tabler, ni Dashicons, ni Lucide, ni Octicons, ni `Icons.` classique, ni les trois anciennes polices de l'app (`Webi2`, `WebisportIcons`, `WSIconsV3`), ni `Webi2`. | ADR 0005, 0008 ; hallmark 30b |
| `spaced-capitals` | Floor | relecture | Aucun libellé en capitales espacées : les capitales de Fjalla One gardent un interlettrage nul. | hallmark 54, 67 |
| `unicode-styled-text` | Floor | relecture | Aucun texte en lettres stylées d'Unicode (« gras mathématique ») : un lecteur d'écran le lit lettre à lettre. | ADR 0009 ; état des lieux |

### Rédaction

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `formal-address` | Floor | lint, relecture | Les Supports vouvoient, notifications push comprises, sans exception pour les mineurs. Seul l'Assistant tutoie la personne qu'il aide, dans les fichiers que `webisport-design.json` déclare et sous le repère `tutoiement: Assistant` (sa Fiche) ; ce qu'il prépare pour un Parent vouvoie. | ADR 0009 ; récit 59 ; #97 |
| `french-typography` | Floor | lint | Typographie française : insécable avant « ; : ! ? » et dans les « », apostrophe typographique, U+00A0 dans les nombres. Hors code et hors texte dans une autre langue. | ADR 0009 |
| `middle-dot` | Floor | lint | Aucun point médian, ni en écriture inclusive abrégée ni en séparateur : une tournure neutre le remplace. | ADR 0009 ; hallmark 63 |
| `empty-words` | Floor | lint | Aucune expression de la liste fermée des mots creux, tenue dans [Rédaction](fondations/redaction.md). | ADR 0009 ; hallmark 19 |
| `emoji-in-text` | Floor | lint | Aucun émoji dans un texte, notification push comprise. | ADR 0009 ; récit 59 |
| `uppercase-in-source` | Floor | lint | Le texte s'écrit en casse normale dans la source ; les capitales de la Signature 1 viennent du style (`text-transform`), jamais de `toUpperCase()`, `strtoupper()`, `mb_convert_case()` en capitales ni de capitales tapées. Deux exceptions, nommées : le portage PHP de la règle des deux lettres (Fiche Portrait), dans la fonction ou la méthode qui la porte, nommée `initial`, `initials`, `…_initials` ou `…Initials`, vérifié sur `initiales/vecteurs.json` ; et une image produite par le paquet (les SVG des stores, `@webisport/design/crest-templates`), dont le moteur de rendu peut ignorer le style, avec la casse d'origine en `aria-label`. | ADR 0009 ; récit 59 ; #54, #65 |

### E-mails du club

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `email-web-font` | Floor | test | Un e-mail n'emploie que la pile de polices du système, jamais une police web : c'est l'exception nommée à la Signature 1. | ADR 0001, 0010 |
| `email-images` | Floor | relecture | Un e-mail n'a aucune image ni icône hormis l'Écusson, et ses couleurs sont des hex inlinés du Thème résolu et de la table du Socle. | ADR 0010 |

## Reflex

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `context-vocabulary` | Reflex | lint | Le vocabulaire de `webisport-context/GLOSSARY.md` : un terme « _Avoid_ » est signalé, depuis une liste générée de ce fichier, jamais recopiée (« Parent », pas « tuteur »). | ADR 0009 ; récit 60 |
| `email-spelling` | Reflex | lint | On écrit « e-mail », jamais « email » ni « mail ». | ADR 0009 |
| `who-speaks` | Reflex | relecture | Sur un Support d'un Club, l'interface ne dit ni « je » ni « nous » : elle décrit ce qui se passe, et nomme le Club quand il faut un émetteur. Webisport ne dit « nous » que sur ses propres Supports. | ADR 0009 |
| `aligned-figures` | Reflex | relecture | Tout chiffre qui s'aligne (montant, score, colonne, Boîte de chiffres) est en Fjalla One avec `tnum` ; DM Sans n'a pas de chiffres tabulaires. | ADR 0005 |
| `hardcoded-radius` | Reflex | lint | Un rayon prend un rôle de rayon de sa Gamme : ni valeur littérale, ni classe de rayon hors du pont. | ADR 0005, 0008 |
| `hardcoded-spacing` | Reflex | lint | Une marge, un écart ou un retrait prend un cran d'espacement (2, 4, 8, 12, 16, 24, 32, 48) ; 1 à 3 px vivent dans le trait et le focus. | ADR 0005, 0008 ; hallmark 24a |
| `hard-shadow-misused` | Reflex | relecture | L'ombre dure ne va que sous une Boîte de chiffres : chiffres d'un match, ou seul chiffre mis en avant d'un écran. Dans l'app, elle va aussi sous la date d'une carte de match ou d'événement et d'une vignette, sous les jours du Sélecteur de jours, et sous les deux Boutons de réponse (« Présent », « Absent »). Jamais avec le relief doux. | ADR 0001, 0005, 0016 ; #99 |
| `card-kit` | Reflex | relecture | Pas de Carte dans une Carte. Une rangée de Cartes égales porte des chiffres ou des étapes, jamais de simples arguments. | ADR 0005, 0010, 0016 ; hallmark 3, 4 |
| `icon-on-tinted-disc` | Reflex | relecture | Une pastille à trois endroits seulement : chiffres clés, étapes, états vides ; à la Teinte du Thème ou au Lavis de son sujet. | ADR 0005, 0016 ; hallmark F |
| `bands-misused` | Reflex | relecture | Un petit groupe de bandes au plus par écran des Outils, aux lieux que donne la Fiche [Signatures](fondations/signatures.md), jamais sous un titre, sauf dans l'en-tête de l'app, où elles sont rognées par le contenu et s'effacent devant un « + ». Les grandes bandes restent au bloc en Affiche, au Studio et à l'écran de démarrage. | ADR 0005, 0010, 0016 ; #99 |
| `fade-in-on-entry` | Reflex | relecture | Aucun contenu ne se met en scène à son arrivée. | ADR 0016 ; hallmark 12 |
| `template-arrow` | Reflex | relecture | Pas de flèche collée à un libellé (« Ouvrir → », « Suite → ») : un lien se nomme par ce qu'il ouvre. | ADR 0016 ; hallmark 10, 63 |
| `colored-title-word` | Reflex | relecture | Aucun mot d'un titre mis en valeur par la couleur, la graisse, l'italique ou un surlignage. | ADR 0016 ; hallmark 3, 38iii |
| `soft-relief-misused` | Reflex | relecture | Le relief doux va sous les Cartes et sous ce qui flotte sur la page (Menu, liste ouverte, Annonce, Bouton rond de l'app) ; jamais sous un autre Bouton, un Champ, un Statut ou une Étiquette. La Fenêtre et le Panneau modal gardent leur voile. | ADR 0016 ; #99 |
| `accent-is-rare` | Reflex | relecture | L'accent se limite au filet de l'entrée active, au trait oblique, aux bandes et, dans les apps, à l'onglet actif de la navigation basse, au bord haut des publications, des actualités et des projets, et au filet des entrées du Menu. Le Bouton principal est au chrome. Un accent quasi blanc ne sert que sur le chrome : sur fond clair, on prend `theme-mark`. | ADR 0015, 0016 ; #99 |
| `transition-properties` | Reflex | relecture | Une transition porte la position, l'opacité ou la couleur, jamais la taille ni `all`. | ADR 0016 ; hallmark 2 |
| `bounce` | Reflex | relecture | Pas de rebond ni de dépassement sur un état d'interface. | hallmark 12 |
| `dark-theme` | Reflex | relecture | Pas de thème sombre en v1 : les apps, le tableau de bord et la Publication restent clairs. | ADR 0005 |
| `one-main-information` | Reflex | relecture | Un écran a une seule information principale, en tête de son contenu, marquée par le moyen de sa Gamme (dans les Outils, la Carte Mise en avant). Vaut pour un écran où l'on traite une chose (une Tâche, un match à préparer). Un écran d'ensemble (accueil, liste, statistiques, fiche à Onglets) en est dispensé. | ADR 0014, 0016 ; Fondation Hiérarchie |
| `composed-accessible-name` | Reflex | relecture | Sur le web, un nom accessible fait de plusieurs morceaux (un chiffre et son libellé, une entrée et son Compteur, une étape et son état) s'écrit en un seul texte masqué visuellement, et les morceaux visibles sont masqués aux technologies d'assistance (`aria-hidden="true"`) : Chromium insère une espace avant tout morceau rendu comme un bloc (« 3 Inscriptions non démarrées , Voir »). Le texte masqué reprend tout le texte visible, dans son ordre (WCAG 2.5.3). | ADR 0009 ; #55 |
| `block-opens-with-heading` | Reflex | relecture | Un Bloc d'un écran s'ouvre par un vrai titre, au style de titre de sa Gamme, jamais par un texte en gras ou au corps de texte. | ADR 0014 ; Fondation Hiérarchie |

## Finish

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `two-filled-buttons` | Finish | relecture | Deux boutons pleins ne se côtoient pas : une seule action principale par vue. | hallmark F |
| `widow` | Finish | relecture | Pas de mot seul sur la dernière ligne d'un titre ou d'un paragraphe court. | hallmark F |
| `heading-levels` | Finish | relecture | Les titres ne sautent pas de niveau. | hallmark F |
| `block-order` | Finish | relecture | Les Blocs d'un écran suivent l'ordre agir, contexte, relations, historique : l'information principale en tête, l'historique en dernier. | ADR 0014 ; Fondation Hiérarchie |
