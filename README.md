# Le design system de Webisport

Il dit ce qui fait qu'un écran, une page, un e-mail ou une vidéo se reconnaît comme Webisport, ou comme le Club qui le porte : les couleurs, les polices, l'espacement, les Composants, les mots, et les règles qui les tiennent.

**Pour le lire, ouvrez le site : [design.webisport.com](https://design.webisport.com).** Chaque Fiche y a sa page, avec ses exemples et ses règles. Le site est généré depuis ce dépôt à chaque version publiée.

## Un Socle et deux Gammes

- **Le Socle** vaut partout : l'identité, les couleurs, les polices, la rédaction, l'accessibilité.
- **Les Outils** servent à travailler : les apps, le tableau de bord d'un Club, Webigestion.
- **La Publication** se lit ou se regarde : les sites publics des Clubs, webisport.com, les vidéos et les visuels.

Un Club, lui, donne deux couleurs et son Écusson. Le design system en calcule un Thème lisible partout. [Essayez deux couleurs](https://design.webisport.com/themes-de-club/), ou lisez [les Principes](https://design.webisport.com/principes/).

## L'employer

[Bien démarrer](https://design.webisport.com/bien-demarrer/) donne les étapes et les commandes exactes, selon ce que vous venez faire :

- [un écran de Webigestion](https://design.webisport.com/bien-demarrer/webigestion/) ;
- [un écran du tableau de bord](https://design.webisport.com/bien-demarrer/tableau-de-bord/) ;
- [un écran des apps](https://design.webisport.com/bien-demarrer/apps/) ;
- [un contenu du Studio](https://design.webisport.com/bien-demarrer/studio/) ;
- [faire travailler un agent](https://design.webisport.com/bien-demarrer/agent/).

Pour le web, tout passe par le paquet npm [`@webisport/design`](https://www.npmjs.com/package/@webisport/design) ; pour Flutter, par le paquet [`webisport_design`](packages/webisport_design/README.md), tiré par git au tag de la version. Tant que la `1.0.0` n'est pas sortie, chaque version est une préversion : épinglez-la exactement.

## Ce que contient ce dépôt

| Dossier | Contenu |
|---|---|
| `docs/design-system/` | les Fiches : le texte que lisent le site, les personnes et les agents |
| `tokens/` | les valeurs, d'où les paquets et les Fiches sont générés |
| `packages/` | les deux paquets publiés, [`design`](packages/design/README.md) et [`webisport_design`](packages/webisport_design/README.md) |
| `skills/design-system/` | le skill des agents, livré avec le paquet |
| `site/` | le site de documentation et ses exemples |
| `GLOSSARY.md`, `docs/adr/` | le vocabulaire, et les décisions avec leurs raisons |

## Y contribuer

[Contribuer](https://design.webisport.com/contribuer/) dit quand un besoin devient un Composant et comment le proposer. [`AGENTS.md`](AGENTS.md) décrit les commandes du dépôt, pour une personne comme pour un agent.

Ce dépôt est public : aucune couleur, capture ni donnée d'un vrai Club n'y entre. Les Clubs des exemples sont inventés.

## Licence

Le code est sous licence MIT ([LICENSE](LICENSE)). Le nom, le logo, l'Emblème et Néo sont réservés à Webisport ([TRADEMARKS.md](TRADEMARKS.md)). Les polices gardent leur licence OFL.
