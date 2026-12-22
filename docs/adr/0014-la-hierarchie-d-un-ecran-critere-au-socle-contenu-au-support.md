# La hiérarchie d'un écran : le critère au Socle, le contenu au Support

Farid a relu la Fenêtre d'une Tâche de Chantier dans Webigestion. Tout y a le même poids : le titre, les Statuts, la description, les blocages, le journal. Il demande que la description soit marquée comme l'information principale, que les blocages descendent plus bas et que la fiche soit découpée en blocs. La même question se pose pour les pages de détail de l'app et pour le tableau de bord du plugin. Jusqu'ici, le design system ne disait pas comment désigner l'information principale d'un écran, ni dans quel ordre ranger ses blocs, sauf dans le Modèle « Liste et sa fiche ». La note de recherche [`docs/recherches/2026-12-18-hierarchie-des-fiches.md`](../recherches/2026-12-18-hierarchie-des-fiches.md) compare les sources du workspace avec Material 3, Carbon, Atlassian, GOV.UK, Polaris et le HIG d'Apple.

**Le design system fixe le critère de hiérarchie et les moyens de la marquer. Chaque Support choisit ce qui est principal sur ses propres écrans.** C'est le partage que font Polaris, Carbon et Material 3 : le système publie des principes et des gabarits, et laisse le contenu au produit.

**Le critère est une Fondation du Socle, « Hiérarchie »**, qui vaut pour les deux Gammes :

- un écran a une seule information principale, et elle est marquée ;
- les blocs se rangent dans cet ordre : ce qui permet d'agir, puis le contexte, puis les relations, puis l'historique ;
- chaque bloc a un titre, et le contenu qu'on ouvre rarement est replié.

Les moyens de marquer restent dans leurs Fiches (Élévation, Espacement, Typographie, puis le Titre de section et la Carte Mise en avant de chaque Gamme). La Fondation renvoie à ces Fiches sans redéfinir leurs valeurs.

**Une fiche d'objet qu'on traite depuis une liste passe dans un Panneau, et non dans une Fenêtre.** La Fenêtre reste réservée aux tâches courtes. La fiche d'une Tâche ou d'une Publication de Webigestion s'ouvre dans un Panneau latéral, qui laisse la liste visible et utilisable à côté. **Le Panneau passe donc de P2 à P1** dans l'inventaire des Outils. C'est un amendement à l'inventaire de départ de l'ADR 0012 : le Panneau devient nécessaire à Webigestion avant la v1, et le tableau de bord en a déjà ses propres versions. Pour la même raison, la Fiche Élévation est écrite avant le reste du second lot : elle décrit le relief sans ombre, dont le Panneau a besoin.

Décidé au grilling du 18 décembre 2026, sur les issues [#38](https://github.com/WebisportOrg/webisport-design/issues/38), [#39](https://github.com/WebisportOrg/webisport-design/issues/39), [#40](https://github.com/WebisportOrg/webisport-design/issues/40) et [#41](https://github.com/WebisportOrg/webisport-design/issues/41).

**Amendement ([ADR 0016](0016-direction-club-house.md)).** L'information principale unique vaut pour un écran où l'on traite une chose. Un écran d'ensemble (accueil, liste, statistiques, fiche à Onglets) en est dispensé. Le relief passe aussi par une ombre douce, neutre, sous les Cartes : la dernière piste écartée ne tient plus.

## Ce qui en découle

- **Les règles** : deux règles Reflex vérifiées en relecture, `one-main-information` et `block-opens-with-heading`, et une règle Finish, `block-order`, pour l'ordre des blocs. L'ordre admet trop d'exceptions légitimes pour bloquer une relecture.
- **La Carte Mise en avant** porte désormais l'information principale de l'écran, et plus seulement « ce qu'il faut faire maintenant ». Sur la fiche d'un Club, rien ne change : l'information principale y reste la Prochaine action.
- **Le Panneau a deux variantes.** La variante non modale, par défaut, sert à lire et traiter une fiche à côté d'une liste : elle pousse la liste, elle a sa propre adresse, et elle devient une page sous son point de rupture. La variante modale sert à une tâche trop longue pour la Fenêtre qu'on veut faire sans quitter la liste : elle se pose sur le voile et n'a pas d'adresse.
- **Le Modèle « Liste et sa fiche »** gagne une variante « fiche en Panneau » : sans colonne d'identité, avec l'information principale dans la Carte Mise en avant. La fiche en page reste la forme d'une fiche qui a une identité et des Onglets.
- **Les feuilles du bas de l'app** quittent l'entrée du Panneau et deviennent une entrée à part, « Feuille du bas », en P2.
- **Webigestion**, Pilote de la Gamme Outils, applique ces décisions en premier, à la Tâche et à la Publication. Ce qu'on y découvrira reviendra ici en amendement. L'app et le plugin suivront lors de leur migration.

## Pistes écartées

- **Laisser chaque Support décider seul** : cela contredit l'amendement de l'ADR 0012, puisque Webigestion ne code aucun écran sans Fiche Spécifiée. L'app et le plugin réinventeraient chacun leur hiérarchie.
- **Faire dire au design system ce qui est principal sur chaque écran** : aucun des systèmes étudiés ne le fait. Le design system ne connaît pas assez chaque métier pour en décider.
- **Un Modèle « Fiche en Fenêtre »** : il installerait une fiche longue dans une modale, ce que déconseillent la Fiche Fenêtre, Carbon, Atlassian et Apple.
- **Du relief par une ombre** : l'ombre reste interdite en Floor (`hard-shadow-misused`, `gradient-or-glow`, ADR 0005). Le relief vient de deux plans de couleur, du filet et d'un point focal unique (Fiche Élévation).
