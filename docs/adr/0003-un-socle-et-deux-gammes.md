# Un Socle et deux Gammes

Le design system reprend la méthode de `katalyx-design` (ADR 0003 de Katalyx) : un **Socle** commun, des familles de Supports au-dessus, des Fondations, Composants, Modèles et Fiches aux statuts Brouillon, Spécifiée, Prête et Dépréciée, les niveaux Floor / Reflex / Finish avec la Levée, et un Composant qui naît au deuxième Support de sa famille.

Seuls les noms changent. Dans le domaine de Webisport, « Déclinaison » désigne une variante d'un produit de la boutique, et « Produit » ce produit lui-même (`webisport-context/GLOSSARY.md`). La couche des familles s'appelle donc **Gamme**, et il y en a deux :

- **Outils** : les Supports dont on se sert. Ce sont les apps Flutter (apps sportives, Applications de Club, Musée compris) et le tableau de bord. Les écrans de match en sont le modèle.
- **Publication** : les Supports qu'on lit ou qu'on regarde. Ce sont les Sites publics du club, webisport.com et les contenus de `webisport-studio`.

**Les E-mails du club** ont leur Fiche dans le **Socle**, comme chez Katalyx. Leurs contraintes sont techniques : pas de police web, du hex inliné. Elles valent quel que soit le Support qui envoie l'e-mail.

Le **Thème de Club** n'est pas une couche. C'est un jeu de valeurs qui remplace celles de l'identité Webisport du Socle, sous les rôles, et il vaut dans les deux Gammes (ADR 0004).

Décidé à la Question [Architecture en couches et périmètre du Thème de Club](https://github.com/WebisportOrg/webisport-design/issues/6).

## Pistes écartées

- **Séparer le tableau de bord des apps** : l'un est un desktop dense, les autres sont sur mobile. Mais les Composants sont de toute façon natifs par plateforme, et les deux servent à faire, avec des états et des tables.
- **Une troisième Gamme pour les vidéos** : le design system ne règle que leur rendu visuel, et ces règles sont celles de Publication.
- **Le Thème de Club comme couche** entre le Socle et les Gammes : il ne crée aucune structure, il ne fait que remplacer des valeurs.
- **Famille** et **Usage** comme nom de couche : « famille » se confond avec la famille d'un Membre dans les Inscriptions, et « Usage » sonne mal (« l'Usage Outils »).

## Conséquences

- La doc se range par Socle, puis par Gamme, comme chez Katalyx. Un agent qui travaille sur le tableau de bord charge le Socle et Outils, rien d'autre.
- Les apps sportives et les Applications de Club sont dans la même Gamme : seule l'identité les sépare, pas la structure.
