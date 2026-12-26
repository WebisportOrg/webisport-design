# Personnalité et Signatures

Webisport n'a aujourd'hui qu'une signature visible, celle des écrans de match de l'app. Le tableau de bord, les Sites publics, les E-mails et webisport.com portent chacun l'identité d'un gabarit tiers. Surtout, la plupart des Supports d'un Club portent le Thème du Club, et non le bleu de Webisport. L'identité ne peut donc pas tenir à la couleur.

Le design system fixe **une personnalité** en trois adjectifs : **lisible, fiable, fier**. Lisible : on lit l'écran en deux secondes, d'une main. Fiable : l'information est juste et n'invente rien. Fier : l'écran met le Club à l'honneur, comme un programme de match.

Elle se traduit en quatre **principes** :

1. **Le Club d'abord** : sur les Supports d'un Club, Webisport s'efface. La couleur vive vient du Thème de Club et des écussons réels, et le reste de l'écran reste neutre.
2. **Lisible au bord du terrain** : le contraste AA est un minimum, et la hiérarchie se voit d'abord.
3. **Dense et calme** : beaucoup d'information, aucune décoration (ni dégradé, ni carte à icône, ni émoji).
4. **Rien d'inventé** : aucune promesse sans preuve (`webisport-context/docs/communication/fonctions-et-preuves.md`) et aucune image générée dans un Support publié.

Il fixe aussi cinq **Signatures**, tirées des écrans de match. Ce sont des traits de structure, pour que Webisport se reconnaisse sous le Thème d'un Club :

1. Les **capitales condensées** pour les noms, les titres et les chiffres.
2. L'**ombre dure décalée, sans flou**, sous les boîtes de chiffres (scores, dates).
3. Le **chrome foncé et le contenu clair** posé dessus, avec un coin arrondi et la languette de journée.
4. Les **bandes diagonales** issues de l'Emblème, aux couleurs du Thème en vigueur.
5. La **liste des tics interdits** (crible hallmark).

**Amendement ([ADR 0016](0016-direction-club-house.md)).** Le principe 1 dit désormais que la couleur du Club se voit partout et que les autres couleurs ne viennent que d'un sujet. Le principe 3 devient « Clair et vivant ». Les capitales, le chrome foncé et le trait oblique sont des Signatures constantes ; l'ombre dure, le coin arrondi et les bandes sont des Signatures de lieu. Les tics interdits ne sont plus une Signature : ce sont des règles, chacune à son niveau. Le trait oblique est debout dans les deux Gammes.

Changer une Signature demande un nouvel ADR, ou un amendement de celui-ci. L'Emblème et Néo ne sont pas des Signatures. Ils sont réservés aux Supports à l'identité Webisport, parce que l'écusson du Club tient leur place ailleurs.

Sur les Supports d'un Club, Webisport n'apparaît que par une **mention discrète** « Propulsé par Webisport », à des places fixes : écran « À propos » de l'app, pied du Site public, pied des E-mails, fiches des stores. Elle n'apparaît jamais dans le chrome ni à côté de l'écusson.

**Amendement ([#99](https://github.com/WebisportOrg/webisport-design/issues/99), décembre 2026).** Le pied du Menu de l'app est une place de plus : la mention y remplace « By Webisport © », tout en bas du tiroir, sur fond clair et loin de l'écusson.

Décidé à la Question [Identité de Webisport : personnalité, Signatures, sources de vérité et sport](https://github.com/WebisportOrg/webisport-design/issues/5).

## Exception : les E-mails du club

Les E-mails n'ont pas de police web : Gmail supprime `@font-face`. La Signature des capitales condensées ne s'y applique donc pas. La sobriété du gabarit et la mention de Webisport y portent la reconnaissance.

## Pistes écartées

- **« Sportif, énergique, moderne »** : c'est le registre qui produit les dégradés, le bokeh et les héros flous relevés sur webisport.com et dans les vidéos.
- **« Proche, simple, vivant »** : trop générique pour trancher un choix d'écran.
- **L'Emblème ou le bleu comme Signature** : ils disparaissent sous le Thème d'un Club.
- **Une marque blanche totale** sur les Supports d'un Club, ou au contraire **le logo de Webisport visible dans l'app** d'un Club.

## Conséquences

- Les tics relevés sortent : héritage de Vuexy dans le tableau de bord, thème ThemeForest de webisport.com, imagerie IA et bokeh du film de lancement v2.
- Les bandes diagonales, absentes de l'app aujourd'hui, devront y trouver leur place. Les directions visuelles le diront.
- La mention « temps réel » des captures stores de FC Carros contredit « Rien d'inventé ».
