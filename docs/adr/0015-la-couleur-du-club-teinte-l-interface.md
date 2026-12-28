# La couleur du Club teinte l'interface, les sujets ont des couleurs fixes

La direction « Programme » (ADR 0005) limitait la couleur du Club au chrome, à un accent rare et au texte. Au début du Pilote tableau de bord, le rendu était plat et sans couleur, alors que le tableau de bord d'origine fait de l'effet en démo parce que la couleur du Club y est partout. Le prototype retenu (branche `proto/direction-remaniee`) la remet dans les fonds et donne une couleur fixe à chaque sujet. Il reste à le garantir sous tout Thème, sans calcul dans les Supports.

**La couleur du Club teinte des fonds, par des rôles que seule la dérivation calcule. Les couleurs des sujets et des états sont fixes, plus vives que la teinte du Club, et ne dépendent d'aucun Thème.**

Décidé à la Question [Les rôles de couleur du Club dans l'interface](https://github.com/WebisportOrg/webisport-design/issues/61). Cet ADR amende les ADR 0004, 0005 et 0006.

## Ce que le Thème résolu gagne (règle de dérivation, version 4)

| Rôle | Emploi | Calcul (HCT) |
|---|---|---|
| `theme-tint` | Boutons secondaires ; élément actif ou coché ; pastille du sujet « Club » ; Portrait ; fond des barres et des anneaux | ton 92, chroma 16 au plus |
| `theme-tint-strong` | survol et appui de la teinte | ton 86, chroma 24 au plus |
| `theme-mark` | le trait oblique, sur fond clair | l'accent, ou le chrome si l'accent est quasi blanc |
| `theme-series-2` | la 2ᵉ série d'un graphique ; la 1ʳᵉ est le chrome | ton 58, chroma 60 au plus |
| `theme-series-3` | la 3ᵉ série, en barre ou en anneau seulement | ton 78, chroma 40 au plus |

- **La teinte et les séries viennent du chrome.** Si le chrome est le neutre de repli, ou presque gris (chroma HCT sous 8), elles viennent de l'autre couleur du Club : au repli, celle qui ne fait pas l'accent ; sinon l'accent. Si cette couleur est elle aussi presque grise, on prend l'autre des deux ; si les deux le sont, on garde le chrome.
- **Le texte dérive toujours du chrome.** `colored-text` tient désormais 4,5:1 sur tous les fonds clairs : `background`, `surface`, `theme-tint`, `theme-tint-strong` et les cinq lavis. Il n'y a pas d'encre à part pour la teinte.
- Le préfixe est `theme-` et non `club-`, parce que Webigestion emploie ces rôles à l'identité Webisport.
- Les paires de contraste de ces rôles sont déclarées et contrôlées à l'émission, comme les autres.

## Une couleur, un sujet

| Couleur | Rôles | Sujet | Lavis | Encre | Aplat |
|---|---|---|---|---|---|
| Couleur du Club | `theme-*`, `chrome` | le sujet principal du Support (les licenciés, dans le tableau de bord) | dérivé | dérivée | chrome |
| Vert | `success` | argent reçu, succès, présence | `#c1f0d5` | `#0f5f3a` | `#139961` |
| Orange | `warning` | à traiter, reste à encaisser | `#ffe4c0` | `#7a4300` | `#d37b00` |
| Rose | `error` | en retard, refusé, erreur, absence | `#ffd4e9` | `#96184f` | `#ad2762` |
| Cyan | `upcoming` | à venir, programmé | `#bfe9f9` | `#0a5872` | `#1191b7` |
| Violet | `online` | app et paiement en ligne | `#f1d6fe` | `#662493` | `#8d49c8` |

- Le nom nu est l'encre, `-tint` le lavis, `-solid` l'aplat (filet, barre, anneau). **L'aplat ne porte jamais de texte**, et se pose sur `surface`, où il tient 3:1.
- **Amendement (Question [Fixer les valeurs des Fondations et la liste des Composants à reprendre](https://github.com/WebisportOrg/webisport-design/issues/63), décembre 2026).** Le lavis va sous un Statut ou une pastille, jamais sous un Avis : si vif, il écrase la page sur toute la largeur. L'Avis est une Carte blanche, au filet (`-solid`) et à l'icône de son sujet ; dans une Carte ou une Fenêtre, il perd son relief, pour ne pas faire une Carte dans une Carte.
- Les valeurs vivent dans le Socle. Les trois états changent donc aussi dans la Publication et les E-mails du club ; `upcoming` et `online` n'ont de rôle que dans les Outils.
- Un Support n'attribue pas un autre sujet à une couleur. S'il n'a pas ce sujet, il n'emploie pas la couleur. Un nouveau sujet se décide dans le design system.

## Quand la couleur du Club ressemble à un sujet

Un Club bleu approche du violet, un Club vert du succès, un Club rouge de l'erreur, un Club bleu canard du cyan, un Club noir et orange de l'attention. **La teinte du Club est pâle, les lavis des sujets sont vifs**, et le violet tire vers le mauve. L'écart au sujet le plus proche fait au moins le double de celui du prototype sous tous les Thèmes de référence, sauf « Noir et orange », où il progresse peu. Il ne suffit jamais seul : **un Statut porte toujours une icône et un mot**. On ne modifie pas la couleur d'un Club pour l'éloigner d'un état, et ses Boutons secondaires gardent sa teinte, y compris sous un Club rouge ; une action destructrice se reconnaît à son mot, à son icône et à sa Confirmation.

## L'accent

« Texte coloré dérivé du chrome, accent en aplat seulement » (ADR 0005) est **confirmé**. L'accent se limite à des touches : le filet de l'entrée active du menu, le trait oblique des titres, les bandes, et dans les apps l'onglet actif de la navigation basse. Le Bouton principal est au chrome, plus à l'accent.

**Complément ([ADR 0016](0016-direction-club-house.md)).** Le niveau de ces règles est fixé dans l'ADR 0016, dont « une couleur, un sujet » en Floor et « l'accent est rare » en Reflex.

**Amendement ([#99](https://github.com/WebisportOrg/webisport-design/issues/99), décembre 2026).** Appliquées telles quelles à l'app, ces règles lui retiraient ses rappels de la couleur vive du Club et des repères de couleur que ses membres connaissent. Trois précisions, **dans l'app seulement**, prises par Victor sur le prototype de ses onze écrans :

- **Deux touches de plus** : un bord haut de 4 px sur les publications, les actualités et les projets, et le filet des entrées du Menu, à `theme-mark`. Pas sur les cartes de match ni d'événement : partout, le bord ne distinguerait plus rien.
- **Répondre à une convocation ou à un entraînement prend les couleurs de la présence et de l'absence** : « Présent » en aplat `success` à encre claire, « Absent » en `error` sur `surface`. C'est l'encre du sujet qui fait l'aplat, pas `success-solid`, qui ne porte toujours aucun texte. Aucun autre Bouton ne prend une Couleur de sujet.
- **Le Lavis** va aussi sous les trois tuiles du Décompte des présences.

**Les fonds des publications ([#99](https://github.com/WebisportOrg/webisport-design/issues/99), décembre 2026).** L'auteur d'une publication choisit son fond parmi sept couleurs, que l'app écrivait dans son code. Elles restent, et le Socle les fournit. C'est un choix qui ne dit rien, comme la couleur qu'un Club donne à une Étiquette : ni une Couleur de sujet, ni un état. L'encre se choisit de la même façon.

**Les liens d'un partenaire (décidé par Victor le 28/12/2026).** Dans l'app publiée, la fiche d'un partenaire donne à chaque lien, logo et mot, la couleur qu'on lui connaît : Facebook, Instagram, « Appeler », « Itinéraire », les autres réseaux. Passés à `colored-text`, ils se confondaient. Victor les garde, **pour les liens d'un partenaire et rien d'autre**. Le Socle les fournit (`partner-link-*`), fixes sous tout Thème. Elles ne disent ni un sujet ni un état. Facebook, Instagram et YouTube foncent, à teinte égale, juste assez pour que le mot tienne 4,5:1 sur une Carte ; les autres ne changent pas. Écartés : `colored-text` partout ; la couleur sur le seul logo, qui aurait gardé les teintes exactes des marques mais perdu le mot coloré.

## Les Étiquettes

Une Étiquette est neutre ou prend une des quatre teintes de classement, fixes et sans signification :

| Rôle | Fond | Encre |
|---|---|---|
| `tag-blue` | `#d9effb` | `#0b5177` |
| `tag-indigo` | `#e8e2fb` | `#4c3796` |
| `tag-teal` | `#d3f0f1` | `#0b5a5e` |
| `tag-sand` | `#eee4dc` | `#654029` |

Elle ne prend jamais la teinte du Club, qui dit « actif » ou « cliquable », ni la couleur d'un sujet. Elle n'a jamais d'icône. La valeur la plus courante d'une liste (« Joueur ») est neutre. Le Support attribue les teintes dans une seule table : une valeur garde la sienne sur tous les écrans, plusieurs valeurs peuvent partager la même. Une liste saisie librement par le Club reste neutre.

**Amendement ([#99](https://github.com/WebisportOrg/webisport-design/issues/99), décembre 2026).** Quand le Club choisit lui-même la couleur d'une valeur (le secteur d'un partenaire, la catégorie d'un article du wiki), **l'Étiquette de l'app garde cette couleur en fond**. L'encre se choisit dans le paquet, par `inkOn` : le blanc s'il tient 4,5:1, sinon l'encre foncée du Socle, sinon le noir pur, le seul qui tienne sur quelques teintes moyennes. Ce n'est pas une seconde dérivation (ADR 0006) : aucune couleur n'est calculée, et la règle est celle de l'encre d'un aplat du Thème, écrite une fois en TypeScript et une fois en Dart, sur les mêmes vecteurs. Le tableau de bord garde sa pastille de couleur à côté du nom. Écartés : le neutre, quatre teintes fixes (le Club ne choisirait plus), et la pastille dans l'app.

## Les graphiques

Des sujets différents prennent la couleur de leur sujet ; les parts ou les étapes d'une même chose prennent les séries du Club, trois au plus, puis « Autres » en gris. Le nom et la valeur de chaque série sont écrits à côté. La 3ᵉ série, à 1,8:1 sur une Carte, ne sert jamais à une courbe : au-delà de deux courbes, on fait deux graphiques.

## Les Clubs déjà enregistrés

Tout le parc est recalculé par `webisport-design deriver` avant que les écrans qui emploient ces rôles arrivent chez un Club. Si un rôle manque malgré tout, le Support prend un neutre fixe pour les teintes et le chrome pour le trait et les séries. Il ne dérive rien, ne rejette pas le Thème et ne revient pas à un ancien calcul. Tout enregistrement exige la version 4.

**Amendement (Question [Passer au design system remanié : Clubs en v4, specs du Pilote et Webigestion](https://github.com/WebisportOrg/webisport-design/issues/64), décembre 2026).** Une seule exception : la section « Couleurs et Écusson » du tableau de bord passe à « Club-house » dans la release du plugin qui apporte la version 4, quelques heures avant le recalcul du parc, fait le même jour. Le plugin refuse une version de règle qu'il ne connaît pas, donc sa release vient forcément d'abord. D'ici au recalcul, les teintes de cette section prennent leur neutre fixe.

## Pistes écartées

- **Garder la teinte du chrome dans tous les cas** : l'interface d'un Club « Jaune et ciel » ou « Noir et orange » resterait grise.
- **Atténuer ou décaler la teinte d'un Club rouge ou vert** : le Club perdrait sa couleur pour lever un doute que l'icône et le mot lèvent déjà.
- **Des couleurs propres à l'argent reçu, au reste à encaisser et au retard**, à côté des états : deux verts, deux oranges et deux roses que personne ne distinguerait.
- **Une encre de la teinte, distincte de `colored-text`** : deux encres du Club presque égales, et une occasion de prendre la mauvaise.
- **« Joueur » à la teinte du Club**, comme dans le prototype : l'Étiquette ressemblait au Bouton « Actions ».
- **L'orange `#e08a1a` du prototype** en aplat : 2,6:1 sur une Carte.
- **Calculer les rôles manquants dans le Support** : ce serait une seconde dérivation (ADR 0006).

## Conséquences

- `RULE_VERSION` passe à 4, avec de nouveaux rôles, vecteurs et paires. Parmi les neuf Thèmes de référence actuels, seuls le texte de « Vert et blanc » (`#027736` → `#006d31`) et celui de « Rouge proche de l'erreur » (`#cd0d38` → `#bc0031`) changent.
- Deux Thèmes de référence fictifs entrent : « Rouge foncé et blanc » (`#8f1a24`, `#ffffff`) et « Noir et orange » (`#17181a`, `#e8641b`).
- Le plugin compare aujourd'hui le nombre de rôles et revient au calcul Vuexy s'il en manque un ; le paquet Dart rejette le Thème entier. Les deux sont à corriger avant la version 4.
- Les Fiches Couleur, Statut, Étiquette, Bouton et Barre de progression sont à reprendre. `colored-text-role` tient. La règle « l'accent est rare » perd le Bouton principal.
- Les hex de cet ADR sont ceux du départ : la source reste `tokens/`, et une correction de contraste à l'émission l'emporte.
