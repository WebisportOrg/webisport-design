# Cinq Pilotes avant la v1 et l'ordre de migration

Le design system doit passer sur des Supports très inégaux. Les apps Flutter partagent un seul code (`webisport/lib`), et chaque Club n'y garde que son `webipackage`. Le plugin porte à la fois le tableau de bord, le Site public et les E-mails du club, et il est déployé sur tous les sites. Le SaaS de gestion et la refonte de webisport.com n'ont encore aucun code. Trois Clubs sont en production sur les stores (AS Fontonne, AS Vence, FC Mougins), et FC Carros y est encore en démo. Enfin, tous les Supports d'un Club doivent lire le Thème résolu (ADR 0006), qui n'existe pas encore.

On reprend la méthode de Katalyx (ses ADR 0007, 0008 et 0013), avec cinq Pilotes au lieu de trois.

Décidé à la Question [Inventaire de départ, pilotes et ordre de migration](https://github.com/WebisportOrg/webisport-design/issues/11).

## Préversions et Pilotes

Le design system sort d'abord en `0.x`, sous le dist-tag `next`. Tant qu'on est en `0.x`, un rôle mal nommé se renomme sans version majeure, ni recalcul forcé du Thème résolu de chaque Club. `v1.0.0` n'est tagué que lorsque **cinq Pilotes** ont abouti :

- **les apps** : c'est le Support le plus vu et le plus proche de la direction « Programme », et il éprouve l'émetteur Dart et le Thème de mise en service ;
- **le SaaS de gestion** : il naît sur le paquet et éprouve les rôles Outils sur le web. Il n'a pas de Thème de Club ;
- **le tableau de bord** : c'est le seul Support Outils web qui porte un Thème, et le plus loin de la direction ;
- **le Site public** : il éprouve le kit Elementor verrouillé et le bloc Affiche ;
- **le Studio** : avec le Site public, il donne à Publication ses deux Supports.

Un Pilote a abouti quand :

- toutes ses valeurs et ses polices viennent du paquet ;
- il ne viole aucune règle Floor ;
- ses écrans ont été relus face à la direction « Programme » (ADR 0005 et 0010) ;
- chaque manque rencontré est devenu une issue, ou a été corrigé dans une `0.x` ;
- sur un Support d'un Club, il n'emploie que le Thème résolu, jamais une couleur brute du Club.

Pour le SaaS de gestion, ses premiers écrans réels suffisent : on n'attend pas qu'il remplace ClickUp.

Le statut de Pilote ne fait rien entrer dans le paquet. Ce qui ne sert qu'à un Pilote, comme le kanban ou le suivi des Clubs du SaaS de gestion, reste dans ce Pilote.

## Compter les Supports

Pour la règle du deuxième Support (ADR 0003), **les apps Flutter comptent pour un seul Support**, parce qu'elles partagent un code. Sinon, chaque widget de `webisport/lib` servirait déjà dans six Supports, et la règle ne filtrerait plus rien.

- La Fiche d'un Composant naît au deuxième Support de sa Gamme, quelle que soit la plateforme.
- Son code partagé naît au deuxième Support de sa plateforme.

Il n'y a donc aucun widget dans `webisport_design`, qui livre le `ThemeData` et ses rôles. Les widgets restent dans `webisport/lib` et suivent leur Fiche. Le paquet n'a pas non plus de Composant React, tant qu'un deuxième Support React n'en a pas besoin (ADR 0007).

## Ordre jusqu'à la v1

1. **Dans le dépôt** : jetons, chaîne, dérivation en TS, premier lot de Fiches du Socle, inventaires.
2. **Préalables du passage en public** (ADR 0007) : gitleaks, retrait des données des Clubs réels des issues et des recherches, dépôt public, organisation npm, `0.x` sous `next`.
3. **En parallèle** :
   - le **SaaS de gestion**, qui naît sur le paquet ;
   - le **Thème résolu** : formulaire des couleurs du tableau de bord, `webisport-design deriver` sur tout le parc, et les **E-mails du club**, qui ne font plus que lire des hex. Dès cette étape, personne n'écrit plus les couleurs d'un Club hors du formulaire.
4. **En parallèle** :
   - **les apps**, validées sur la Démo foot (avec son Thème fictif) puis sur **FC Carros**, le premier Club réel. FC Carros a le cas le plus dur (jaune et bleu) et n'est pas encore en production sur les stores. Ses fiches stores, qui promettent du « temps réel », sont refaites dans la direction. AS Fontonne, AS Vence et FC Mougins suivent ensemble, à la version suivante du code partagé ;
   - **le tableau de bord**, qui n'attend que le Thème résolu (amendement ci-dessous).
5. **Le Site public** (Démo foot, puis FC Carros), puis **le Studio**, avec les captures stores de FC Carros comme preuve.
6. **`v1.0.0`**.

**Amendement ([#43](https://github.com/WebisportOrg/webisport-design/issues/43), décembre 2026).** Le tableau de bord passe de l'étape 5 à l'étape 4, en parallèle des apps. Sa seule dépendance technique est le Thème résolu (étape 3) ; les apps ne lui apportaient que l'expérience d'un premier Pilote et la validation sur FC Carros. Avec la règle « un Support qui n'a pas encore migré migre la prochaine fois qu'on y travaille, avant tout autre travail » (Après la v1), l'ordre d'origine gelait tout travail sur le tableau de bord jusqu'à la fin du Pilote apps. Le Site public et le Studio gardent leur place. Décidé par Victor en ouvrant la carte de migration du plugin vers le design system (plugin-webisport).

**Amendement (Question [Passer au design system remanié : Clubs en v4, specs du Pilote et Webigestion](https://github.com/WebisportOrg/webisport-design/issues/64), décembre 2026).** Les Pilotes des Outils ne sont plus menés en parallèle : ils passent à « Club-house » ([ADR 0016](0016-direction-club-house.md)) l'un après l'autre.

1. **La `0.12.0`** porte toute la direction en une seule version : règle de dérivation v4, valeurs, crible, Fiches, Modèles, Planches.
2. **Webigestion** monte en premier. Ses erreurs se voient chez l'équipe, avant de toucher un outil que des Clubs emploient en production. Il n'éprouve ni les Thèmes de Club, ni la règle v4, ni le code PHP.
3. **Le plugin** prend la `0.12.x` dans une petite release, avec « Couleurs et Écusson » en « Club-house ». Le parc est recalculé en v4 le même jour. Cette release précède le recalcul, parce que le plugin refuse une version de règle qu'il ne connaît pas.
4. **La première tranche du tableau de bord** repart de zéro, spec comprise. Elle n'est livrée que lorsque tous les sites sont en v4.
5. **Les apps** suivent cette tranche, avec leur propre Carte, directement en « Club-house ». Ce sont les Supports les plus vus, et les plus coûteux à corriger à cause des stores.

Le Site public et le Studio gardent leur place. Là où cet ADR demande des écrans relus face à la direction « Programme », lire « Club-house » pour les Outils.

Les trois jeux de couleurs d'un Club (ADR 0004) disparaissent un à un :

- les paramètres `couleur_1/2` sont repris dans le Thème résolu à l'étape 3 ;
- `color_scheme.dart` disparaît à l'étape 4 ;
- le kit Elementor est verrouillé à l'étape 5.

## Fiches du Socle

- **Spécifiées avant les Pilotes** : Couleur, Typographie, Écusson, Règles, Accessibilité, Rédaction.
- **Avant la v1** : Espacement, Rayon, Élévation, Icônes, E-mails du club, Emblème et Néo, Assistant.

**Amendement ([#86](https://github.com/WebisportOrg/webisport-design/issues/86), décembre 2026).** Il n'y a pas de Fondation Rayon : trois valeurs ne remplissent pas une Fiche. Les arrondis 4, 8 et plein ont leur tableau dans la Fondation Espacement ; le coin de 24 reste dans Signatures.

## Inventaires

Chaque Gamme a son inventaire (`docs/design-system/<gamme>/inventaire.md`), sur la forme de ceux de Katalyx :

- **P1** : la Fiche passe Spécifiée avant le code du Pilote qui en a besoin, et Prête à la v1 ;
- **P2** : listée, sans Fiche ;
- **P3** : candidate.

Une entrée est P1 si elle existe déjà dans deux Supports de sa Gamme, ou si un Pilote ne peut pas migrer sans elle. Les colonnes sont Couche, Nom, Identifiant, Plateformes, Priorité, Thème (rôle du Thème de Club employé : chrome, accent, texte dérivé ou aucun) et Remplace. Un Modèle n'est jamais livré en code.

Les listes elles-mêmes sont l'objet de la Question [Inventaire de départ des Gammes Outils et Publication](https://github.com/WebisportOrg/webisport-design/issues/13).

## Après la v1

- **webisport.com** migre à sa refonte, sans échéance.
- **`webivolley`** suit avec le code partagé.
- **Les productions passées du Studio** restent en archive. Seules les nouvelles suivent le design system.
- Un Support qui n'a pas encore migré **migre la prochaine fois qu'on y travaille**, avant tout autre travail.
- Si l'European Accessibility Act s'applique, les Supports qu'il vise remontent dans l'ordre.

## Pistes écartées

- **Sortir `v1.0.0` d'emblée** : le premier renommage d'un rôle deviendrait une version majeure, imposée à tous les Supports et au Thème résolu de chaque Club.
- **Le SaaS de gestion hors des Pilotes**, né après la v1 : il est presque prioritaire, et, né sur le paquet, il en est le Pilote le moins coûteux.
- **Le SaaS de gestion à la place du tableau de bord** : il n'éprouverait pas le Thème de Club sur le web, et les manques du tableau de bord se trouveraient après la v1.
- **webisport.com comme Pilote Publication** : c'est une refonte complète sans dépôt, et une vitrine publique.
- **Chaque app Flutter comptée comme un Support** : la règle du deuxième Support ne filtrerait plus rien.
- **Un Club déjà en production comme premier Club réel** : ses Parents verraient l'app changer sur une préversion.
- **Une échéance pour les Supports qui n'ont pas migré** : elle forcerait des montées de version que personne ne tire (ADR 0007).

## Conséquences

- Le premier lot de Fiches du Socle et les inventaires précèdent tout code de Pilote.
- Les préalables du passage en public sont sur le chemin critique, puisque le SaaS de gestion et les apps tirent les paquets publiés.
- La spec du design system se rédige après l'inventaire, par `/to-spec`.
