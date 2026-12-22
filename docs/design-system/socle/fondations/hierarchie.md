---
nom: Hiérarchie
statut: Spécifiée
resume: Le critère de hiérarchie d'un écran : une seule information principale là où l'on traite une chose, les chiffres clés ou la liste en tête d'un écran d'ensemble ; des Blocs titrés dans l'ordre ; le rare replié.
---

# Hiérarchie

## Rôle

La Hiérarchie fixe le **critère** qui ordonne un écran ou une page, quels que soient sa Gamme et son Support (ADR 0014). Le principe « Lisible au bord du terrain » de l'ADR 0001 veut que la hiérarchie se voie avant tout le reste. Cette Fondation dit comment la rendre visible.

- **Là où l'on traite une chose, une seule information principale, et elle est marquée.** C'est ce que la personne vient traiter sur l'écran : la description d'une Tâche, la prochaine action d'un Club, le message d'un visuel. Elle passe en tête du contenu et elle est marquée par le moyen que prévoit sa Gamme, dans les Outils la Carte Mise en avant. Elle n'est jamais marquée par la couleur seule.
- **Un écran d'ensemble en est dispensé** (ADR 0016) : un accueil, une liste, des statistiques, une fiche à Onglets. Rien n'y est principal pour tout le monde. Il s'ouvre sur ses chiffres clés, une seule rangée de Cartes égales, ou sur sa liste ; ce qui presse passe avant eux, dans une alerte.
- **Les Blocs suivent un ordre** : d'abord ce qui permet d'agir, puis le contexte, puis les relations, et l'historique en dernier (voir l'échelle ci-dessous).
- **Chaque Bloc a un titre.** Un Bloc regroupe ce qui va ensemble et s'ouvre par un vrai titre, au style de titre de sa Gamme. Ce n'est jamais un texte en gras ni un texte au corps de texte.
- **Le contenu rare est replié.** Ce qu'on ouvre rarement se replie sous son titre. Ce qu'il faut lire pour agir reste déplié.

**Ce qui revient au design system et ce qui revient au Support.** Le design system donne le critère et les moyens de marquer. Chaque Support décide ce qui est principal sur ses propres écrans, parce que lui seul connaît son métier. Un Modèle de Gamme peut donner un exemple de contenu, mais aucune Fiche ne décide pour un Support quel contenu est principal sur un écran précis.

Elle ne fixe pas les moyens de marquer, qui restent dans leurs Fiches : les plans, le relief et le point focal ([Élévation](elevation.md)), les tailles des titres ([Typographie](typographie.md)), les écarts entre les Blocs ([Espacement](espacement.md)). Elle ne fixe pas non plus les Composants de chaque Gamme qui portent un Bloc, comme le Titre de section, la Carte ou la Section repliable.

## Règles

- **Règle** · Reflex · relecture `one-main-information` : un écran où l'on traite une chose a une seule information principale, en tête de son contenu, marquée par le moyen de sa Gamme ; un écran d'ensemble en est dispensé.
- **Règle** · Reflex · relecture `block-opens-with-heading` : un Bloc s'ouvre par un vrai titre, au style de titre de sa Gamme, jamais par un texte en gras ou au corps de texte.
- **Règle** · Finish · relecture `block-order` : les Blocs suivent l'ordre agir, contexte, relations, historique.
- **Règle** · Reflex · relecture : ce qu'il faut lire pour agir reste déplié ; seul le contenu rare se replie.
- **Règle** · Reflex · relecture : la disposition ne change pas l'ordre de lecture ; à toutes les largeurs, l'ordre visuel des Blocs reste celui du code.

## Échelle ou valeurs

La Hiérarchie n'a pas de valeur en jetons. Elle dit d'abord de quel écran il s'agit :

| Écran | Exemples | Ce qui vient en tête |
|---|---|---|
| **où l'on traite une chose** | une Tâche, un match à préparer, un formulaire | l'information principale, marquée |
| **d'ensemble** | un accueil, une liste, des statistiques, une fiche à Onglets | l'alerte s'il y en a une, puis les chiffres clés ou la liste |

Puis son échelle est un ordre de lecture :

| Rang | Bloc | Pour une Tâche (exemple) | Pour la fiche d'un Club (exemple) |
|---|---|---|---|
| 0 | **En-tête** : ce qu'est l'objet, son état, ses actions | titre, Statuts, responsable, « Prendre la Tâche » | nom, Étape, « Changer l'Étape » |
| 1 | **L'information principale**, marquée, et ce qui permet d'agir | la description | la prochaine action |
| 2 | **Le contexte** : ce qui éclaire l'information principale | l'échéance, le Chantier | l'identité, les interlocuteurs |
| 3 | **Les relations** : les autres objets liés | ce qui la bloque, ce qu'elle débloque | les Brouillons, les Jalons |
| 4 | **L'historique** : ce qui s'est passé | les commentaires, le journal | les échanges, le journal |

- L'échelle est un **défaut**. Elle a de vraies exceptions, c'est pourquoi l'ordre est Finish. Une relation peut ainsi monter avant le contexte quand c'est elle qui bloque l'action.
- L'en-tête ne compte pas comme un Bloc. Il ne porte pas l'information principale, il nomme l'objet.
- Sur un écran d'ensemble, le rang 1 est tenu par les chiffres clés ou la liste, sans Carte marquée ; les rangs suivants ne changent pas.
- Quand une fiche a une colonne d'identité à côté de sa colonne de travail (la fiche en page des Outils), c'est une exception admise : la colonne d'identité, du contexte, vient d'abord dans le code, parce qu'elle dit qui est la fiche. Pour que l'information principale reste dans le premier écran sur téléphone, les Blocs d'identité s'y replient (voir le Modèle de la Gamme).
- Dans la Publication, l'information principale d'un visuel ou d'une page est son message. L'ordre des Blocs vaut pour les pages qui présentent un objet (un match, un événement).

## Accessibilité

**Critères RGAA** (4.1.2) : 9.1, 9.2, 10.3, 12.6.

- **Titres** (9.1) : le titre de chaque Bloc est un vrai titre (`h2`, `h3`, `Semantics(header: true)`), au niveau qui suit celui de l'écran. Les titres ne sautent pas de niveau (`heading-levels`). Un texte en gras n'est pas un titre pour le lecteur d'écran, et il ne peut pas servir de point d'arrivée dans la navigation par titres.
- **Ordre** (10.3) : l'ordre de lecture est l'ordre du code, et c'est l'ordre de l'échelle. La disposition en colonnes ne le change pas.
- **Régions** (12.6) : un Bloc titré peut devenir une région nommée par son titre (`section` et `aria-labelledby`), pour que le lecteur d'écran l'atteigne.
- **Marque** : l'information principale n'est jamais marquée par la seule couleur (`meaning-by-color-alone`). Sa place en tête et son titre la désignent aussi.

Cette Fondation n'a pas de paire de contraste : les contrastes des moyens de marquer sont dans leurs Fiches.

## À faire / À éviter

- **À faire** · Reflex · relecture `one-main-information` : placer l'information principale en tête du contenu et la marquer.
- **À éviter** · Reflex · relecture `one-main-information` : deux informations marquées comme principales sur le même écran, ou une Tâche à traiter dont tous les Blocs ont le même poids.
- **À éviter** · Reflex · relecture `one-main-information` : grossir ou colorer une Carte d'un accueil pour lui donner un point focal ; ses chiffres clés restent égaux.
- **À faire** · Reflex · relecture `block-opens-with-heading` : ouvrir chaque Bloc par un vrai titre, au style de titre de la Gamme.
- **À éviter** · Reflex · relecture `block-opens-with-heading` : un Bloc introduit par un libellé en gras au corps de texte (« Description » en 14 px semi-gras).
- **À faire** · Finish · relecture `block-order` : mettre l'historique (commentaires, journal) en dernier.
- **À éviter** · Finish · relecture `block-order` : faire passer les relations (ce qui bloque, ce qui est lié) avant l'information principale.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : marquer l'information principale par sa seule couleur.

## Jetons

La Hiérarchie ne définit aucun jeton. Elle emploie ceux des Fiches qui fournissent les moyens de marquer : les plans, le relief et le filet de l'[Élévation](elevation.md), les tailles de titre de la [Typographie](typographie.md) et les crans de l'[Espacement](espacement.md) (`dimension.space-*`).
