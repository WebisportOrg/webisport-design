# Des garde-fous ast-grep dans chaque Support

Aucun Support ne vérifie aujourd'hui le design : la CI Flutter lance `flutter analyze` avec `flutter_lints`, et le plugin n'a pas de lint. Les Supports sont écrits en cinq langages : Dart, PHP, JS, CSS et TSX. Katalyx livre ses garde-fous par son paquet, avec Biome et GritQL (son ADR 0015), mais ce moteur ne lit que JS et CSS.

**Les garde-fous viennent tous de `@webisport/design`, par la commande `webisport-design`, qui embarque ast-grep épinglé.** Ce moteur lit les cinq langages avec les mêmes règles en YAML. Les règles et leur moteur montent avec le paquet et le skill, dans la même PR (ADR 0007).

`webisport-design init --gamme <outils|publication>` est idempotent, et se relance à chaque montée de version. Il écrit :

- le script `design:check` ;
- les hooks Claude Code : Floor sur le fichier modifié, puis contrôle des fichiers de la branche à l'arrêt (il refuse l'arrêt une fois, puis laisse passer avec un message) ;
- `webisport-design.json`, qui porte la Gamme du Support, son identité (Webisport ou Club) et son cliquet.

`webisport-design verifier` fait trois choses, et rien d'autre :

1. le lint des règles Floor et Reflex, passé par le **cliquet** ;
2. le contrôle des Levées : un Floor, un identifiant inconnu, une raison trop courte ou copiée d'une autre sont refusés ;
3. l'accord du skill et du paquet.

**L'étape `design:check` bloque le déploiement** de chaque Support, dans sa CI : `store-deploy` des Applications, release du plugin, `webisport-studio` ; ou, pour un Support sans CI, dans le script qui est sa seule voie de déploiement (amendement ci-dessous) : Webigestion. Les lints propres à chaque Support (`flutter_lints`, etc.) restent en place. Le relecteur sans contexte de Katalyx est repris tel quel : son verdict ne bloque pas, et Victor fusionne.

Décidé à la Question [Chaîne de génération, distribution et garde-fous](https://github.com/WebisportOrg/webisport-design/issues/8).

**Amendement (#25).** Ce qui compte est que `design:check` bloque le déploiement, pas l'outil qui le lance. Un Support sans CI tient la règle par un script de déploiement, à trois conditions :

- le script est la **seule voie** vers la production : il n'existe ni autre script, ni déploiement à la main, ni accès qui les contourne ;
- il est **versionné** dans le dépôt du Support, et lance `design:check` avant toute construction ;
- il juge **le commit déployé** : il refuse un arbre de travail modifié ou un commit qui n'est pas poussé, pour que ce qui passe le contrôle soit ce qui part en production.

Webigestion, déployé depuis un poste sur son serveur (son ADR 0005), est le premier Support dans ce cas. « Seulement les hooks » reste écarté : un hook se contourne, et ne garde pas la voie de production.

**Amendement ([#97](https://github.com/WebisportOrg/webisport-design/issues/97), décembre 2026).** Le contrôle des Levées reconnaît aussi le tutoiement de l'Assistant, la seule exception à une règle Floor. Sa forme et ses raisons sont dans l'amendement de l'ADR 0009. Aucune autre règle Floor n'en a, et le mécanisme n'en prévoit pas d'autre.

## Le premier lot Floor

- couleur en dur : hex, `Color(0x…)`, `rgb()`, classe Tailwind hors du pont ;
- police hors design system : `google_fonts`, `font-family` en dur, import Google Fonts ;
- dégradé, ombre floue ou halo ;
- émoji en guise d'icône, et famille d'icônes autre que Material Symbols Rounded ;
- rouge d'accent employé comme couleur d'erreur ;
- Écusson recoloré, filtré ou ombré dans le code ;
- Emblème ou Néo référencés sur un Support à l'identité d'un Club ;
- rôle de couleur surchargé à la main (`copyWith(primary:)`, `--ws-*` redéfini hors du bloc injecté) ;
- U+202F non remplacé dans un format de nombre maison.

Les Reflex détectables (rayon et espacement en dur, bouton brut hors Composant…) entrent ensuite, un par un, absorbés par le cliquet. Les règles de Rédaction et d'accessibilité reviennent à la Question [Rédaction et accessibilité](https://github.com/WebisportOrg/webisport-design/issues/9).

## Pistes écartées

- **Biome et GritQL**, comme Katalyx : ce moteur ne couvre ni le Dart ni le PHP, qui sont la majorité du code des Supports.
- **Un moteur par langage** (règles `dart analyze`, PHPCS, ESLint) : trois écritures de chaque règle, à tenir d'accord.
- **Recopier les règles dans chaque Support** : elles ne monteraient plus avec le paquet.
- **Pas de CI**, avec seulement les hooks : une personne ou un autre agent peut pousser sur un Support en production. Un script de déploiement qui est la seule voie vers la production n'est pas « seulement les hooks » (amendement ci-dessus).
- **Des captures de référence dans les Supports** : leurs écrans changent trop souvent.

## Conséquences

- La CI des Applications et celle du plugin ont besoin de Node pour `design:check`.
- Un test de `webisport-design` vérifie que chaque règle dont le vérificateur est le lint a sa règle ast-grep, et l'inverse.
- Une infraction Floor peut figurer dans le cliquet pendant la migration d'un Support, mais aucune ne peut y être ajoutée ensuite.
