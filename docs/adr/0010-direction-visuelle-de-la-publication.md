# Direction visuelle de la Publication et des E-mails du club

Aujourd'hui, la Publication n'a pas de visage commun. Les Sites publics des Clubs prennent le kit Elementor, réglé à la main Club par Club, et webisport.com porte un thème ThemeForest à six familles de polices. Les vidéos de `webisport-studio` emploient des dégradés, du bokeh et des images générées. Les E-mails du club ne lisent que `couleur_1`, sur un gabarit aux gris de Tailwind. L'ADR 0005 a fixé la direction des Outils et renvoyé les grandes bandes à la Publication. Il restait à dire à quoi ressemble la Publication, et quelle place y tiennent l'Emblème et Néo.

Décidé à la Question [Direction visuelle de la Publication et des E-mails du club, Néo compris](https://github.com/WebisportOrg/webisport-design/issues/10), sur un prototype de trois directions (branche `proto/direction-publication`).

**Amendement ([ADR 0016](0016-direction-club-house.md)).** Les Outils sont passés à « Club-house », qui remplacera aussi « Programme » dans la Publication, par un chantier propre. D'ici là, cet ADR reste en vigueur, et les règles de style assouplies s'appliquent déjà à la Publication.

## Une seule direction : « Programme »

La Publication reprend la direction des Outils (ADR 0005) : chrome en haut avec l'Écusson à cheval, contenu clair au coin arrondi de 24, Boîtes de chiffres, trait oblique devant les titres. Un parent passe de l'app du Club au Site du Club sans changer de repères.

Deux emprunts s'y ajoutent :

- **Un seul bloc en Affiche par page d'accueil**, avec de grandes bandes aux deux couleurs et un titre d'affiche. Sur le Site public, c'est un bloc « prochain match ». Sur webisport.com, c'est le bloc d'ouverture. Les grandes bandes ne vivent que dans ce bloc, dans les contenus du Studio et sur l'écran de démarrage. Sur téléphone, elles se réduisent et ne passent jamais sous un titre.
- **La mise en page « Journal » pour lire** : les articles du Site public et les pages de fonctions et d'aide de webisport.com. Elle donne une colonne de lecture et des tableaux à filets, sans rangée de cartes à icône.

## Site public d'un Club

Le kit Elementor reçoit ses quatre couleurs systèmes du Thème résolu (ADR 0004 et 0006) :

| Couleur Elementor | Rôle |
|---|---|
| Principale | chrome (aplat exact) |
| Secondaire | accent (aplat exact) |
| Texte | encre du Socle |
| Accent | texte coloré, dérivé du chrome |

Le kit est verrouillé pour le Rédacteur : il ne choisit ni couleur ni police, et Fjalla One et DM Sans sont fixées. Les pages WooCommerce en héritent. Le pied porte « Propulsé par Webisport ».

## webisport.com

webisport.com suit la structure « Programme » sous l'identité Webisport. Son bloc d'ouverture en Affiche se pose sur le bleu nuit, avec les bandes bleues et rouges de l'Emblème. Les pages de fonctions et d'aide sont en « Journal ». Chaque fonction montrée vient du catalogue « fonctions et preuves ». L'Emblème est dans l'en-tête, et le logo complet dans le pied. Le slogan « Un ballon, une équipe » n'est pas validé.

## E-mails du club : en-tête blanc et filet

- **En-tête** : l'Écusson et le nom du Club sur fond blanc. L'Écusson y tient sans pastille.
- **Filet** : dessous, un filet aux deux couleurs, chrome sur quatre cinquièmes et accent sur un cinquième. Si l'accent est quasi blanc, le filet passe au chrome seul.
- **Corps** : bouton en aplat de chrome. Le code de connexion se lit dans un cadre au texte coloré dérivé du chrome.
- **Pied** : « Propulsé par Webisport ».
- **Contraintes techniques**, inchangées : police du système, hex inliné, 600 px, aucune icône, aucune image hormis l'Écusson.

Le filet montre la couleur du Club même quand le chrome passe au neutre foncé, comme pour un Club jaune et ciel. Un en-tête en aplat de chrome ne la montrait plus.

## Contenus de `webisport-studio`

Le Studio applique les directions selon le contenu :

- **Tutoriels** : « Programme », sur fond uni bleu nuit avec un petit groupe de bandes.
- **Films de lancement et visuels de match** : « Affiche ».
- **Présentations** : « Journal ».

Aucun dégradé, aucun bokeh, aucune capitale espacée, aucune image générée. Une fonction montrée vient du catalogue « fonctions et preuves », et les captures de la démo portent la mention « données de démonstration ».

**Un contenu consacré à un Club porte le Thème de ce Club** : visuel de match, captures stores, vidéo du Club. Il n'a ni Emblème ni Néo, et il se termine par « Propulsé par Webisport ». Cela amende l'ADR 0004.

## Néo et l'Emblème

**Néo est un Guide.** Il montre et il explique. Il apparaît dans les tutoriels, dans l'aide de webisport.com et des apps sportives, et sur le carton de fin des vidéos de Webisport. Il n'apparaît jamais en tête d'une page, dans un état vide ni dans une bulle de promesse.

Son dessin actuel a les membres clairs, et ils disparaissent sur fond clair. Tant que sa variante aux membres bleu nuit n'est pas dessinée, Néo ne se pose que sur un fond foncé. Une nouvelle pose se dessine à la main, se valide et entre dans `webisport-design` avant tout usage.

**Amendement (spec du design system).** « À la main » veut dire tracé en vecteur, par une personne ou par un agent qui écrit le SVG, jamais produit par un modèle d'image. Une pose n'entre qu'après la validation de Victor dans une PR. Les glyphes métier des icônes (ADR 0005) suivent la même règle, validés sur une Planche à côté de Material Symbols Rounded.

| | Taille minimale à l'écran | Zone de protection |
|---|---|---|
| Emblème | 24 px | un quart de sa taille |
| Néo | 96 px (en dessous, le visage se perd) | — |

L'Emblème se pose sur fond clair, ou sur une pastille blanche sur le bleu, le bleu nuit ou une photo.

**Ne jamais :**
- recolorer Néo ou l'Emblème, ni les mettre en dégradé ;
- les poser sur un Support de Club ou à côté d'un Écusson ;
- répéter l'Emblème en motif ou le placer dans les bandes ;
- générer ou redessiner Néo à la volée.

## Pistes écartées

- **« Affiche » partout** : ses grandes bandes recouvrent les titres sur téléphone et dans les visuels carrés. Pour un accent quasi blanc, elles deviennent de grandes bandes blanches. Et la Publication s'éloignerait de l'app du Club.
- **« Journal » partout** : la Signature 3 (chrome foncé) ne tiendrait plus que dans le pied et un filet.
- **« Affiche » pour l'accueil de webisport.com** : elle donnerait à webisport.com un autre Modèle d'accueil que celui des Sites publics.
- **E-mail à en-tête en aplat de chrome** : un Club sans couleur foncée n'y voit plus sa couleur, et l'Écusson demande une pastille.
- **E-mail « lettre », sans couleur** : il ne porte presque plus le Thème du Club.
- **Néo en hôte** (accueil du site, états vides des apps) : il prendrait la place du produit et des preuves.
- **Néo en simple signataire** (fin et pied seulement) : il perdrait son rôle d'explication dans les tutoriels.

## Conséquences

- Le CSS `club-website.css` et le gabarit d'en-tête et de pied du thème enfant suivent la direction « Programme ». Le bleu `#004AAD` posé à la main dans le pied de la démo disparaît.
- Les réglages de couleur et de police du kit Elementor sont retirés au Rédacteur.
- Le gabarit `class-webisport-club-email-layout.php` passe à l'en-tête blanc et au filet, et quitte la formule YIQ et les gris de Tailwind.
- webisport.com quitte le thème Appilo, Poppins et ses cartes à icône.
- Les productions du Studio quittent les fonds en dégradé radial et le bleu `#020027` du film v2.
- Il reste du travail d'exécution : une variante de Néo aux membres bleu nuit pour les fonds clairs, et la vectorisation de l'Emblème et de Néo.
