# Le design system Webisport

Le design system, ce sont les Fondations, les Composants, les Modèles et les règles qui font qu'un écran, une page, un e-mail ou un contenu se reconnaît comme Webisport, ou comme le Club qui le porte. Il est fait d'un **Socle** et de deux **Gammes**, Outils et Publication. Chaque Gamme a sa direction visuelle : « Club-house » pour les Outils (claire, colorée et aérée, à la couleur du Club, ADR 0016), « Programme » pour la Publication (ADR 0010). Son vocabulaire est celui du [glossaire](https://github.com/WebisportOrg/webisport-design/blob/main/GLOSSARY.md) ; ses décisions sont dans les [ADR](https://github.com/WebisportOrg/webisport-design/tree/main/docs/adr), qui font foi en cas de doute.

Le même texte sert à la personne qui le lit et à l'agent qui le charge. Le skill `design-system` en embarque une copie générée, à la version du paquet de son Support : un Support lit toujours la doc qui correspond à ses jetons (ADR 0007).

## Comment la lire

La doc se range **par Socle, puis par Gamme** (ADR 0003). Un agent ne charge que le Socle et la Gamme de son Support.

| Dossier | Ce qu'il contient | Qui le charge |
|---|---|---|
| [`socle/`](socle/README.md) | les règles communes, les Fiches des Fondations (valeurs brutes), le gabarit de Fiche de Fondation, les valeurs à arbitrer et leurs arbitrages | tout Support |
| [`outils/`](outils/inventaire.md) | les règles des Outils, ses gabarits, son inventaire, ses Fiches de Composant et de Modèle | les apps Flutter, le tableau de bord, Webigestion |
| [`publication/`](publication/inventaire.md) | les règles de la Publication, ses gabarits, son inventaire, ses Fiches de Composant et de Modèle | les Sites publics du club, webisport.com, les contenus de `webisport-studio` |

Dans chaque dossier : `regles.md` (Floor en tête), `_gabarits/` (les patrons de Fiche), `fondations/`, et pour une Gamme `inventaire.md`, `composants/` et `modeles/`.

- **Le Socle n'a aucun Composant.** Un élément présent dans les deux Gammes a une Fiche dans chacune.
- **Toute valeur brute vit dans le Socle** (ADR 0002) : une Gamme choisit parmi elles et leur donne un rôle.
- **La frontière se lit dans le chemin** : le Socle ne lie aucune Gamme, et une Gamme ne lie pas l'autre.
- **Une Fiche porte un statut** : Brouillon, Spécifiée, Prête ou Dépréciée. Une Fiche Spécifiée ou Prête a toutes ses rubriques remplies. « Migration », facultative et toujours en dernier, dit ce que la Fiche remplace.
- **Une Fiche de Composant ou de Modèle appelle ses exemples** par `<!-- exemple <composant>:<exemple> -->`, dans la rubrique qu'ils illustrent : le site de documentation les montre.
- **Les valeurs d'une Fiche viennent de la source** (`tokens/`) : `pnpm design:tokens` réécrit ses colonnes de valeurs entre les balises `jetons:debut` et `jetons:fin`.

Les tests de la doc (`coherence/`) vérifient ce rangement, les statuts et les rubriques, l'unicité des identifiants de règles, et l'accord des inventaires et des Fiches.
