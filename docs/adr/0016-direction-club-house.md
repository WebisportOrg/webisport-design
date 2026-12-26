# « Club-house » : la direction des Outils est claire, colorée et aérée

La direction « Programme » (ADR 0005) étendait les écrans de match à tous les Outils : contenu dense, filets, aucune ombre floue, chiffres en Boîtes à ombre dure. Au début du Pilote tableau de bord, le rendu était plat, serré et sans couleur, alors que le tableau de bord d'origine fait de l'effet en démo. Ce qui le rend vivant était interdit, presque toujours en Floor. Le prototype retenu (branche `proto/direction-remaniee`, variante F) garde cet effet et retire la dérive.

**La direction des Outils s'appelle « Club-house » : l'endroit où l'on fait tourner le club, à ses couleurs, clair et accueillant. Elle vaut pour tout le tableau de bord, Webigestion et toutes les apps, écrans de match compris. Une règle de style n'est plus Floor par défaut.**

Décidé à la Question [Direction remaniée des Outils, Signatures et crible anti-slop](https://github.com/WebisportOrg/webisport-design/issues/62). Cet ADR remplace la direction « Programme » de l'ADR 0005 dans les Outils, et amende les ADR 0001, 0010, 0014 et 0015. Le reste de l'ADR 0005 tient : texte coloré dérivé du chrome, chiffres alignés en Fjalla One, Material Symbols Rounded, pas de thème sombre, Décor du Musée.

## Ce qu'est « Club-house »

- **La couleur du Club est partout**, par le chrome, la Teinte du Thème et ses touches d'accent (ADR 0015).
- **Une couleur, un sujet** : toute autre couleur dit quelque chose, la même chose sur tous les écrans.
- **Un relief doux**, neutre et unique, détache les Cartes du fond.
- **De l'air** entre les Cartes et à l'intérieur.
- **Les chiffres clés en Cartes égales**, avec leur pastille et leur filet de couleur, en tête d'un écran d'ensemble.
- **Un mouvement qui répond à un geste** : survol, appui, ouverture, Onglet qui change. Rien ne se met en scène au chargement : ni blocs en cascade, ni chiffres qui défilent, ni barres ou anneaux qui se remplissent, ni Cartes qui se soulèvent.

Dans les apps, le grand chrome, l'Écusson à cheval, la navigation basse et la languette de journée restent. Webigestion suit le tableau de bord, à l'identité Webisport.

## La Publication

« Club-house » remplacera aussi « Programme » dans la Publication, par un chantier propre et avec son prototype. D'ici là, l'ADR 0010 reste en vigueur, et les règles assouplies ci-dessous s'y appliquent déjà, aux mêmes conditions que dans les Outils.

## Deux principes réécrits (ADR 0001)

Les adjectifs ne changent pas : lisible, fiable, fier. Pour tous les Supports :

1. **Le Club d'abord** : la couleur du Club se voit partout ; les autres couleurs ne viennent que d'un sujet. Webisport s'efface toujours sur les Supports d'un Club.
3. **Clair et vivant**, à la place de « Dense et calme » : de l'air, de la couleur et du relief, tant qu'ils aident à lire. Ce qui ne dit rien s'enlève.

## Les Signatures

| Signature | Où |
|---|---|
| **Constantes** : capitales Fjalla One ; chrome foncé et contenu clair ; trait oblique devant les titres | tout Support, sauf les E-mails du club |
| **De lieu** : coin de 24 px du contenu sur le chrome | le chrome du haut des apps, l'en-tête au chrome des formulaires longs, la Publication |
| **De lieu** : bandes diagonales | les mêmes lieux, les états vides des apps, l'écran de démarrage |
| **De lieu** : ombre dure décalée | sous une Boîte de chiffres, voir ci-dessous |

- La Barre latérale perd ses bandes. Les pages ordinaires du tableau de bord et de Webigestion perdent leur coin arrondi.
- **Les tics interdits ne sont plus une Signature** : une liste d'interdits ne fait reconnaître personne. Ils restent des règles, chacune à son niveau.
- **L'ombre dure est un moyen de « Club-house », jamais une obligation.** Elle va sous une Boîte de chiffres, dans deux cas : les chiffres d'un match (score, date, heure), sur tout Support ; ou le seul chiffre qu'un écran met en avant. Elle ne va ni sous une Carte, ni sous la rangée des chiffres clés, et ne se cumule pas avec le relief doux. Le tableau de bord n'en a pas aujourd'hui.

**Amendement (Question [Fixer les valeurs des Fondations et la liste des Composants à reprendre](https://github.com/WebisportOrg/webisport-design/issues/63), décembre 2026).** Trois précisions, prises sur planche (`proto/valeurs-des-fondations`) :

- **Dans l'app, l'ombre dure va sous le score seulement.** Les jours et les dates sont en aplat, sans ombre : une dizaine d'ombres dures à côté du relief doux brouillaient la liste.
- **Un état vide porte une pastille**, dans les apps aussi. Les bandes n'y restent possibles que si l'en-tête n'en porte pas, puisqu'un écran n'en a qu'un groupe.
- **Le trait oblique est debout** (5 × 16 px, incliné de 18°), et non plus couché (16 × 6 px), dans les deux Gammes : une Signature n'a pas deux formes. Le Site public change donc aussi sur ce point, sans attendre son passage à « Club-house ».

**Amendement ([#99](https://github.com/WebisportOrg/webisport-design/issues/99), décembre 2026).** Il revient sur la première précision ci-dessus. Au vu des écrans entiers de l'app, et non plus d'une planche, l'ombre dure réservée au score lui retirait son volume, et la date d'un match ne ressortait plus. **Dans l'app :**

- **L'ombre dure va sous le score, sous les dates** (cartes de match et d'événement, vignettes de l'Accueil), **sous les jours du Sélecteur de jours et sous les deux Boutons de réponse**, « Présent » et « Absent ». Celle de « Présent » est d'un vert plus foncé que son aplat, par un jeton à elle, seule ombre à la couleur d'un sujet. Les autres Boutons restent à plat, pour que l'app et le tableau de bord aient le même.
- **Le relief doux va aussi sous les Boutons ronds** : ceux de l'en-tête, à cheval sur le contenu, et le flottant. Ils flottent sur la page, comme un Menu ouvert.
- **Les bandes vont sous le titre**, à droite, rognées par le contenu, et s'effacent quand l'en-tête a un « + ». Le titre passe à droite, parce que l'Écusson et les boutons occupent la gauche.
- **Rien ne part au défilement**, contre l'arbitrage de #24 : une bande claire sous l'en-tête empêche le contenu de passer sous l'Écusson, qui en était la raison.
- **Un écran de détail** n'a ni Écusson, ni bandes : le retour et le titre.

Le principe à garder pour les autres écrans : on uniformise sans perdre un repère de couleur, un logo, un volume ou une hiérarchie que l'app a déjà, et un outil de navigation reste discret. Écartés : l'ombre dure sous les Boutons secondaires ; les jours à plat ; les mois et les jours en Puces de filtre ; l'en-tête de l'ancienne Fiche, plus haut, titre à gauche.

## Le crible

Une règle de style est **Floor** seulement si le tri l'a classée en dérive, si aucun écran retenu n'en a besoin et si on ne lui trouve pas d'exception légitime. Elle est **Reflex** si son abus défigure l'écran, et Finish ou retirée sinon.

| Règle | Niveau | Énoncé |
|---|---|---|
| `gradient-or-glow` | Floor, reformulée | Ni dégradé, ni halo, ni bokeh, ni flou d'arrière-plan, ni ombre colorée. Le relief doux passe par son jeton seulement. Le remplissage sous une courbe est un aplat léger. |
| `hard-shadow-misused` | Floor → Reflex, reformulée | L'ombre dure ne va que sous une Boîte de chiffres : chiffres d'un match, ou seul chiffre mis en avant d'un écran. |
| `card-kit` | Floor → Reflex, reformulée | Pas de Carte dans une Carte. Une rangée de Cartes égales porte des chiffres ou des étapes, jamais de simples arguments. |
| `icon-on-tinted-disc` | Floor → Reflex, reformulée | Une pastille à trois endroits seulement : chiffres clés, étapes, états vides ; à la Teinte du Thème ou au Lavis de son sujet. |
| `key-figures-band` | Reflex, reformulée | Une seule rangée de Cartes de chiffres par écran ; une Carte sans information ne s'affiche pas. |
| `bands-misused` | Floor → Reflex, reformulée | Un petit groupe de bandes au plus par écran des Outils, aux lieux ci-dessus, jamais sous un titre. Les grandes bandes restent au bloc en Affiche, au Studio et à l'écran de démarrage. |
| `fade-in-on-entry` | Floor → Reflex | Aucun contenu ne se met en scène à son arrivée. |
| `template-arrow` | Floor → Reflex | Énoncé inchangé. |
| `colored-title-word` | Floor → Reflex | Énoncé inchangé. |
| `transition-properties` | Reflex, élargie | Une transition porte la position, l'opacité ou la couleur, jamais la taille ni `all`. |
| `one-main-information` | Reflex, restreinte | Vaut pour un écran où l'on traite une chose (une Tâche, un match à préparer). Un écran d'ensemble (accueil, liste, statistiques, fiche à Onglets) en est dispensé. |
| `soft-relief-misused` | Reflex, nouvelle | Le relief doux va sous les Cartes et sous ce qui flotte sur la page (Menu, liste ouverte, Annonce) ; jamais sous un Bouton, un Champ, un Statut ou une Étiquette. La Fenêtre et le Panneau modal gardent leur voile. |
| `one-color-one-subject` | Floor, nouvelle | Une Couleur de sujet ne désigne que son sujet ; sans sujet, on prend le neutre ou la couleur du Club. |
| `status-with-icon` | Floor, nouvelle | Un Statut porte toujours une icône et un mot. |
| `tag-neutral-or-reserved` | Reflex, nouvelle | Une Étiquette est neutre ou prend une teinte de classement ; ni icône, ni Teinte du Thème, ni Couleur de sujet. |
| `chart-series-limit` | Reflex, nouvelle | Trois séries du Club au plus dans un graphique, puis « Autres » en gris. |
| `accent-is-rare` | Reflex, nouvel identifiant | L'accent se limite au filet de l'entrée active, au trait oblique, aux bandes et à l'onglet actif de la navigation basse des apps. Le Bouton principal est au chrome. Un accent quasi blanc ne sert que sur le chrome. |
| `button-or-link` | Reflex, nouvelle | Un Bouton agit, un Lien mène ailleurs. Un Bouton peut ouvrir la page où l'action commence (« Ajouter un licencié »). |
| `long-form-on-page` | Reflex, nouvelle | Un formulaire de plusieurs sections prend une page, avec des sections numérotées et l'en-tête au chrome. Une seule section reste en Fenêtre ou en Panneau modal. |
| `grey-button` | Reflex, nouvelle | Aucun Bouton gris : le secondaire prend la Teinte du Thème, le gris reste au désactivé. |

**Amendement ([#99](https://github.com/WebisportOrg/webisport-design/issues/99), décembre 2026).** Aucune règle ne change de niveau. `hard-shadow-misused`, `soft-relief-misused`, `bands-misused`, `accent-is-rare`, `button-or-link`, `button-label`, `tag-neutral-or-reserved`, `one-color-one-subject` et `gradient-or-glow` nomment désormais leurs exceptions dans l'app ; `regles.md` porte l'énoncé en vigueur. « Voir plus », sur la ligne d'un titre de section, y est un Bouton secondaire ; le web garde son Lien.

- **Couvert sans règle nouvelle** : `contrast-pairs` (Floor) interdit déjà le texte sur l'aplat d'un sujet et la 3ᵉ série du Club en courbe.
- **Inchangées** : `spaced-capitals`, `emoji-as-icon`, `foreign-icon-family`, `foreign-font`, `hardcoded-color`, `manual-role-override`, `unicode-styled-text` (Floor) ; `hardcoded-spacing`, `hardcoded-radius`, `bounce`, `dark-theme`, `aligned-figures` (Reflex) ; et toutes les règles d'accessibilité, d'honnêteté, de Rédaction, d'Écusson, d'Emblème et de Néo.
- Une règle reformulée garde son identifiant.

## Pistes écartées

- **Assouplir « Programme »** : ses partis pris (dense, sans ombre, chiffres en Boîtes) sont ceux que le Pilote a démentis.
- **Garder « Programme » sur les écrans de match** : deux directions dans une même app.
- **Retirer l'ombre dure** : elle peut encore servir, y compris dans le tableau de bord.
- **Réserver les assouplissements aux Outils** : la Publication doit rejoindre la même direction.
- **`one-color-one-subject` en Reflex** : une Levée suffirait à ramener l'arc-en-ciel, alors que le neutre est toujours disponible.
- **Barres et anneaux animés au chargement** : l'effet plaît une fois, et l'Accueil s'ouvre plusieurs fois par jour.

## Conséquences

- `regles.md`, `levels.json`, les règles ast-grep et le Floor recopié dans les skills changent à l'exécution de la spec, pas avant. Jusque-là, le paquet publié applique l'ancien crible.
- `gradient-or-glow` doit laisser passer le jeton du relief doux et continuer de bloquer toute ombre floue littérale.
- Les Fiches Signatures, Élévation, Hiérarchie, Couleur, Carte, Boîte et Bande de chiffres, Barre latérale, Enveloppe, Fenêtre et Formulaire en sections sont à reprendre. Le mouvement demande sa Fiche.
- L'identité ne tient plus à l'ombre dure : sous le Thème d'un Club, Webisport se reconnaît aux capitales, au chrome et au trait oblique.
