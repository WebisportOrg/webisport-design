# Règles de la Gamme Publication

Les règles propres à la Publication : Sites publics des Clubs, webisport.com, contenus de `webisport-studio`. Leur direction reste « Programme » (ADR 0010) jusqu'à un chantier propre ; les règles du Socle assouplies par l'ADR 0016 s'y appliquent déjà. Elles s'ajoutent à celles du [Socle](../socle/regles.md), qu'une Gamme ne redéfinit jamais. Chaque règle a un identifiant en anglais, unique dans tout le design system, un niveau (Floor, Reflex ou Finish) et un ou plusieurs vérificateurs (`lint`, `test`, `capture`, `relecture`) ; la [Fiche Règles](../socle/fondations/regles.md) du Socle les explique. Le Floor est regroupé en tête, pour être recopié tel quel dans le skill `design-system`.

## Floor

Ces règles bloquent, et aucune Levée ne les autorise.

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `club-content-theme` | Floor | relecture | Un contenu consacré à un Club (visuel de match, captures stores, vidéo du Club) porte le Thème de ce Club, sans Emblème ni Néo, et se termine par « Propulsé par Webisport ». | ADR 0010 |
| `feature-without-proof` | Floor | relecture | Une fonction montrée vient du catalogue `fonctions-et-preuves.md`, et une capture de la démo porte la mention « données de démonstration ». | ADR 0009, 0010 |
| `elementor-kit-unlocked` | Floor | relecture | Le kit Elementor d'un Site public reçoit ses couleurs et ses polices du Thème résolu ; le Rédacteur n'y choisit ni couleur ni police. | ADR 0010 ; récits 90, 91 |
| `web-page-axe` | Floor | test | Une page du Site public ou de webisport.com passe axe-core sans violation. | ADR 0009 ; récit 97 |

## Reflex

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `single-poster-block` | Reflex | relecture | Une page d'accueil a un seul bloc en Affiche (le « prochain match » du Site public, le bloc d'ouverture de webisport.com) ; les grandes bandes ne vivent que là. | ADR 0010 ; récit 95 |
| `journal-layout` | Reflex | relecture | Un article ou une page d'aide se lit en « Journal » : une colonne de lecture et des tableaux à filets, sans rangée de cartes. | ADR 0010 |
| `informative-title` | Reflex | relecture | Un titre dit l'information (« Le FC Fictif reçoit l'US Exemple samedi »), pas une accroche. | ADR 0009 |
| `studio-direction` | Reflex | relecture | Un tutoriel suit « Programme », un film de lancement ou un visuel de match « Affiche », une présentation « Journal ». | ADR 0010 ; récit 100 |

## Finish

| Identifiant | Niveau | Vérificateur | Énoncé | Source |
|---|---|---|---|---|
| `reading-measure` | Finish | relecture | Une colonne de lecture tient entre 60 et 75 caractères par ligne. | ADR 0010 |
