---
nom: Nom du Composant
statut: Brouillon
identifiant: [Identifier]
plateformes: []
theme: []
resume: Une phrase qui dit ce que fait le Composant.
---

# Nom du Composant

### Consignes du gabarit

Recopier ce fichier dans `outils/composants/<nom-en-ascii>.md`, au statut **Brouillon**. Le front-matter suit la ligne du Composant dans [l'inventaire](../inventaire.md) : même nom, même identifiant, mêmes plateformes (`flutter`, `php`, `react`), même rôle du Thème. Retirer ces consignes, puis remplir chaque rubrique sans en changer ni le titre ni l'ordre. La Fiche d'un Composant de la Gamme Outils naît au deuxième Support de la Gamme (ADR 0003), ou au premier écran de Webigestion qui en a besoin quand nul autre Support ne l'emploie, ou dès qu'il porte une exception à une règle, même dans un seul Support (amendements de l'ADR 0012).

Une Fiche Spécifiée ou Prête appelle aussi ses exemples, par `<!-- exemple <fiche>:<exemple> -->`, sous le texte qu'ils illustrent ([comment les écrire](https://github.com/WebisportOrg/webisport-design/blob/main/docs/agents/exemples.md)).

#### Statut

- **Brouillon** : la Fiche s'écrit ; une rubrique peut rester vide, une valeur peut rester une proposition « à arbitrer ».
- **Spécifiée** : toutes les rubriques sont remplies, chaque valeur est tranchée ; le code d'un Pilote peut partir d'elle (ADR 0011).
- **Prête** : la Fiche est éprouvée dans un Pilote ; pour un Composant interactif, après un passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA).
- **Dépréciée** : la Fiche reste lisible, mais ce qu'elle décrit ne s'emploie plus ; son emploi est Floor (récit 58).

Les tests de la doc refusent une Fiche Spécifiée ou Prête à qui manque une rubrique, une ligne « Critères RGAA » ou, pour un Composant, le tableau des contrastes par état.

#### Onglet Accessibilité

La rubrique « Accessibilité » commence par une ligne qui cite les critères du RGAA concernés, avec la version du référentiel : `**Critères RGAA** (4.1.2) : 3.2, 3.3, 7.1, 10.7.` Le RGAA sert de grille, selon la méthode du DSFR, sans déclaration de conformité (ADR 0009). Puis : le nom accessible et sa source, les interactions au clavier, et les contrastes mesurés **par état**, dans un tableau entre balises. La première colonne nomme le rôle, la chaîne calcule **Ratio** et **Tient** :

```md
<!-- jetons:debut bouton-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `on-chrome` | repos | `chrome` | 4,5:1 | 8,13:1 | oui |
| `colored-text` | contour, repos | `surface` | 3:1 | 7,98:1 | oui |
<!-- jetons:fin -->
```

Un état sans paire (désactivé, exempté par WCAG 1.4.3) se dit dans une phrase, et le motif qui le distingue sans la couleur aussi.

## Usage

<!-- Quand l'employer, quand employer autre chose. -->

## Anatomie

<!-- Les parties du Composant, nommées. -->

## Variantes

<!-- Les variantes, et ce qui les distingue. -->

## États

<!-- Repos, survol, focus, appui, désactivé, chargement, erreur : ce qui change, et le contraste mesuré dans chacun. -->

## Comportement

<!-- Clavier, pointeur, toucher, mouvement réduit. -->

## Rédaction

<!-- Les textes du Composant, au vouvoiement, en typographie française. -->

## Accessibilité

<!-- La ligne « **Critères RGAA** », le nom accessible, le clavier, et le tableau des contrastes par état, entre balises. -->

## À faire / À éviter

<!-- Au moins deux paires, une règle par puce, au format des règles. -->

## Jetons consommés

<!-- Les rôles --ws-* (ou constantes Dart) que le Composant emploie. -->

## Plateformes

<!-- Le nom du Composant sur chaque plateforme, et où vit son code. -->

## Migration

<!-- Facultative, et toujours en dernier : ce que le Composant remplace dans les Supports, et ce qui disparaît à la migration. Le site de documentation la montre repliée. La retirer si elle est vide. -->
