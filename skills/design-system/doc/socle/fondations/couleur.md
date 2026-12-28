---
nom: Couleur
statut: Spécifiée
resume: Les couleurs du Socle (identité Webisport, encres, neutres, cinq Couleurs de sujet, teintes de classement), le Thème de Club qu'elles accueillent, une couleur pour un sujet, et les paires de contraste.
---

# Couleur

## Rôle

La Couleur fixe toutes les valeurs brutes de couleur de Webisport : les deux couleurs de l'identité et leur variante foncée, deux encres, une rampe de neutres légèrement bleutés, le chrome de repli, cinq Couleurs de sujet en trois valeurs chacune, quatre teintes de classement, les sept fonds des publications et les dix couleurs des liens d'un partenaire. Une Gamme n'en crée aucune : elle les choisit par des rôles (`background`, `surface`, `text`, `line`, `error`…), écrits dans la source des jetons avec leur usage, ce qu'il faut éviter et leurs paires de contraste.

Deux principes (ADR 0015 et 0016) :

- **La couleur du Club est partout**, par des rôles que seule la dérivation calcule : le chrome, une teinte pâle, des touches d'accent.
- **Une couleur, un sujet** : toute autre couleur dit quelque chose, la même chose sur tous les écrans. Vert, l'argent reçu ; orange, ce qui reste à traiter ; rose, ce qui est en retard. Dans les Outils, employer une de ces couleurs hors de son sujet est Floor (`one-color-one-subject`).

Elle ne fixe pas : l'ombre dure ([Signatures](signatures.md)), le relief doux et le voile des dialogues ([Élévation](elevation.md)), l'emploi des séries dans un graphique (Fondation Graphiques des Outils), ni les rôles de chaque Gamme, qui vivent dans `tokens/outils.tokens.json` et `tokens/publication.tokens.json`. Il n'y a pas de thème sombre en v1 (ADR 0005).

<!-- provenance:debut -->
Les valeurs de l'identité sont celles de l'ADR 0002, les Couleurs de sujet et les teintes de classement celles de l'ADR 0015. Les autres ont été relevées dans les prototypes (`proto/direction-outils` au commit `2f78a3e`, noté O, et `proto/direction-publication` au commit `eef04fe`, noté P), puis tranchées par le conseil d'agents du ticket #18 (Opus 5.5, GPT 6.1 Sol, Gemini Neon) ; la colonne Provenance donne leur origine. Le désactivé, où le conseil s'est divisé, a été tranché par Victor (#21) : aucune valeur de cette Fiche ne reste « à arbitrer ».
<!-- provenance:fin -->

### Le Thème de Club

Un Thème de Club n'est pas une valeur du Socle : un Club fixe deux couleurs, et la règle de dérivation, en version 4 (ADR 0004, 0006 et 0015, `packages/design/src/theme/`), en calcule le Thème résolu. Un Club ne touche jamais aux neutres, aux Couleurs de sujet, au focus ni au désactivé. L'identité Webisport passe par la même règle : le bleu fait le chrome, le rouge l'accent.

| Rôle | Ce que c'est | Où il se pose | Gammes |
|---|---|---|---|
| `chrome`, `on-chrome` | la couleur la plus foncée, en aplat exact, et son encre | l'en-tête, la navigation, le Bouton principal, la 1ʳᵉ série d'un graphique | les deux |
| `accent`, `on-accent` | l'autre couleur, en aplat exact, et son encre | des touches rares, voir plus bas | les deux |
| `colored-text` | le texte coloré, dérivé du chrome | un lien, un onglet actif, un texte coloré sur fond clair | les deux |
| `theme-mark` | l'accent, ou le chrome si l'accent est quasi blanc | le trait oblique, sur fond clair ; dans l'app, le bord des publications, des actualités et des projets, et le filet des entrées du Menu | les deux |
| `theme-tint` | la Teinte du Thème, pâle | Bouton secondaire, élément actif ou coché, pastille du sujet « Club », Portrait, fond des barres et des anneaux | Outils |
| `theme-tint-strong` | la même, appuyée | le survol et l'appui de ce qui est à la Teinte du Thème ; le disque de l'étape courante | Outils |
| `theme-series-2`, `theme-series-3` | la 2ᵉ et la 3ᵉ série | un graphique, la 3ᵉ jamais en courbe | Outils |

- **La Teinte du Thème et les séries viennent du chrome**, ou de l'autre couleur du Club quand le chrome est presque gris ou au repli : l'interface d'un Club « Jaune et ciel » ou « Noir et orange » n'est pas grise.
- **Le texte coloré** tient 4,5:1 sur chaque fond clair où il se pose : `background`, `surface`, les deux teintes du Thème et les cinq Lavis. Il descend de ton jusque-là, à la teinte du chrome. Il n'y a pas d'autre encre du Club.
- **L'accent est rare** (`accent-is-rare`) : le filet de l'entrée active du menu, le trait oblique, les bandes et, dans les apps, l'onglet actif de la navigation basse, le bord haut des publications, des actualités et des projets, et le filet des entrées du Menu. Le Bouton principal est au chrome. Quasi blanc, l'accent ne sert que sur le chrome ; `theme-mark` règle le cas du trait, du bord et du filet, posés sur fond clair. Le filet aux deux couleurs des E-mails du club, fixé par l'ADR 0010, reste.
- **Un rôle qui manque** à un Thème enregistré avant la version 4 prend son repli, écrit dans les vecteurs : le fond d'écran pour les teintes, le chrome pour le trait et les séries. Un Support ne dérive jamais rien.

Une couleur est quasi blanche à partir d'un ton HCT de 90. Quand le chrome passe au repli, l'accent est celle des deux couleurs qui contraste le plus avec lui (tranché par Victor, #21).

### Quand la couleur du Club ressemble à un sujet

Un Club vert approche du succès, un Club rouge de l'erreur, un Club bleu canard du cyan. **La teinte du Club est pâle, les Lavis des sujets sont vifs**, et l'écart ne suffit jamais seul : un Statut porte toujours une icône et un mot. On ne corrige pas la couleur d'un Club pour l'éloigner d'un sujet, et ses Boutons secondaires gardent sa teinte. La règle de dérivation avertit un Club dont une couleur est proche de l'aplat de l'erreur.

## Règles

- **Règle** · Floor · lint `hardcoded-color` : une couleur passe par un rôle de la Gamme ; ni hex, ni `Color(0x…)`, ni `rgb()`, ni classe Tailwind hors du pont.
- **Règle** · Floor · test `contrast-pairs` : chaque rôle de couleur déclare ses paires de contraste ; une paire sous son seuil fait échouer la génération.
- **Règle** · Floor · lint `manual-role-override` : aucun rôle n'est surchargé à la main, ni `--ws-*` redéfini hors du bloc injecté depuis le Thème résolu.
- **Règle** · Floor · relecture `raw-club-color` : un Support d'un Club n'emploie que le Thème résolu, jamais une couleur saisie par le Club.
- **Règle** · Floor · lint `accent-as-error` : l'accent et le rouge `#DA1212` ne signalent jamais une erreur.
- **Règle** · Floor · relecture `meaning-by-color-alone` : une Couleur de sujet est toujours doublée d'un mot, et un Statut d'une icône et d'un mot.
- **Règle** · Reflex · relecture `accent-is-rare` : l'accent se limite au filet de l'entrée active, au trait oblique, aux bandes et, dans les apps, à l'onglet actif, au bord des publications, des actualités et des projets et au filet du Menu ; le Bouton principal est au chrome.
- **Règle** · Reflex · relecture : la Teinte du Thème dit « le Club », « actif » ou « cliquable », jamais un état ni un classement.
- **Règle** · Floor · test `contrast-pairs` : l'aplat d'un sujet (`-solid`) ne porte jamais de texte ; il se pose sur `surface`.
- **Règle** · Reflex · relecture : le chrome et l'accent ne se posent jamais l'un sur l'autre en texte ; l'accent se pose sur le chrome en aplat, avec `on-accent` dedans.
- **Règle** · Floor · relecture `focus-ring` : le focus est l'anneau double `color.focus` et `color.focus-backing`, jamais une couleur du Thème.

## Échelle ou valeurs

### L'identité Webisport

Le bleu fait le chrome, le rouge un accent rare. Le bleu nuit est la variante foncée du bleu (fonds des cartons vidéo, bloc d'ouverture de webisport.com), pas une troisième couleur.

<!-- jetons:debut couleur-identite -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.webisport.blue` | `#004aad` | le chrome des Supports à l'identité Webisport | ADR 0002 |
| `color.webisport.red` | `#da1212` | l'accent de l'identité Webisport ; jamais une erreur | ADR 0002 |
| `color.webisport.night` | `#0a286e` | les fonds foncés du Studio et de webisport.com | ADR 0002 |
| `color.webisport.light` | `#f4f8fb` | les fonds « Journal » et l'encre claire sur le bleu nuit | P:l.149 (`WS.clair`) |
<!-- jetons:fin -->

### Les encres

La règle de dérivation pose sur chaque aplat celle des deux encres qui contraste le plus. L'encre claire est le blanc pur de l'ADR 0002 (« le blanc y tient 8,1:1 et 5,2:1 »)<!-- provenance:debut --> : le `#fcfdfe` des prototypes perdait 0,15 de ratio sur chaque aplat<!-- provenance:fin -->. Le contrôle « ni noir ni blanc purs » de Katalyx n'est pas repris, et le noir pur reste l'encre de repli d'un aplat que ni l'une ni l'autre ne tient (règle de dérivation).

<!-- jetons:debut couleur-encres -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.ink.light` | `#ffffff` | l'encre sur un aplat foncé (chrome, accent foncé) | ADR 0002 ; conseil #18 |
| `color.ink.veil` | `rgba(255, 255, 255, 0.08)` | le voile clair d'un survol sur le chrome : l'encre claire à 8 % d'opacité | tranché par Victor, #65 |
| `color.ink.dark` | `#15191e` | le texte sur fond clair, l'encre sur un aplat clair | O:l.143, P:l.138 ; conseil #18 |
<!-- jetons:fin -->

### Les neutres

Des gris à la teinte voisine de 210°, comme le bleu de l'identité, du fond de la carte au texte secondaire.

<!-- jetons:debut couleur-neutres -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.neutral.0` | `#fcfdfe` | la carte, le panneau, le champ | O:l.158 (`card`) |
| `color.neutral.50` | `#f6f7f9` | le pied des E-mails du club | P:l.439 |
| `color.neutral.100` | `#eef1f4` | le fond de l'écran | O:l.158 (`surface`) |
| `color.neutral.200` | `#dde2e7` | le filet décoratif, le séparateur | O:l.158 (`line`) |
| `color.neutral.300` | `#b9c2cc` | le filet appuyé décoratif, l'en-tête de table ; jamais la seule limite d'un champ | O:l.158 (`lineStrong`) |
| `color.neutral.400` | `#aeb8c3` | la couleur de l'ombre dure | O:l.158 (`shadow`) |
| `color.neutral.500` | `#7a8796` | la bordure d'un champ ou d'un bouton à contour (3:1) | conseil #18 |
| `color.neutral.600` | `#56616e` | le texte secondaire | O:l.158 (`muted`) |
<!-- jetons:fin -->

### Le chrome de repli

Quand aucune des deux couleurs d'un Club ne tient le blanc à 4,5:1, le chrome prend ce neutre foncé (ADR 0004), et la Signature 3 tient sous tout Thème. L'accent est alors celle des deux couleurs qui contraste le plus avec lui (tranché par Victor, #21) : pour « Jaune et ciel », le jaune (11,25:1) plutôt que le ciel (7,37:1).

<!-- jetons:debut couleur-repli -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.fallback-chrome` | `#1d2530` | le chrome d'un Thème sans couleur foncée | O:l.163, P:l.148 (`CHROME_NEUTRE`) |
<!-- jetons:fin -->

### Le focus

Un anneau double, fixe, jamais pris au Thème du Club (ADR 0009) : l'anneau `color.focus` de 2 px, décalé de 2 px, et dans ce décalage le contre-anneau `color.focus-backing`. Aucune couleur unique ne tient 3:1 à la fois sur les fonds clairs et sur tous les chromes ; les deux encres, à 17,65:1 l'une de l'autre, en tiennent au moins 4,20:1 sur n'importe quelle couleur (conseil #18).

<!-- jetons:debut couleur-focus -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.focus` | `#15191e` | l'anneau de focus | ADR 0009 ; conseil #18 |
| `color.focus-backing` | `#ffffff` | le contre-anneau, dans le décalage | ADR 0009 ; conseil #18 |
<!-- jetons:fin -->

### Les Couleurs de sujet

Cinq couleurs fixes, jamais prises au Thème du Club. Chacune désigne un sujet et un seul :

| Couleur | Sujet | Exemple | Gammes |
|---|---|---|---|
| Vert, `success` | l'argent reçu, le succès, la présence | « Encaissé 12 400 € », « Présent » | les deux |
| Orange, `warning` | ce qui est à traiter, ce qui reste à encaisser | « À relire », « Reste 3 100 € » | les deux |
| Rose, `error` | ce qui est en retard ou refusé, l'erreur, l'absence | « En retard », « Forfait » | les deux |
| Cyan, `upcoming` | ce qui est à venir ou programmé | « Prochaine échéance le 12 mars » | Outils |
| Violet, `online` | l'app et le paiement en ligne | « Compte app créé », « Payé en ligne » | Outils |

Le sujet principal d'un Support (les licenciés, dans le tableau de bord) prend la couleur du Club. Un Support qui n'a pas un de ces sujets n'emploie pas sa couleur, et n'en donne pas un autre à une couleur : sans sujet, il prend le neutre ou la couleur du Club. Un sujet nouveau se décide dans le design system.

Chaque couleur a **trois valeurs**, chacune à sa place :

- **le nom nu est l'encre** : le texte et l'icône du sujet, sur son Lavis ou sur un fond clair ; `success` fait aussi le fond du seul Bouton « Présent » de l'app ;
- **`-tint` est le Lavis** : le fond d'un Statut, d'une pastille ou d'une tuile du Décompte des présences de l'app, jamais celui d'un Avis ni d'une page, qu'il écraserait ;
- **`-solid` est l'aplat** : un filet, une barre, un anneau, une courbe, sur `surface`. Il ne porte jamais de texte.

<!-- jetons:debut couleur-sujets -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.success` | `#0f5f3a` | l'encre : argent reçu, succès, présence | ADR 0015 |
| `color.success-shade` | `#083420` | l'ombre dure de « Présent », dans l'app, et rien d'autre | #99 |
| `color.success-tint` | `#c1f0d5` | le Lavis | ADR 0015 |
| `color.success-solid` | `#139961` | l'aplat | ADR 0015 |
| `color.warning` | `#7a4300` | l'encre : à traiter, reste à encaisser | ADR 0015 |
| `color.warning-tint` | `#ffe4c0` | le Lavis | ADR 0015 |
| `color.warning-solid` | `#d37b00` | l'aplat | ADR 0015 |
| `color.error` | `#96184f` | l'encre : en retard, refusé, erreur, absence | ADR 0015 |
| `color.error-tint` | `#ffd4e9` | le Lavis | ADR 0015 |
| `color.error-solid` | `#ad2762` | l'aplat | ADR 0015 |
| `color.upcoming` | `#0a5872` | l'encre : à venir, programmé | ADR 0015 |
| `color.upcoming-tint` | `#bfe9f9` | le Lavis | ADR 0015 |
| `color.upcoming-solid` | `#1191b7` | l'aplat | ADR 0015 |
| `color.online` | `#662493` | l'encre : l'app, le paiement en ligne | ADR 0015 |
| `color.online-tint` | `#f1d6fe` | le Lavis | ADR 0015 |
| `color.online-solid` | `#8d49c8` | l'aplat | ADR 0015 |
<!-- jetons:fin -->

L'aplat de l'erreur, framboise foncé à 0° de teinte HCT, s'écarte de 26,3° du rouge `#da1212` et de 23,5° du rouge de la Démo foot (récit 42) : c'est sur lui que se mesure l'avertissement d'un Club proche de l'erreur, à moins de 20°. Il n'y a pas de couleur d'information : un Avis d'information est neutre, pour ne pas se confondre avec le chrome bleu de nombreux Thèmes.

### Les teintes de classement

Quatre teintes fixes, sans signification, pour les Étiquettes des Outils seulement. Le Support les attribue dans une seule table : une valeur garde la sienne sur tous les écrans, et plusieurs valeurs peuvent partager la même. La valeur la plus courante d'une liste (« Joueur ») reste neutre, comme une liste que le Club saisit librement sans lui donner de couleur. Une Étiquette n'a ni icône, ni Teinte du Thème, ni Couleur de sujet (`tag-neutral-or-reserved`).

**Quand le Club choisit la couleur d'une valeur** (le secteur d'un partenaire, la catégorie d'un article du wiki), l'app la garde en fond d'Étiquette. Ce n'est ni un rôle, ni une couleur de son Thème : une donnée, que rien ne reprend ailleurs. Son encre se choisit par `inkOn`, dans le paquet : le blanc s'il tient 4,5:1, sinon l'encre foncée `color.ink.dark`, sinon le noir pur, qui tient toujours là où les deux autres échouent (`#777777` : 4,48:1, 3,94:1, puis 4,69:1).

<!-- jetons:debut couleur-classement -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.tag-blue` | `#0b5177` | l'encre de la teinte bleue | ADR 0015 |
| `color.tag-blue-tint` | `#d9effb` | son fond | ADR 0015 |
| `color.tag-indigo` | `#4c3796` | l'encre de la teinte indigo | ADR 0015 |
| `color.tag-indigo-tint` | `#e8e2fb` | son fond | ADR 0015 |
| `color.tag-teal` | `#0b5a5e` | l'encre de la teinte bleu canard | ADR 0015 |
| `color.tag-teal-tint` | `#d3f0f1` | son fond | ADR 0015 |
| `color.tag-sand` | `#654029` | l'encre de la teinte sable | ADR 0015 |
| `color.tag-sand-tint` | `#eee4dc` | son fond | ADR 0015 |
<!-- jetons:fin -->

### Le désactivé

Pas d'opacité globale, l'aplat retiré, un fond neutre clair et un motif qui distingue l'état sans la couleur (WCAG 1.4.1), même si un composant inactif est exempt de contraste (WCAG 1.4.3).<!-- provenance:debut --> Le conseil s'accordait sur ce principe et s'est divisé sur les valeurs, tranchées par Victor (#21) :<!-- provenance:fin -->

| Texte | Fond | Motif |
|---|---|---|
| `color.neutral.600` | `color.neutral.100` | bordure tiretée de 1 px, `color.neutral.500` |

### Les fonds des publications

L'auteur d'une publication de l'app peut lui donner un fond, parmi sept noms (#99). L'app et le tableau de bord enregistrent le nom ; le paquet donne la couleur, que nul n'écrit dans son code (`hardcoded-color`).

| Nom enregistré | Rôle |
|---|---|
| Blanc | `post-white` |
| Rouge | `post-red` |
| Noir | `post-black` |
| Vert | `post-green` |
| Violet | `post-purple` |
| Jaune | `post-yellow` |
| Bleu | `post-blue` |

<!-- jetons:debut couleur-publications -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.post-white` | `#ffffff` | sous l'encre foncée | #99 |
| `color.post-red` | `#e30613` | sous l'encre claire | #99 |
| `color.post-black` | `#242424` | sous l'encre claire | #99 |
| `color.post-green` | `#2a9d8f` | sous l'encre foncée : le blanc n'y fait que 3,32:1 | #99 |
| `color.post-purple` | `#8338ec` | sous l'encre claire | #99 |
| `color.post-yellow` | `#e9c46a` | sous l'encre foncée | #99 |
| `color.post-blue` | `#264653` | sous l'encre claire | #99 |
<!-- jetons:fin -->

- **C'est le choix de l'auteur, sans signification** : ni une Couleur de sujet, ni un état (`one-color-one-subject`). Un fond vert ne dit pas « reçu », un fond rouge ne dit pas « erreur ».
- **Son encre vient de `inkOn`**, comme celle d'une Étiquette à la couleur du Club : le blanc s'il tient 4,5:1, sinon l'encre foncée. Un lien y prend cette encre et reste souligné, jamais `colored-text`.
- **Ils ne servent qu'à ce fond** : ni Carte, ni Bouton, ni bandeau. Le bord vif de la publication reste à `theme-mark`.
- Un nom inconnu prend « Blanc ».

### Les liens d'un partenaire

Sur la fiche d'un partenaire, dans l'app, chaque lien garde la couleur qu'on lui connaît, le logo ou l'icône comme le mot : le bleu de Facebook, le rose d'Instagram, le vert d'« Appeler ». Décidé par Victor le 28/12/2026 : ses utilisateurs repèrent un lien à sa couleur avant de le lire.

<!-- jetons:debut couleur-liens-partenaire -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.partner-link-call` | `#15803d` | « Appeler » | l'app publiée |
| `color.partner-link-email` | `#1d4ed8` | « Écrire » | l'app publiée |
| `color.partner-link-directions` | `#c2410c` | « Itinéraire » | l'app publiée |
| `color.partner-link-facebook` | `#0571ec` | Facebook | l'app publiée : `#1877f2`, 4,15:1 sur une Carte, foncé |
| `color.partner-link-instagram` | `#d73657` | Instagram | l'app publiée : `#e4405f`, 3,96:1 sur une Carte, foncé |
| `color.partner-link-linkedin` | `#0a66c2` | LinkedIn | l'app publiée |
| `color.partner-link-youtube` | `#ec0000` | YouTube | l'app publiée : `#ff0000`, 3,92:1 sur une Carte, foncé |
| `color.partner-link-tiktok` | `#111111` | TikTok | l'app publiée |
| `color.partner-link-x` | `#111111` | X | l'app publiée |
| `color.partner-link-other` | `#7c3aed` | un autre lien, que le Club nomme lui-même | l'app publiée |
<!-- jetons:fin -->

- **Les liens d'un partenaire, et rien d'autre.** Un autre lien de l'app prend `colored-text`, même vers Facebook ou un numéro à appeler ; un Bouton, un Statut, une Étiquette ou un fond n'en prennent jamais une.
- **Ces couleurs ne disent ni un sujet ni un état** (`one-color-one-subject`) : le vert d'« Appeler » n'est pas « reçu », le rouge de YouTube n'est pas une erreur. Le mot est toujours écrit à côté du logo.
- **Sur `surface` seulement**, au repos comme à l'appui : sur le fond de l'écran ou sur la Teinte du Thème, plusieurs passent sous 4,5:1. La forme de ces liens est dans la Fiche Bouton des Outils.
- **Deux liens n'ont pas de couleur fixe** : le site du partenaire prend la couleur du Club, `colored-text`, et un réseau que cette table ne nomme pas prend `text-muted`.
- **Trois teintes sont plus foncées que celles de la marque**, parce que le mot n'y tenait pas 4,5:1 : Facebook, Instagram et YouTube. Elles gardent leur teinte et ne descendent que jusqu'au seuil.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1 (information par la couleur seule), 3.2 (contraste du texte), 3.3 (contraste des composants et éléments graphiques).

Les seuils : 4,5:1 pour un texte, 3:1 pour un texte de 24 px ou de 18,5 px gras et pour un élément non textuel (WCAG 1.4.3 et 1.4.11) ; un logotype, l'Écusson compris, et un composant inactif en sont exempts. Les paires des rôles de Gamme et du Thème résolu sont contrôlées par la chaîne, sur les hex émis de chaque Thème de référence ; celles-ci sont mesurées sur les primitifs.

<!-- jetons:debut couleur-contrastes -->
| Jeton | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|
| `color.ink.dark` | `color.neutral.0` | 4,5:1 | 17,33:1 | oui |
| `color.ink.dark` | `color.neutral.100` | 4,5:1 | 15,57:1 | oui |
| `color.neutral.600` | `color.neutral.0` | 4,5:1 | 6,19:1 | oui |
| `color.neutral.600` | `color.neutral.100` | 4,5:1 | 5,56:1 | oui |
| `color.neutral.600` | `color.neutral.50` | 4,5:1 | 5,88:1 | oui |
| `color.ink.light` | `color.webisport.blue` | 4,5:1 | 8,13:1 | oui |
| `color.ink.light` | `color.webisport.red` | 4,5:1 | 5,15:1 | oui |
| `color.ink.light` | `color.webisport.night` | 4,5:1 | 13,62:1 | oui |
| `color.ink.light` | `color.fallback-chrome` | 4,5:1 | 15,44:1 | oui |
| `color.success` | `color.success-tint` | 4,5:1 | 6,14:1 | oui |
| `color.success` | `color.neutral.100` | 4,5:1 | 6,81:1 | oui |
| `color.warning` | `color.warning-tint` | 4,5:1 | 6,50:1 | oui |
| `color.warning` | `color.neutral.100` | 4,5:1 | 7,04:1 | oui |
| `color.error` | `color.error-tint` | 4,5:1 | 6,23:1 | oui |
| `color.error` | `color.neutral.100` | 4,5:1 | 7,29:1 | oui |
| `color.upcoming` | `color.upcoming-tint` | 4,5:1 | 6,12:1 | oui |
| `color.upcoming` | `color.neutral.100` | 4,5:1 | 6,98:1 | oui |
| `color.online` | `color.online-tint` | 4,5:1 | 7,05:1 | oui |
| `color.online` | `color.neutral.100` | 4,5:1 | 8,27:1 | oui |
| `color.success-solid` | `color.neutral.0` | 3:1 | 3,58:1 | oui |
| `color.warning-solid` | `color.neutral.0` | 3:1 | 3,12:1 | oui |
| `color.error-solid` | `color.neutral.0` | 3:1 | 6,35:1 | oui |
| `color.upcoming-solid` | `color.neutral.0` | 3:1 | 3,58:1 | oui |
| `color.online-solid` | `color.neutral.0` | 3:1 | 5,26:1 | oui |
| `color.tag-blue` | `color.tag-blue-tint` | 4,5:1 | 7,19:1 | oui |
| `color.tag-indigo` | `color.tag-indigo-tint` | 4,5:1 | 7,28:1 | oui |
| `color.tag-teal` | `color.tag-teal-tint` | 4,5:1 | 6,63:1 | oui |
| `color.tag-sand` | `color.tag-sand-tint` | 4,5:1 | 7,23:1 | oui |
| `color.partner-link-call` | `color.neutral.0` | 4,5:1 | 4,92:1 | oui |
| `color.partner-link-email` | `color.neutral.0` | 4,5:1 | 6,58:1 | oui |
| `color.partner-link-directions` | `color.neutral.0` | 4,5:1 | 5,08:1 | oui |
| `color.partner-link-facebook` | `color.neutral.0` | 4,5:1 | 4,50:1 | oui |
| `color.partner-link-instagram` | `color.neutral.0` | 4,5:1 | 4,52:1 | oui |
| `color.partner-link-linkedin` | `color.neutral.0` | 4,5:1 | 5,58:1 | oui |
| `color.partner-link-youtube` | `color.neutral.0` | 4,5:1 | 4,51:1 | oui |
| `color.partner-link-tiktok` | `color.neutral.0` | 4,5:1 | 18,54:1 | oui |
| `color.partner-link-x` | `color.neutral.0` | 4,5:1 | 18,54:1 | oui |
| `color.partner-link-other` | `color.neutral.0` | 4,5:1 | 5,59:1 | oui |
| `color.neutral.500` | `color.neutral.0` | 3:1 | 3,59:1 | oui |
| `color.neutral.500` | `color.neutral.100` | 3:1 | 3,23:1 | oui |
| `color.focus` | `color.neutral.100` | 3:1 | 15,57:1 | oui |
| `color.focus-backing` | `color.fallback-chrome` | 3:1 | 15,44:1 | oui |
| `color.neutral.300` | `color.neutral.0` | 3:1 | 1,76:1 | non |
| `color.neutral.200` | `color.neutral.0` | 3:1 | 1,28:1 | non |
<!-- jetons:fin -->

Un aplat ne tient pas toujours 4,5:1 : il ne porte donc jamais de texte. La 3ᵉ série d'un graphique ne tient pas 3:1 sur une Carte : elle est déclarée hors courbe, nom et valeur écrits à côté.

Échecs connus : le filet appuyé et le filet décoratif ne tiennent pas 3:1. Ils ne sont donc jamais la seule limite d'un champ ou d'un bouton, qui prend `color.neutral.500` (rôle `field-border`). Le contre-anneau de focus tient sur chaque chrome par construction : tout chrome tient le blanc à 4,5:1 (ADR 0004).

## À faire / À éviter

- **À faire** · Floor · test `contrast-pairs` : déclarer la paire de contraste de tout nouveau rôle, aplats compris, avant de l'employer.
- **À éviter** · Floor · lint `hardcoded-color` : recopier un hex du Thème d'un Club ou du Socle dans un Support.
- **À faire** · Floor · relecture `meaning-by-color-alone` : afficher « Absent » avec l'icône d'erreur et son libellé dans un Statut.
- **À éviter** · Floor · lint `accent-as-error` : colorer un message d'erreur à l'accent du Thème.
- **À faire** · Reflex · relecture `accent-is-rare` : poser l'onglet actif de la navigation basse d'une app en aplat d'accent avec `on-accent`, sur le chrome.
- **À éviter** · Reflex · relecture `accent-is-rare` : un Bouton principal à l'accent ; il est au chrome.
- **À faire** · Reflex · relecture : l'argent reçu en vert partout, du chiffre clé au graphique et au Statut « Payé ».
- **À éviter** · Reflex · relecture : une Teinte du Thème pour dire « payé » ou pour classer une catégorie.
- **À éviter** · Floor · test `contrast-pairs` : un texte blanc sur `success-solid` ou `warning-solid`.
- **À éviter** · Reflex · relecture : écrire un lien à l'accent sur fond clair ; il prend `colored-text`.

## Jetons

Les primitifs de cette Fiche vivent dans `tokens/socle.tokens.json` ; une Gamme les choisit par ses rôles (`background`, `surface`, `text`, `text-muted`, `line`, `line-strong`, `field-border`, `focus`, `focus-backing`, `shadow-color`, et `success`, `warning`, `error`, chacun avec `-tint` et `-solid`). Les Outils ont en plus `upcoming` et `online`, sous les mêmes trois formes, et `tag-blue`, `tag-indigo`, `tag-teal`, `tag-sand`, chacun avec son fond `-tint`. Le Thème résolu ajoute les rôles du tableau « Le Thème de Club ».

- **Web** : variables `--ws-*` de `@webisport/design/outils.css` et `publication.css`, le pont Tailwind `@webisport/design/tailwind.css` ; les rôles du Thème sont injectés depuis le Thème résolu par le plugin.
- **Flutter** : constantes de `webisport_design` (`tokens.g.dart`), et le `ThemeData` construit depuis le Thème résolu.
- **E-mails du club** : la table `@webisport/design/email/valeurs.json`, en hex.
