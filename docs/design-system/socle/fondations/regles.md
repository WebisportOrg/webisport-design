---
nom: Règles
statut: Spécifiée
resume: Comment s'écrit, se nomme, se vérifie et s'excepte une règle du design system (niveaux, vérificateurs, identifiants, Levées, Cliquet).
---

# Règles

## Rôle

Cette Fiche fixe la forme des règles du design system, pas leur contenu : les règles elles-mêmes vivent dans trois catalogues, [`socle/regles.md`](../regles.md), `outils/regles.md` et `publication/regles.md`. Elle dit à un agent ou à une personne comment lire un garde-fou qui échoue, quand une Levée est permise, et ce que le Cliquet tolère pendant une migration (ADR 0008 et 0009).

- **Où vit une règle** : une règle qui vaut pour les deux Gammes vit dans le Socle ; une règle propre à une Gamme dans son `regles.md`, sans jamais redéfinir une règle du Socle. Une règle propre à une Fondation, à un Composant ou à un Modèle, jugée seulement à la relecture, peut vivre dans sa Fiche ; une règle vérifiée par un automate a toujours sa ligne dans un `regles.md`, et la Fiche la cite par son identifiant.
- **Les valeurs** (crans, tailles, durées) vivent dans les Fiches de Fondation, jamais dans une règle : une règle dit seulement qu'il faut passer par les jetons.

Elle ne fixe pas les règles ast-grep elles-mêmes, que le paquet `@webisport/design` livre sous le nom de leur règle et que `webisport-design verifier` lance dans chaque Support, ni le skill `design-system`, qui recopie les sections Floor des trois catalogues.

## Règles

- **Règle** · Reflex · relecture : une règle a un identifiant en anglais ASCII, en minuscules et tirets, unique dans les trois catalogues ; il n'est jamais renommé ni réemployé, et une règle retirée garde sa ligne avec « Retirée » en tête de son énoncé.
- **Règle** · Reflex · relecture : une règle annonce seulement les vérificateurs qui la jugeront en v1 ; une règle Finish n'est jamais vérifiée par `lint` ni `test`.
- **Règle** · Reflex · relecture : une règle écrite dans une Fiche tient sur une ligne, `- **Règle** · Niveau · vérificateurs` puis son identifiant entre accents graves si un automate la vérifie, puis l'énoncé, au même niveau et avec les mêmes vérificateurs que sa ligne de catalogue.
- **Règle** · Floor · relecture `nothing-invented` : une Levée ne justifie jamais un fait inventé.

## Échelle ou valeurs

### Les niveaux

| Niveau | Ce qu'il bloque | Levée |
|---|---|---|
| Floor | tout : l'accessibilité WCAG 2.2 AA, l'honnêteté, l'identité, la Rédaction de l'ADR 0009, l'emploi d'une Couleur de sujet, les dérives sans exception légitime, l'emploi d'un élément retiré | jamais : l'agent s'arrête et le signale |
| Reflex | un bon défaut qui a de vraies exceptions | permise, justifiée, à côté de ce qu'elle excepte |
| Finish | rien : du soin, que le relecteur signale | sans objet |

**Une règle de style n'est pas Floor par défaut** (ADR 0016). Elle l'est seulement si elle vise une dérive, si aucun écran retenu n'en a besoin et si on ne lui trouve pas d'exception légitime : les dégradés, les halos et les flous, une Couleur de sujet hors de son sujet. Elle est Reflex si son abus défigure l'écran, et Finish ou retirée sinon.

### Les vérificateurs

| Vérificateur | Qui juge | Quand |
|---|---|---|
| `lint` | une règle ast-grep du paquet, du même nom que la règle, lancée par `webisport-design verifier` dans le Support (Dart, PHP, JS, CSS, TSX) | hooks Claude Code, `design:check` en CI, qui bloque le déploiement |
| `test` | un test du dépôt (chaîne, règle de dérivation, doc) ou du Support (`meetsGuideline`, axe-core) | CI `verifier` de ce dépôt, CI du Support |
| `capture` | une Planche, rendue depuis les sorties de la chaîne, jamais comparée par capture | conseil d'agents, validation de Victor |
| `relecture` | le relecteur sans contexte, une fois `design:check` vert, puis Victor ; son verdict ne bloque pas | avant la fusion |

### La Levée

Une Levée vise une règle **Reflex**, et une seule. Elle s'écrit à côté du code qu'elle excepte : un commentaire `ast-grep-ignore: <identifiant> — <raison>` sur la ligne au-dessus pour une règle `lint`, qui lève les diagnostics de cette règle sur sa ligne et la suivante ; un commentaire `levée: <identifiant> — <raison>` pour une règle jugée à la relecture, que le relecteur lit dans le diff. Un `ast-grep-ignore` sans identifiant, ou suffixé d'un langage, est refusé : il lèverait toutes les règles, Floor compris. La raison fait au moins 24 caractères et ne recopie pas celle d'une autre Levée. `webisport-design verifier` refuse une Levée sur un Floor, un identifiant inconnu, une raison trop courte ou copiée (récit 62).

**Le tutoiement de l'Assistant n'est pas une Levée.** C'est la seule exception à une règle Floor, `formal-address`, et elle ne sert à aucune autre : le motif est écrit une fois, dans sa Fiche, dans les Outils. Le contrôle la reconnaît à un fichier déclaré et à un repère sur le texte, ensemble.

Une règle reformulée garde son identifiant, donc ses Levées restent lisibles. Quand une règle passe de Floor à Reflex, une Levée y devient possible. À chaque montée du paquet, `webisport-design init` liste les règles nouvelles, retirées, reformulées ou passées à un autre niveau depuis le skill installé.

### Le Cliquet

Le compte, par Support et par règle, des infractions qui existaient avant qu'une règle ou une version du design system n'y entre, dans `webisport-design.json`. Il ne peut que baisser : une infraction nouvelle est refusée, Floor compris ; une baisse est acceptée et enregistrée. C'est une dette, pas une Levée (récit 61).

## Accessibilité

**Critères RGAA** (4.1.2) : la grille complète sert de source aux règles d'accessibilité du Socle (thématiques 1 à 13) ; voir [Accessibilité](accessibilite.md) pour les critères de chacune.

Les règles d'accessibilité sont toutes Floor : aucune Levée ne les excepte, et le Cliquet seul tolère, pendant une migration, les infractions qui existaient déjà.

## À faire / À éviter

- **À faire** · Reflex · relecture : chercher l'identifiant d'un garde-fou qui échoue dans les trois catalogues, puis lire la Fiche qu'il cite.
- **À éviter** · Reflex · relecture : écrire une Levée sur une règle Floor ; l'agent s'arrête et signale le blocage.
- **À faire** · Reflex · relecture : une Levée dit pourquoi l'exception est juste ici, en une phrase propre.
- **À éviter** · Reflex · relecture : recopier la raison d'une autre Levée, ou écrire « exception temporaire ».
- **À faire** · Reflex · relecture : faire baisser le Cliquet à chaque passage dans un fichier migré.
- **À éviter** · Reflex · relecture : renommer l'identifiant d'une règle ; on en retire une, on en écrit une autre.

## Jetons

Aucun jeton. Les règles se lisent dans les trois catalogues ; le skill `design-system` en recopie les sections Floor, et les règles ast-grep du paquet en portent les identifiants.
