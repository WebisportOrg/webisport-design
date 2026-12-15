# Distribution publique et version unique

Chaque Support doit recevoir les jetons, le module de dérivation, les polices, les logos et le skill du design system, puis leurs mises à jour. Les Supports sont en Dart (Applications), en PHP sans npm (`plugin-webisport`), en TS (`webisport-studio`) et en Vite + React (Webigestion, le SaaS de gestion ; corrigé à #25). Tous les dépôts de Webisport sont privés.

On reprend l'ADR 0006 et l'ADR 0014 de Katalyx, et on fait trois choix difficiles à défaire.

**`webisport-design` devient public** à sa première release, avec ses issues. Un dépôt privé demanderait un jeton dans chaque CI Flutter, chaque build et chaque session d'agent dans le cloud. Le code et les sorties sont sous MIT. Le nom de Webisport, le logo, l'Emblème et Néo restent réservés (`TRADEMARKS.md`), et les polices gardent leur licence OFL. Aucune donnée de Club n'entre dans le dépôt (ADR 0004).

**Tout le design system a une seule version** `vX.Y.Z`, portée par un tag git : le paquet npm, le paquet Dart et le skill `design-system`. Une version majeure renomme ou retire un rôle ou un Composant, ou change visiblement la règle de dérivation. Une mineure ajoute quelque chose ou change une valeur. Une corrective ne change aucun rendu voulu.

**Le skill est copié dans chaque Support, au même tag que son paquet.** C'est le Support qui tire la montée de version, quand quelqu'un y travaille : le paquet et le skill montent dans la même PR. Aucune PR n'est poussée depuis `webisport-design`.

Décidé à la Question [Chaîne de génération, distribution et garde-fous](https://github.com/WebisportOrg/webisport-design/issues/8).

## Les paquets

Le dépôt est un workspace pnpm. La racine, privée, est l'usine : `tokens/`, `chaine/`, `assets/` (logo, Emblème, Néo, TTF), `docs/`, `skills/`, CI.

- **`packages/design/` → `@webisport/design`**, publié sur npmjs en trusted publishing OIDC. Il contient les CSS des Gammes (`outils.css`, `publication.css`), le pont Tailwind v4 `@theme inline`, le module de dérivation (ESM, navigateur et Node), la commande `webisport-design` (`deriver`, `sync`, `init`, `verifier`), la table des valeurs des E-mails, les polices en woff2 et les logos, dont le PNG des e-mails.
- **`packages/webisport_design/` → le paquet Dart**, consommé par git au tag.

## Chaque Support

- **Applications** : le code partagé dépend de `webisport_design`. Le `webipackage` de chaque Club ne garde que sa configuration (URLs, clés, Écusson, icône, écran de démarrage, stores) et son Thème de mise en service. Ce Thème est écrit par `webisport-design deriver --club <url>` lors de la préparation d'une version.
- **`plugin-webisport`** : un `package.json` minimal épingle `@webisport/design`, et `webisport-design sync` copie les fichiers dans `assets/vendor/webisport-design/`. La table des E-mails y devient un tableau PHP. La copie est commitée et vérifiée contre la version épinglée, donc le déploiement FTP ne change pas.
- **SaaS de gestion** : `@import "@webisport/design/tailwind.css"`, avec les variables de la Gamme Outils, dès la v1. Il n'y a aucun Composant React avant un deuxième Support web qui en a besoin (ADR 0003).
- **`webisport-studio`** : ses `brand.ts` lisent les valeurs de Publication dans le paquet npm.

## Pistes écartées

- **Un dépôt privé** et un registre privé : un jeton partout, y compris pour la dépendance git Dart.
- **Une version par paquet** : toutes les cibles sortent de la même source.
- **Dependabot**, ou **une PR de montée poussée à chaque release** : le paquet monterait sans le skill, et les PR pourriraient dans les Supports en sommeil.
- **Le skill installé globalement** : les sessions dans le cloud en seraient privées, et il décrirait la dernière version à un Support resté sur une plus ancienne.
- **Une archive de Release téléchargée par script**, ou **un paquet Composer** pour le plugin : un canal de plus, alors que npm sert aussi à lancer `verifier`.
- **Les valeurs des Clubs dans `webisport-design`** : refusé par l'ADR 0004.

## Conséquences

- Avant le passage en public : gitleaks sur tout l'historique, retrait des données des Clubs réels des issues et des recherches, et suppression des branches `proto/*` une fois leur Question close.
- Plus aucun Support ne charge ses polices depuis Google Fonts à l'exécution.
- Les sorties générées sont versionnées et couvertes par le test de dérive.
- Le plugin gagne un `package.json`, qui ne sert qu'au design system.
