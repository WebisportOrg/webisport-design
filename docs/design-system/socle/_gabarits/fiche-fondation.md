---
nom: Nom de la Fondation
statut: Brouillon
resume: Une phrase qui dit ce que la Fondation fixe.
---

# Nom de la Fondation

### Consignes du gabarit

Recopier ce fichier dans `socle/fondations/<nom-en-ascii>.md` (ou dans `<gamme>/fondations/` pour les rôles d'une Gamme), au statut **Brouillon**. Garder le front-matter, à remplir, et le titre ; retirer seulement ces consignes, tout ce qui se trouve entre le titre et `## Rôle`. Puis remplir chaque rubrique sans en changer ni le titre ni l'ordre.

- Une Fondation est une famille de valeurs dont tout le reste hérite. Elle s'exprime en jetons, et ne se contourne pas dans un Support.
- **Une règle tient sur une ligne**, dans les rubriques « Règles » et « À faire / À éviter » : `- **Règle** · Reflex · relecture : énoncé.`, ou, pour une règle vérifiée par un automate, avec son identifiant de `regles.md` : `- **À éviter** · Floor · lint` puis l'identifiant entre accents graves, puis l'énoncé.
- **Les valeurs** s'écrivent entre balises, une paire de commentaires par tableau, nommée par la famille de jetons. `pnpm design:tokens` réécrit la colonne **Valeur** depuis la source DTCG (`tokens/`) ; une valeur se change dans la source, jamais dans la Fiche.

#### Tableaux de valeurs

```md
<!-- jetons:debut espacement -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `dimension.space-4` | 4 px | écart entre une icône et son libellé |
<!-- jetons:fin -->
```

- La première colonne s'appelle **Jeton** et donne le nom du jeton entre accents graves : son chemin pour un primitif du Socle (`color.neutral.600`), son nom de rôle dans une Gamme (`text-muted`). Le Socle ne nomme que des primitifs, une Gamme que des rôles.
- **Les paires de contraste** se déclarent dans un tableau à colonnes **Jeton**, **Sur** et **Seuil** (`4,5:1` pour un texte, `3:1` pour un élément non textuel) ; la chaîne calcule **Ratio**, tronqué au centième, et **Tient**.

#### Valeurs proposées

Tant que la Fiche est Brouillon, une valeur qu'aucun ADR ne fixe est une **proposition**, marquée « à arbitrer » dans la source avec sa provenance (voir la liste du [Socle](../README.md)). La Fiche le dit dans une colonne **Provenance**, et une colonne **Autre option** quand un autre choix se défend. Elle passe Spécifiée une fois chaque proposition tranchée.

#### Statut

- **Brouillon** : la Fiche s'écrit ; une rubrique peut rester vide, une valeur peut rester une proposition « à arbitrer ».
- **Spécifiée** : toutes les rubriques sont remplies, chaque valeur est tranchée ; le code d'un Pilote peut partir d'elle (ADR 0011).
- **Prête** : la Fiche est éprouvée dans un Pilote ; pour un Composant interactif, après un passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA).
- **Dépréciée** : la Fiche reste lisible, mais ce qu'elle décrit ne s'emploie plus ; son emploi est Floor (récit 58).

Les tests de la doc refusent une Fiche Spécifiée ou Prête à qui manque une rubrique, une ligne « Critères RGAA » ou, pour un Composant, le tableau des contrastes par état.

#### Onglet Accessibilité

La rubrique « Accessibilité » commence par une ligne qui cite les critères du RGAA concernés, avec la version du référentiel : `**Critères RGAA** (4.1.2) : 3.2, 3.3.` Le RGAA sert de grille, selon la méthode du DSFR, sans déclaration de conformité (ADR 0009). Suivent les contrastes mesurés, dans un tableau de paires entre balises (colonnes **Jeton**, **Sur**, **Seuil**, puis **Ratio** et **Tient** que la chaîne calcule), et les échecs connus, écrits franchement.

## Rôle

<!-- Ce que la Fondation fixe, pour qui, et ce qu'elle ne fixe pas. -->

## Règles

<!-- Les règles de la Fondation, une par puce, au format des règles. -->

## Échelle ou valeurs

<!-- Les tableaux de valeurs, entre balises, et les explications qui les accompagnent. -->

## Accessibilité

<!-- La ligne « **Critères RGAA** », puis les contrastes mesurés, dans un tableau de paires entre balises. -->

## À faire / À éviter

<!-- Au moins deux paires, une règle par puce, au format des règles. -->

## Jetons

<!-- Les jetons que la Fondation définit, et comment les Supports les consomment (variables --ws-*, Tailwind, constantes Dart, table des E-mails). -->

## Migration

<!-- Facultative, et toujours en dernier : ce que la Fondation remplace dans les Supports, et ce qui disparaît à la migration. Le site de documentation la montre repliée. La retirer si elle est vide. -->
