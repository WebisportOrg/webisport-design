---
nom: Nom du Modèle
statut: Brouillon
theme: []
resume: Une phrase qui dit le problème que résout le Modèle.
---

# Nom du Modèle

### Consignes du gabarit

Recopier ce fichier dans `outils/modeles/<nom-en-ascii>.md`, au statut **Brouillon**. Le front-matter suit la ligne du Modèle dans [l'inventaire](../inventaire.md). Un Modèle a une Fiche et un exemple, jamais de code dans un paquet (ADR 0012). Retirer ces consignes, puis remplir chaque rubrique sans en changer ni le titre ni l'ordre.

Une Fiche Spécifiée ou Prête appelle aussi ses exemples, par `<!-- exemple <fiche>:<exemple> -->`, sous le texte qu'ils illustrent ([comment les écrire](https://github.com/WebisportOrg/webisport-design/blob/main/docs/agents/exemples.md)).

#### Statut

- **Brouillon** : la Fiche s'écrit ; une rubrique peut rester vide, une valeur peut rester une proposition « à arbitrer ».
- **Spécifiée** : toutes les rubriques sont remplies, chaque valeur est tranchée ; le code d'un Pilote peut partir d'elle (ADR 0011).
- **Prête** : la Fiche est éprouvée dans un Pilote ; pour un Composant interactif, après un passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA).
- **Dépréciée** : la Fiche reste lisible, mais ce qu'elle décrit ne s'emploie plus ; son emploi est Floor (récit 58).

Les tests de la doc refusent une Fiche Spécifiée ou Prête à qui manque une rubrique, une ligne « Critères RGAA » ou, pour un Composant, le tableau des contrastes par état.

#### Onglet Accessibilité

La rubrique « Accessibilité » commence par une ligne qui cite les critères du RGAA concernés, avec la version du référentiel : `**Critères RGAA** (4.1.2) : 9.1, 12.6, 12.8.` Puis l'ordre de lecture, les titres et les régions, et le parcours du focus.

## Problème et usage

<!-- Le problème récurrent, et quand le Modèle s'applique. -->

## Composition

<!-- Les Composants qu'il assemble. -->

## Disposition

<!-- Leur place, sur téléphone et sur grand écran. -->

## Comportement

<!-- Ce qui bouge, s'ouvre ou se charge. -->

## Accessibilité

<!-- La ligne « **Critères RGAA** », l'ordre de lecture, les titres et les régions, le focus. -->

## Exemple

<!-- Un exemple, sous un Thème de référence ou l'identité Webisport. -->

## À faire / À éviter

<!-- Au moins deux paires, une règle par puce, au format des règles. -->

## Migration

<!-- Facultative, et toujours en dernier : ce que le Modèle remplace dans les Supports, et ce qui disparaît à la migration. Le site de documentation la montre repliée. La retirer si elle est vide. -->
