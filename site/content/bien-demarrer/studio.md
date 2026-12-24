---
rang: 4
nom: Un contenu du Studio
quand: On le lit ou on le regarde : une vidéo, un visuel, une présentation, un document.
resume: Un contenu de la Publication. Ses règles et ses valeurs sont là ; les Fiches de ses Composants restent à écrire, et l'inventaire dit lesquelles.
gamme: Publication
direction: Programme
identite: Webisport, ou le Club à qui le contenu est consacré
---

## Installer le paquet et ses garde-fous

À la racine du Studio.

```sh
npm install --save-dev --save-exact @webisport/design@{{version}}
npx webisport-design init --gamme publication --identite webisport
```

## Prendre les jetons de la Publication

La feuille porte les couleurs, les tailles et les deux polices. Adaptez le chemin à la place de votre page.

```html
<link rel="stylesheet" href="node_modules/@webisport/design/publication.css" />
```

## Prendre l'échelle du rendu

Une vidéo, une page A4 et une diapositive ont chacune leurs tailles de texte, dans la Fiche [Typographie](/socle/typographie/#vidéo-1080p-a4-diapositive).

## Choisir l'identité, et une seule

À l'identité Webisport, le logo et l'Emblème se posent [à leurs tailles et avec leur zone](/principes/#le-logo-l-embleme-et-neo). Un contenu consacré à un Club porte son [Thème](/themes-de-club/) et son [Écusson](/socle/ecusson/), sans Emblème ni Néo, et finit par « Propulsé par Webisport ».

## Ne rien inventer

Une fonction montrée est prouvée, une donnée fictive le dit à l'écran, et aucune image n'est générée. Ces règles sont [Floor](/publication/toutes-les-regles/#floor).

## Vérifier

La commande lit les feuilles et le code du contenu, jamais l'image rendue. [Faites relire](/bien-demarrer/agent/#faire-relire) le rendu avant de le livrer.

```sh
npm run design:check
```

## Ensuite

- [Les règles de la Publication](/publication/toutes-les-regles/)
- [Publication](/publication/), ce qui reste à écrire
- [Signatures](/socle/signatures/), les bandes, le trait et l'ombre dure
- [Couleur](/socle/couleur/), le bleu nuit et les fonds clairs
