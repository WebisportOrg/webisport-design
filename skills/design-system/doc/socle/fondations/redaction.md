---
nom: Rédaction
statut: Spécifiée
resume: Comment écrivent les Supports de Webisport (vouvoiement, qui parle, typographie française, mots creux, rien d'inventé) et ce qui appartient au Club.
---

# Rédaction

## Rôle

La Rédaction fixe la façon d'écrire de tous les Supports (ADR 0009). Elle part des règles du kit de marque (phrases courtes, concrètes, au présent ; les personnes portent l'émotion, les écrans apportent la preuve) et du vocabulaire de `webisport-context/GLOSSARY.md` (ADR 0002). Chaque Gamme y ajoute sa section : les textes d'interface des Outils, les titres de la Publication.

- **Les Supports vouvoient**, notifications push comprises, sans exception pour les mineurs : l'app ne sait pas qui lit, le compte d'un Parent sert souvent pour l'enfant.
- **Qui parle** : sur les Supports d'un Club, l'interface ne dit ni « je » ni « nous » ; elle décrit ce qui se passe et, quand il faut un émetteur, nomme le Club (« Le FC Exemple a modifié l'entraînement »). Webisport ne dit « nous » que sur ses propres Supports et dans « Propulsé par Webisport ».
- **L'Assistant** tutoie la personne qu'il aide, par une exception écrite dans sa Fiche, dans les Outils, et dit « je » ; les messages qu'il prépare pour un Parent restent au vouvoiement.
- **Ce qu'écrit le Club** (articles du Site public, Textes modifiables, messages aux Membres) lui appartient : les outils l'aident seulement, avec un alt proposé et des textes par défaut conformes.

Elle ne fixe pas : les textes de chaque Composant, dans sa Fiche, ni le catalogue des fonctions et de leurs preuves (`webisport-context/docs/communication/fonctions-et-preuves.md`).

## Règles

- **Règle** · Floor · lint, relecture `formal-address` : les Supports vouvoient ; seul l'Assistant tutoie, dans son code et sous son repère.
- **Règle** · Floor · lint `french-typography` : insécable avant « ; : ! ? » et dans les « », apostrophe typographique, U+00A0 dans les nombres.
- **Règle** · Floor · lint `middle-dot` : aucun point médian ; une tournure neutre le remplace.
- **Règle** · Floor · lint `empty-words` : aucune expression de la liste fermée ci-dessous.
- **Règle** · Floor · relecture `nothing-invented` : aucun fait, chiffre ni fonction sans preuve.
- **Règle** · Floor · lint `placeholder-published` : un fait manquant s'écrit `[À compléter]` et n'est jamais publié.
- **Règle** · Floor · lint `emoji-in-text` : aucun émoji dans un texte.
- **Règle** · Floor · lint `uppercase-in-source` : le texte s'écrit en casse normale ; les capitales viennent du style.
- **Règle** · Reflex · lint `context-vocabulary` : le vocabulaire de `webisport-context/GLOSSARY.md` ; un terme « _Avoid_ » est signalé (« Parent », pas « tuteur » ni « représentant légal »).
- **Règle** · Reflex · lint `email-spelling` : « e-mail ».
- **Règle** · Reflex · relecture `who-speaks` : ni « je » ni « nous » sur un Support d'un Club.

## Échelle ou valeurs

### Typographie française

| Cas | Écrire | Ne pas écrire |
|---|---|---|
| ponctuation haute | `Convocation : samedi` (U+00A0 avant « : ») | `Convocation: samedi` |
| guillemets | `« Prochain match »` (U+00A0 à l'intérieur) | `"Prochain match"` |
| apostrophe | `l’équipe` (U+2019) | `l'équipe` |
| nombres | `1 280 €` (U+00A0, jamais U+202F) | `1,280 €`, `1 280 €` en U+202F |
| e-mail | `e-mail` | `email`, `mail` |

### Mots creux

Une liste fermée, cherchée en minuscules et en mot entier, l'apostrophe droite ou typographique<!-- provenance:debut -->. Graine reprise de la Fiche Rédaction de Katalyx<!-- provenance:fin -->, sans `propulser` (Webisport signe « Propulsé par Webisport ») ni `veuillez` (une règle Reflex des Outils)<!-- provenance:debut -->, retenue par le conseil du ticket #18. Les ajouts proposés au conseil (`incontournable` et `en un clic` par Opus ; onze formes par Gemini Neon ; aucun par GPT 6.1 Sol) ont été tranchés par Victor (#21) : tous entrent, sauf `découvre`, qui peut dire ce qui se passe<!-- provenance:fin -->.

| Expression | Famille | Source |
|---|---|---|
| `découvrez` | promesse | Katalyx |
| `en toute simplicité` | promesse | Katalyx |
| `puissant`, `puissante`, `puissants`, `puissantes` | promesse | Katalyx |
| `sans couture` | promesse | hallmark (seamless) |
| `de nouvelle génération` | promesse | hallmark |
| `révolutionner`, `révolutionnaire` | promesse | hallmark |
| `booster` | promesse | hallmark (supercharge) |
| `libérer le potentiel` | promesse | hallmark (unlock) |
| `incontournable` | promesse | Opus, tranché par Victor (#21) |
| `en un clic` | promesse | Opus et Gemini Neon, tranché par Victor (#21) |
| `révolutionnaires` | promesse | Gemini Neon, tranché par Victor (#21) |
| `boostez` | promesse | Gemini Neon, tranché par Victor (#21) |
| `tout-en-un` | promesse | Gemini Neon, tranché par Victor (#21) |
| `clé en main` | promesse | Gemini Neon, tranché par Victor (#21) |
| `à portée de main` | promesse | Gemini Neon, tranché par Victor (#21) |
| `n'hésitez pas` | remplissage | Katalyx |
| `il convient de` | remplissage | Katalyx |
| `dans le paysage actuel` | registre IA | Katalyx |
| `il est important de noter` | registre IA | Katalyx |
| `à l'ère du numérique` | registre IA | Katalyx |
| `en constante évolution` | registre IA | Katalyx |
| `dans un contexte de` | registre IA | Gemini Neon, tranché par Victor (#21) |
| `il est essentiel de noter` | registre IA | Gemini Neon, tranché par Victor (#21) |
| `plongeons` | registre IA | Gemini Neon, tranché par Victor (#21) |
| `en conclusion` | registre IA | Gemini Neon, tranché par Victor (#21) |

### Sections des Gammes

- **Outils** (Reflex, `outils/regles.md`) : un bouton dit un verbe et son objet, jamais « OK », « Valider », « Oui » ni « Confirmer » seuls ; une confirmation a pour titre une question avec un verbe et un objet, son bouton reprend le verbe ; une erreur dit ce qui s'est passé puis quoi faire, sans « Veuillez » ; un état vide dit ce qui manque puis l'action qui le remplit ; pas de « ! ».
- **Publication** (Reflex, `publication/regles.md`) : le titre dit l'information ; les chiffres et les fonctions sont tenus par le catalogue des preuves.

## Accessibilité

**Critères RGAA** (4.1.2) : 8.3 et 8.7 (langue de la page et des passages), 6.1 (liens explicites), 11.2 (intitulés pertinents), 1.3 (alternatives pertinentes).

- Les capitales écrites dans la source peuvent être épelées par un lecteur d'écran, et la casse d'origine se perd : elles viennent du style. Une image produite par le paquet (les SVG des stores) les écrit elle-même, et garde la casse d'origine en `aria-label`.
- Un émoji est lu par son nom (« main qui salue ») : il n'a pas sa place dans un texte.
- Le point médian est lu comme un point, ou épelé : la tournure neutre le remplace.
- Un lien se nomme par ce qu'il ouvre (« Voir la convocation du samedi »), jamais « Cliquez ici ».

## À faire / À éviter

- **À faire** · Floor · lint, relecture `formal-address` : « Vous êtes convoqué samedi à 10 h. »
- **À éviter** · Floor · lint `emoji-in-text` : « Tu es convoqué 👋 ».
- **À faire** · Reflex · relecture `who-speaks` : « Le FC Exemple a modifié l'entraînement. »
- **À éviter** · Reflex · relecture `who-speaks` : « Nous avons modifié l'entraînement », sur l'app d'un Club.
- **À faire** · Floor · lint `middle-dot` : « les joueuses et les joueurs », ou « l'effectif ».
- **À éviter** · Floor · lint `uppercase-in-source` : `'Terminé'.toUpperCase()` pour un Statut.

## Jetons

Aucun jeton. La liste des mots creux vit ici et nulle part ailleurs : `pnpm design:tokens` en écrit la règle ast-grep `empty-words`. La liste des termes « _Avoid_ » est tirée de `webisport-context/GLOSSARY.md` par `pnpm vocabulaire`, jamais recopiée, et `pnpm design:tokens` en écrit la règle `context-vocabulary` (récit 60) ; un terme borné à un contexte (« for … », « when … ») reste à la relecture.
