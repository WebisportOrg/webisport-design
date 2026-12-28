---
name: design-system
description: "Applique le design system Webisport à toute tâche qui touche un Support (écran d'une app Flutter, du tableau de bord ou de Webigestion, page d'un Site public ou de webisport.com, E-mail du club, contenu de webisport-studio, texte d'interface, couleur, police, icône, Écusson) : quoi charger selon le Support et sa Gamme, le Floor qui bloque, la commande design:check et le relecteur. À charger avant d'écrire ou de modifier un écran, un Composant, un texte d'interface, un jeton, une icône ou une animation."
version: 0.16.0
---

<!--
Les trois sections Floor ci-dessous sont la copie exacte des sections « ## Floor » de
doc/socle/regles.md, doc/outils/regles.md et doc/publication/regles.md, leurs liens écrits depuis
ce dossier : un test du dépôt webisport-design (coherence/floor.ts) échoue si elles divergent. Ne
jamais les éditer ici : éditer docs/design-system/<partie>/regles.md dans webisport-design, puis
recopier. La version ci-dessus est celle de @webisport/design, que `pnpm release` aligne ;
`webisport-design init` copie ce skill dans le Support, à cette version.
-->

# Le design system Webisport

Le design system dit ce qui fait qu'un écran, une page, un e-mail ou une vidéo se reconnaît comme Webisport, ou comme le Club qui l'emploie : un **Socle** commun et deux **Gammes**, Outils (les apps, le tableau de bord, Webigestion) et Publication (les Sites publics, webisport.com, les contenus du Studio). Ce skill embarque sa doc dans [`doc/`](doc/README.md), à la version du paquet `@webisport/design` du Support : il dit quoi y charger, ce qui bloque, et comment vérifier.

## Avant d'écrire

- **Ne jamais choisir une couleur, une police, une taille, un espacement, un rayon, une ombre ou une durée soi-même** : prendre un rôle de la Gamme, par les variables `--ws-*`, les classes du pont Tailwind (`bg-surface`, `text-colored-text`, `rounded-card`), ou les constantes et le `ThemeData` de `webisport_design` en Dart.
- **Savoir sa Gamme et son identité** : elles sont écrites dans `webisport-design.json`, à la racine du Support (`range`, `identity`). Ne charger que le Socle et sa Gamme.
- **Savoir sa direction**, que la Gamme décide. Ne jamais mélanger les deux :
  - **Outils : « Club-house »** (ADR 0016), claire, colorée et aérée. La couleur du Club est partout (chrome, Teinte du Thème, touches d'accent) ; toute autre couleur désigne un sujet, le même sur tous les écrans ; un relief doux unique sous les Cartes ; de l'air ; les chiffres clés en Cartes égales en tête d'un écran d'ensemble ; un mouvement qui répond à un geste, rien au chargement.
  - **Publication : « Programme »** (ADR 0010), celle des écrans de match d'origine : chrome en haut, coin de 24 px, un seul bloc en Affiche, « Journal » pour lire. Elle ne vaut plus pour les Outils. Les règles du Socle, assouplies par l'ADR 0016, s'appliquent aussi ici.
- **Sur un Support d'un Club** (`identity: club`) : n'employer que le **Thème résolu** du Club, jamais une des deux couleurs qu'il a saisies, jamais un hex recopié ; ni l'Emblème ni Néo, qui sont à Webisport ; Webisport n'y apparaît que par « Propulsé par Webisport », à ses places fixes. L'Écusson du Club s'emploie tel quel, sans filtre, sans ombre, sur une pastille claire si son fond ne le porte pas.
- **Lire le statut** d'une Fiche : **Brouillon** veut dire que ses valeurs peuvent changer ; **Spécifiée**, que la Fiche est complète mais le code peut manquer ; seule **Prête** garantit un Composant éprouvé.
- **Un fait manquant** s'écrit `[À compléter]` dans un brouillon, jamais une valeur plausible : rien n'est inventé, et `[À compléter]` n'est jamais publié.

## Quoi charger

Charger seulement ce que la tâche demande. Les chemins partent du dossier de ce skill.

| Support | Gamme et direction | Identité | Charger d'abord |
|---|---|---|---|
| Une Application de Club (Flutter, dépôt des Applications) | Outils, « Club-house » | club | [règles du Socle](doc/socle/regles.md), [règles des Outils](doc/outils/regles.md), puis [l'inventaire des Outils](doc/outils/inventaire.md) ; le `ThemeData` de `webisport_design`, construit depuis le Thème résolu en cache ou le Thème de mise en service |
| Le tableau de bord d'un Club (plugin WordPress) | Outils, « Club-house » | club | idem ; les variables `--ws-*` injectées depuis le Thème résolu, et la copie du paquet dans `assets/vendor/webisport-design/` (`webisport-design sync`) |
| Webigestion | Outils, « Club-house » | webisport | idem ; `@webisport/design/tailwind.css` et l'identité Webisport, sans Thème de Club |
| Le Site public d'un Club (plugin, Elementor) | Publication, « Programme » | club | [règles du Socle](doc/socle/regles.md), [règles de la Publication](doc/publication/regles.md), puis [l'inventaire de la Publication](doc/publication/inventaire.md) ; le kit Elementor reçoit ses couleurs et ses polices du Thème résolu |
| webisport.com | Publication, « Programme » | webisport | idem, à l'identité Webisport |
| Un contenu de `webisport-studio` (vidéo, visuel, présentation) | Publication, « Programme » | webisport, ou club pour un contenu consacré à un Club | idem ; un contenu consacré à un Club porte son Thème, sans Emblème ni Néo, et finit par « Propulsé par Webisport » |
| Un E-mail du club (plugin) | Socle | club | [Rédaction](doc/socle/fondations/redaction.md) et la table des valeurs des E-mails du paquet (`email/valeurs.json`, copiée en `email/valeurs.php`) : le gabarit n'inline que ces valeurs et les hex du Thème résolu |

| Tâche | Charger |
|---|---|
| Couleur, contraste, Thème du Club, couleur d'un sujet, teinte d'une Étiquette | [Couleur](doc/socle/fondations/couleur.md) |
| Police, taille, titre, chiffres | [Typographie](doc/socle/fondations/typographie.md) |
| Écusson du Club | [Écusson](doc/socle/fondations/ecusson.md) |
| Capitales, chrome, trait oblique, coin, bandes, ombre dure | [Signatures](doc/socle/fondations/signatures.md) |
| Texte d'interface, notification, e-mail | [Rédaction](doc/socle/fondations/redaction.md) |
| Focus, clavier, lecteur d'écran, cible, mouvement | [Accessibilité](doc/socle/fondations/accessibilite.md) |
| Ordre d'un écran ou d'une fiche, information principale, Blocs titrés | [Hiérarchie](doc/socle/fondations/hierarchie.md) |
| Relief doux, plans, filet, point focal, voile | [Élévation](doc/socle/fondations/elevation.md), puis celle de la Gamme ([Outils](doc/outils/fondations/elevation.md)) |
| Air d'une Carte, d'une ligne, d'une Table, écarts entre les blocs, arrondis | [Espacement](doc/socle/fondations/espacement.md) |
| Survol, ouverture, glissement, animation | [Mouvement](doc/socle/fondations/mouvement.md) |
| Courbe, barres, anneau de répartition, séries (Outils) | [Graphiques](doc/outils/fondations/graphiques.md) |
| Un garde-fou qui échoue, une Levée, le Cliquet | [Règles](doc/socle/fondations/regles.md) |
| Il manque un Composant ou une variante | [le README de la doc](doc/README.md), puis l'inventaire et les gabarits de la Gamme |
| Relecture avant PR | [relecteur.md](relecteur.md) |

Pour une règle qui échoue, chercher son identifiant dans les trois `regles.md` : il est unique dans tout le design system.

## La boucle de vérification

1. **Vérifier** : `npm run design:check` (ou `pnpm design:check`). Le script, écrit par `webisport-design init --gamme <outils|publication> [--identite <webisport|club>]`, lance `webisport-design verifier` : le lint des règles Floor et Reflex (ast-grep, sur le Dart, le PHP, le JS, le CSS et le TSX) à travers le Cliquet, le contrôle des Levées, et l'accord entre la version de ce skill et celle de `@webisport/design`.
2. **Corriger** ce qui échoue, à partir de l'identifiant de la règle et de sa Fiche.
3. **Recommencer** jusqu'au vert. Une tâche qui touche un Support ne se rend pas avec `design:check` rouge : en CI, il bloque le déploiement.
4. **Faire relire** : une fois `design:check` vert, lancer le relecteur sans contexte avec [relecteur.md](relecteur.md). Traiter ses constats, ou dire pourquoi l'un d'eux est écarté.
5. **Ouvrir la PR** avec la section « Avis du relecteur », et des captures des écrans touchés. Une PR qui touche une Signature le dit en tête de sa description.

Deux hooks de Claude Code, écrits par `init`, tiennent la boucle en cours de route : après chaque `Edit` ou `Write`, le Floor du fichier touché est vérifié ; à la fin du tour, les fichiers modifiés de la branche le sont, et l'arrêt est refusé une première fois tant qu'ils échouent. Ils ne remplacent pas `design:check`. Quand le Cliquet baisse un compte de `webisport-design.json`, la réécriture du fichier fait partie du diff : la garder.

Pour monter le paquet : épingler la nouvelle version exacte de `@webisport/design`, relancer `npx webisport-design init --gamme <gamme>` (qui recopie ce skill à la même version et liste les règles nouvelles, retirées, reformulées ou passées à un autre niveau), `npx webisport-design sync` dans un Support PHP, puis absorber l'existant des règles nouvelles avec `npx webisport-design verifier --absorber=<règle>`, le tout dans la même PR. Une règle déjà active n'absorbe plus rien : son infraction se corrige.

## Quand une règle bloque

**Un garde-fou qui échoue ne se contourne pas : s'arrêter et le signaler.**

- **Une règle Floor** n'a jamais de Levée : pas de `ast-grep-ignore`, pas de `levée:`, pas de détour par un autre nom, pas d'entrée ajoutée à la main dans le Cliquet. S'arrêter, dire quelle règle bloque et pourquoi aucun rôle ni aucune Fiche ne permet de faire la tâche, et laisser Victor trancher. Une seule exception, le tutoiement de l'Assistant : ses fichiers sont déclarés dans `webisport-design.json` et chaque texte porte le repère `tutoiement: Assistant` ([sa Fiche](doc/outils/composants/assistant.md)). Ne jamais déclarer un autre fichier, ni poser le repère sur un texte destiné à un Parent.
- **Une règle Reflex** admet une Levée quand l'exception est réelle : `ast-grep-ignore: <identifiant> — <raison>` sur la ligne au-dessus, pour une règle vérifiée par le lint ; `levée: <identifiant> — <raison>` à côté du code, pour une règle jugée à la relecture. Une raison d'au moins 24 caractères, propre à cet endroit, jamais recopiée d'une autre Levée.
- **Aucun Composant ne convient** : coder le besoin dans le Support, avec des rôles existants. Un Composant ne naît qu'au deuxième Support de la Gamme qui en a besoin : on le propose alors par une issue sur `webisport-design`.

## Floor du Socle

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
| `crest-misplaced` | Floor | relecture | L'Écusson n'est ni recadré, ni déformé, ni placé dans les bandes ; il garde sa zone de protection, et se pose sur une pastille claire quand son fond ne le porte pas (voir [Écusson](doc/socle/fondations/ecusson.md)). | ADR 0004 |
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
| `empty-words` | Floor | lint | Aucune expression de la liste fermée des mots creux, tenue dans [Rédaction](doc/socle/fondations/redaction.md). | ADR 0009 ; hallmark 19 |
| `emoji-in-text` | Floor | lint | Aucun émoji dans un texte, notification push comprise. | ADR 0009 ; récit 59 |
| `uppercase-in-source` | Floor | lint | Le texte s'écrit en casse normale dans la source ; les capitales de la Signature 1 viennent du style (`text-transform`), jamais de `toUpperCase()`, `strtoupper()`, `mb_convert_case()` en capitales ni de capitales tapées. Deux exceptions, nommées : le portage PHP de la règle des deux lettres (Fiche Portrait), dans la fonction ou la méthode qui la porte, nommée `initial`, `initials`, `…_initials` ou `…Initials`, vérifié sur `initiales/vecteurs.json` ; et une image produite par le paquet (les SVG des stores, `@webisport/design/crest-templates`), dont le moteur de rendu peut ignorer le style, avec la casse d'origine en `aria-label`. | ADR 0009 ; récit 59 ; #54, #65 |

### E-mails du club

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `email-web-font` | Floor | test | Un e-mail n'emploie que la pile de polices du système, jamais une police web : c'est l'exception nommée à la Signature 1. | ADR 0001, 0010 |
| `email-images` | Floor | relecture | Un e-mail n'a aucune image ni icône hormis l'Écusson, et ses couleurs sont des hex inlinés du Thème résolu et de la table du Socle. | ADR 0010 |

## Floor de la Gamme Outils

Ces règles bloquent, et aucune Levée ne les autorise.

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `meets-guideline` | Floor | test | Les tests de widgets d'une app passent `meetsGuideline` : taille des cibles (`androidTapTargetGuideline`, `iOSTapTargetGuideline`), cibles nommées (`labeledTapTargetGuideline`) et contraste du texte (`textContrastGuideline`). | ADR 0009 ; récit 84 |
| `axe-core` | Floor | test | Une page web des Outils (tableau de bord, Webigestion) passe axe-core sans violation. | ADR 0009 ; récit 97 |
| `colored-text-role` | Floor | relecture | Sur fond clair, ce qui porte la couleur du Club (un lien, un onglet actif, un texte coloré ou son filet) prend `colored-text`, dérivé du chrome, jamais l'accent ni une teinte de l'accent. Un filet à la couleur d'un sujet relève de `one-color-one-subject` : celui d'une Carte de chiffres (l'aplat du sujet, ou `chrome` pour le sujet Club), d'un Avis ou d'un élément du Calendrier (l'encre de son état). Le filet d'une entrée du Menu de l'app et le bord vif d'une Carte, décoratifs, relèvent d'`accent-is-rare` : ils prennent `theme-mark`. Les liens d'un partenaire, dans l'app, prennent leurs `partner-link-*`. | ADR 0005, 0015 ; #55, #65 |
| `one-color-one-subject` | Floor | relecture | Une Couleur de sujet ne désigne que son sujet ; sans sujet, on prend le neutre ou la couleur du Club. Un Bouton n'en prend une que pour répondre « Présent » ou « Absent » dans l'app. La couleur qu'un Club donne à une Étiquette, et le fond que l'auteur donne à sa publication, ne sont ni une Couleur de sujet ni un état : ce sont des choix, qui ne disent rien et ne servent nulle part ailleurs. Les liens d'un partenaire, dans l'app, ont leurs couleurs fixes (`partner-link-*`), qui ne disent rien non plus et ne servent qu'à eux. | ADR 0015, 0016 |
| `status-with-icon` | Floor | relecture | Un Statut porte toujours une icône et un mot. | ADR 0015, 0016 |

## Floor de la Gamme Publication

Ces règles bloquent, et aucune Levée ne les autorise.

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `club-content-theme` | Floor | relecture | Un contenu consacré à un Club (visuel de match, captures stores, vidéo du Club) porte le Thème de ce Club, sans Emblème ni Néo, et se termine par « Propulsé par Webisport ». | ADR 0010 |
| `feature-without-proof` | Floor | relecture | Une fonction montrée vient du catalogue `fonctions-et-preuves.md`, et une capture de la démo porte la mention « données de démonstration ». | ADR 0009, 0010 |
| `elementor-kit-unlocked` | Floor | relecture | Le kit Elementor d'un Site public reçoit ses couleurs et ses polices du Thème résolu ; le Rédacteur n'y choisit ni couleur ni police. | ADR 0010 ; récits 90, 91 |
| `web-page-axe` | Floor | test | Une page du Site public ou de webisport.com passe axe-core sans violation. | ADR 0009 ; récit 97 |
