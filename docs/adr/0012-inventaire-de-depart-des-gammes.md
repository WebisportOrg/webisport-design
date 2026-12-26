# L'inventaire de départ des Gammes : compter les Supports, fusionner les badges, garder chez soi ce qui ne sert qu'une fois

L'ADR 0011 a fixé la forme des inventaires et leur critère P1 : une entrée existe dans deux Supports de sa Gamme, ou un Pilote ne peut pas migrer sans elle. Le relevé fait Support par Support a montré trois difficultés. D'abord, chaque Pilote a besoin de presque tout, et le second critère laissait entrer ce qui ne sert qu'à lui, comme les écrans de match de l'app. Ensuite, le Studio n'a aucun code partagé : ses productions recopient chacune leurs bandes, leurs cartons et leurs cadres de téléphone. Enfin, le mot « badge » recouvrait une quarantaine d'éléments qui jouent trois rôles.

Les listes sont dans [`docs/design-system/outils/inventaire.md`](../design-system/outils/inventaire.md) et [`docs/design-system/publication/inventaire.md`](../design-system/publication/inventaire.md).

Décidé à la Question [Inventaire de départ des Gammes Outils et Publication](https://github.com/WebisportOrg/webisport-design/issues/13).

## Compter

- **Le second critère P1 veut dire qu'un second Support de la Gamme l'emploiera avant la v1.** Il sert surtout au SaaS de gestion, qui n'a pas encore de code : ses premiers écrans (connexion, suivi des Clubs, tâches en liste) font entrer la Table, la Barre latérale ou le Menu. Ce qui ne sert qu'à un Support y reste, même si ce Support est un Pilote, et suit les Fondations et les Signatures.

  **Amendement (Question [#36](https://github.com/WebisportOrg/webisport-design/issues/36), décembre 2026).** Webigestion ne code aucun écran avant que la Fiche de ses Composants soit Spécifiée : pour lui, la Fiche est le contrat de l'écran. Un Composant dont un écran de Webigestion a besoin, et que nul autre Support n'emploie, entre donc en P1 avec les plateformes `react` seules, et sa rubrique Plateformes dit que le code vit dans Webigestion. Le paquet n'en livre aucun code (ADR 0011) : la règle écartée plus bas, faire entrer dans le paquet ce qu'un seul Pilote emploie, reste écartée. Les premiers sont le Graphe des blocages et la Liste de lignes des Chantiers. Les écrans propres aux apps, eux, restent chez elles : elles ont leur code partagé et n'attendent pas de Fiche pour coder.
- **Le Studio compte pour un Support par forme de contenu** : tutoriel, film, visuel, présentation, document. Les apps Flutter comptent pour un seul Support parce qu'elles partagent un code (ADR 0011) ; les productions du Studio n'en partagent aucun. Leur code partagé vit dans `webisport-studio`, jamais dans le paquet.
- **webisport.com** ne fait entrer aucune entrée en P1 : il migre après la v1.
- **Amendement ([ADR 0014](0014-la-hierarchie-d-un-ecran-critere-au-socle-contenu-au-support.md), [#40](https://github.com/WebisportOrg/webisport-design/issues/40), décembre 2026).** Le Panneau passe de P2 à P1 : la fiche d'une Tâche ou d'une Publication de Webigestion quitte la Fenêtre pour lui, et le tableau de bord a déjà ses panneaux latéraux. Les feuilles du bas de l'app, qu'il couvrait, deviennent une entrée à part, la Feuille du bas, en P2.
- **Amendement ([#47](https://github.com/WebisportOrg/webisport-design/issues/47), décembre 2026).** Le Modèle Assistant en étapes passe de P2 à P1 : le tableau de bord, Pilote, en a besoin dès ses premières tranches (la création d'un événement, les assistants de licence), et le prototype de sa coquille (plugin-webisport#142) a retenu l'assistant en page plutôt que la Fenêtre multi-étapes d'aujourd'hui. Les assistants de licence de l'app restent dans l'app, hors du Modèle.
- **Amendement ([#53](https://github.com/WebisportOrg/webisport-design/issues/53), décembre 2026).** Le Choix multiple passe de P2 à P1, décidé par le propriétaire du produit : le tableau de bord, Pilote, filtre ses Inscriptions sur plusieurs valeurs de cinq filtres (plugin-webisport#160), et a créé le Composant dans son Socle plutôt que de ramener ces filtres à une seule valeur. Les choix de personnes parmi des centaines (`group-member-picker.js`, `training-callup-picker.js`) quittent son « Remplace » : ils se cherchent sur le serveur, et prennent une Table à Cases de ligne.
- **Amendement (Question [Fixer les valeurs des Fondations et la liste des Composants à reprendre](https://github.com/WebisportOrg/webisport-design/issues/63), décembre 2026).** L'inventaire des Outils change avec la direction « Club-house » (ADR 0016) :
  - **entrent en P1** : la Carte de chiffres, Composant distinct de la Boîte de chiffres ; le Modèle Accueil, qui était en P2, parce que c'est l'écran qui fait l'effet en démo ;
  - **la Fiche Étapes**, en P1 mais jamais écrite, sert au Formulaire en sections comme à l'Assistant en étapes ;
  - **la Boîte de chiffres** perd ses variantes Filtre et Lien, reprises par la Bande de chiffres, désormais faite de Cartes de chiffres ;
  - **l'anneau** est une forme de la Barre de progression, pas un Composant ;
  - **la frise d'échéances** reste dans le tableau de bord, en P3, jusqu'à ce qu'un second Support l'emploie ; de même, aucun Composant de graphique : une Fiche de Fondation « Graphiques » en donne les règles.
- **Amendement ([#97](https://github.com/WebisportOrg/webisport-design/issues/97), décembre 2026).** L'Assistant entre en P1 avec la plateforme `php` seule, bien que le tableau de bord soit seul à l'afficher : son panneau y est réécrit, il porte la seule exception à une règle Floor, et cette exception doit être écrite dans une Fiche. Le code vit dans le plugin.
- **Amendement ([#99](https://github.com/WebisportOrg/webisport-design/issues/99), décembre 2026).** Le Sélecteur de jours et le Décompte des présences entrent en P1 avec la plateforme `flutter` seule, bien que les apps soient seules à les employer. Comme l'Assistant, ils portent des exceptions à des règles (l'ombre dure, la hauteur des contrôles, la place du Lavis), qui doivent être écrites dans une Fiche. Leur code vit dans les Applications ; les autres écrans de match restent hors inventaire.
- **wp-admin n'est pas un Support.** Il garde l'interface native de WordPress, réservée à l'équipe ; les couleurs du Club le quittent pour le formulaire du Thème du tableau de bord (ADR 0006).

## Nommer

- **Un Composant présent dans les deux Gammes y porte le même nom, avec une Fiche dans chacune** : un agent ne charge que le Socle et sa Gamme (ADR 0003). La Boîte de chiffres, le Titre de section et la Carte de match en sont. Le trait commun, comme l'ombre dure de la Boîte de chiffres, reste dans la Fiche des Signatures du Socle.
- **Le Statut, l'Étiquette et le Compteur remplacent le badge.** Le Statut dit un état, avec une couleur d'état fixe et toujours un libellé ; l'Étiquette classe, sans état ; le Compteur pose un nombre sur une icône. « Badge » est exclu du vocabulaire.
- **La Carte est un conteneur seul.** Une carte métier n'en est pas une variante : elle porte son nom, et n'entre dans l'inventaire que si elle remplit la règle du deuxième Support.
- **`StatusMessage` se partage** entre l'État vide (rien à montrer, ou chargement échoué, avec une action et un petit groupe de bandes) et l'Avis (un message au-dessus d'un contenu).
- **Le Bouton principal est en chrome.** Secondaire en filet, discret en texte dérivé, danger aux couleurs d'état. Il n'y a aucun bouton à l'accent : un Club jaune mettrait sa couleur la plus voyante sur chaque action.
- **Identifiant** : un nom anglais en PascalCase, décliné en `WS<Nom>` dans Flutter, `<Nom>` dans React et `.ws-<nom>` en CSS, au préfixe des jetons `--ws-*`. **Plateformes** : `flutter`, `php`, `react`, `remotion`, `html`.

## Pistes écartées

- **Faire entrer les besoins d'un Pilote par son seul statut** : les écrans de match, la messagerie ou le paiement de l'app deviendraient des Composants qu'un seul Support emploie, et le statut de Pilote ferait entrer des éléments dans le paquet, ce que l'ADR 0011 refuse.
- **Le Studio comme un seul Support** : ses cartons, ses cadres et ses bandes, recodés jusqu'à cinq fois et produits par des agents, n'auraient jamais de Fiche.
- **Une Boîte de chiffres dans le Socle** : le Socle n'a aucun Composant (ADR 0003).
- **Garder « Badge » pour tout** : il mêle l'état, qui porte des règles d'accessibilité et de couleur, et le classement neutre.
- **Un bouton à l'accent** : l'accent se réserve aux aplats exacts (ADR 0005), et sous un Thème jaune il domine l'écran.
- **Garder le préfixe `.webisport-`** : il ne s'accorde pas aux jetons `--ws-*` et ne distingue plus le neuf de l'ancien.

## Conséquences

- Outils : 31 Composants et 4 Modèles en P1, en sept rangs, dans l'ordre des besoins du SaaS de gestion, puis des apps et du tableau de bord.
- Publication : 12 Composants et 3 Modèles en P1, en quatre rangs. La Carte de match n'est P1 que si le Pilote Studio livre un visuel de match de FC Carros avant la v1.
- Les E-mails du club restent hors des inventaires : leur bouton, leur bloc de code et leur filet sont dans leur Fiche du Socle.
- Les Supports perdent à leur migration `WhiteButton`, `GreenButton`, `StatusMessage`, l'ancienne navigation de l'app, les `confirm()` et `alert()` natifs, les classes `.webisport-*` et tout « badge ».
- La spec du design system se rédige maintenant par `/to-spec`.
