---
rang: 5
nom: Faire travailler un agent
quand: Vous confiez un écran ou un texte à Claude Code, dans n'importe quel Support.
resume: Une commande installe le skill design-system et les garde-fous. L'agent charge alors les mêmes Fiches que vous, à la version du paquet, et chaque règle qu'un automate sait lire le retient.
---

## Installer le paquet

À la racine du Support, à une version exacte. Un Support sans `package.json` en reçoit un.

```sh
npm install --save-dev --save-exact @webisport/design@{{version}}
```

## Installer le skill, les hooks et les règles

Dites la Gamme (`outils` ou `publication`) et l'identité (`webisport` ou `club`) du Support. Commitez ce que la commande écrit : `.claude/`, `webisport-design.json` et `package.json`.

```sh
npx webisport-design init --gamme outils --identite club
```

## Absorber l'existant

Dans un Support qui a déjà du code, une règle nouvelle trouve des infractions. Le Cliquet les compte et ne peut que baisser : une de plus est refusée. Nommez les règles que `npm run design:check` a citées.

```sh
npx webisport-design verifier --absorber=hardcoded-color,hardcoded-spacing
```

## Confier la tâche

Le skill se charge de lui-même dès que la tâche touche un écran. Dites ce que la personne vient y faire, et citez la Fiche si vous la connaissez. Par exemple :

```text
Ajoute un filtre par catégorie à la liste des licenciés, d’après la Fiche Barre de filtres du design system.
```

## Laisser les hooks tenir la boucle

Après chaque modification, le Floor du fichier est vérifié. À la fin du tour, tous les fichiers modifiés le sont. Vous pouvez lancer la même vérification.

```sh
npx webisport-design verifier --modifies
```

## Répondre quand une règle bloque

Sur une règle Floor, l'agent s'arrête et vous le dit : elle n'a pas d'exception. Une règle Reflex admet une [Levée](/contribuer/#la-levee), écrite et justifiée à côté du code.

## Faire relire

Une fois `design:check` vert, un agent neuf relit le changement, sans l'historique de la session : il juge ce qu'un automate ne voit pas. Joignez son avis et des captures à la PR. Par exemple :

```text
Relis ce changement avec le relecteur du skill design-system (.claude/skills/design-system/relecteur.md), dans un agent neuf.
```

## Monter de version

Installez la nouvelle version, puis relancez `init` : le skill suit le paquet, et la commande liste les règles nouvelles, retirées ou reformulées. Dans le plugin, lancez aussi `npx webisport-design sync`. Le tout dans la même PR.

## Ensuite

- [Les niveaux de règle](/socle/regles/#les-niveaux)
- [Toutes les règles du Socle](/socle/toutes-les-regles/)
- [Nouveautés](/nouveautes/), version par version
- [Contribuer](/contribuer/), quand le design system manque de quelque chose
