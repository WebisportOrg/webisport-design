---
nom: Annonce
statut: Spécifiée
identifiant: [Toast]
plateformes: [flutter, php, react]
theme: []
resume: Un message bref, en bas de l'écran, qui dit le résultat d'une action puis s'efface, lu sans prendre le focus.
---

# Annonce

## Usage

L'Annonce dit le résultat d'une action quand l'écran ne le montre pas de lui-même, ou le résultat d'une action en arrière-plan : « Action enregistrée », « Message envoyé à Claire Mounier », « Le message n'est pas parti : vérifiez la connexion, puis renvoyez-le. ».

- Un message qui doit rester lisible (une erreur de formulaire, un import refusé, un doublon possible) est un [Avis](avis.md), dans la page.
- Une action qui demande un accord avant d'agir passe par la [Confirmation](confirmation.md).
- Quand l'écran montre déjà le résultat (la ligne ajoutée à la Table, la Fenêtre fermée sur la fiche mise à jour), l'Annonce est inutile.

## Anatomie

1. **Zone** : une zone vivante, posée une fois par écran et vide au chargement, en bas à droite (`space-24` des bords) sur le web large ; sur téléphone, en bas, sur toute la largeur moins `space-16` de chaque côté. Dans l'app, au-dessus de la barre de navigation basse.
2. **Annonce** : un aplat `text` à l'encre `surface`, relief `shadow-soft`, rayon `radius-control`, retraits `space-8` et `space-12`, largeur maximale 440 px, sans filet : son fond foncé suffit à la détacher du contenu clair, et le relief dit qu'elle flotte. Jamais d'ombre dure (`hard-shadow-misused`).
3. **Icône** : à gauche, 20 px, à l'encre `surface`, selon le ton ; décorative, puisque le texte dit le résultat.
4. **Texte** : une phrase, DM Sans `font-size-body-dense` (`line-height-body-dense`), à l'encre `surface`.
5. **Action** facultative, une seule : « Annuler » après une action qu'on peut défaire, ou « Pourquoi ? » après une erreur, qui pose la question à l'[Assistant](assistant.md) là où il est allumé ; un bouton texte à l'encre `surface`, en `font-weight-semibold`, souligné (arbitrage de Victor, #24 ; le Bouton discret prend `colored-text`, qui ne tient pas sur l'aplat `text`).
6. **Fermer** : un bouton d'icône `close`, nommé « Fermer l'annonce », à droite.

Les icônes et les capitales suivent les conventions de [Bouton](bouton.md) ; l'Annonce n'a pas de titre en Fjalla One.

<!-- exemple annonce:app -->

## Variantes

| Ton | Icône | Pour |
|---|---|---|
| succès | `check_circle` | une action réussie, après la réponse du serveur |
| erreur | `error` | une action qui a échoué ; le texte dit ce qui s'est passé, puis quoi faire |
| neutre | aucune | une information de passage (« Lien copié ») |

Les couleurs d'état ne se posent pas sur l'aplat foncé : le ton se dit par l'icône et le texte, jamais par la couleur (`meaning-by-color-alone`). Il n'y a ni ton d'attention ni ton d'information : ce qui demande l'attention reste lisible dans un Avis, et la Fondation Couleur n'a pas de couleur d'information.

<!-- exemple annonce:tons -->

## États

| État | Rendu |
|---|---|
| Affichée | l'Annonce, 6 secondes<!-- provenance:debut -->, comme dans le prototype de Webigestion<!-- provenance:fin --> |
| Survolée ou focalisée | le décompte s'arrête, et reprend à la sortie |
| Avec action | elle reste jusqu'à ce qu'on la ferme ou qu'on agisse (WCAG 2.2.1) |
| Erreur | elle reste jusqu'à ce qu'on la ferme, le temps de lire quoi faire (arbitrage de Victor, #24) |
| Remplacée | une nouvelle Annonce remplace celle qui est affichée : il n'y en a qu'une à la fois<!-- provenance:debut -->, comme dans le prototype et le tableau de bord<!-- provenance:fin --> |

L'apparition et la disparition sont un fondu d'opacité de `duration-fast`, sans glissement (même mouvement que la [Fenêtre](fenetre.md)) ; sous le mouvement réduit, elles sont instantanées.

<!-- exemple annonce:action -->

## Comportement

- **Le focus ne bouge pas** : l'Annonce est lue par la zone vivante, et l'on continue ce qu'on faisait. Tab l'atteint à sa place dans le document (en fin d'écran).
- **Fermer** retire l'Annonce et laisse le focus où il était ; si le focus était dans l'Annonce, il revient à l'élément qui a déclenché l'action.
- **Annuler** défait l'action, puis une Annonce neutre le dit (« Action rétablie »).
- **Toucher** : dans l'app, un balayage vers le bas ou le côté ferme l'Annonce (`SnackBar` de Material). Quand la navigation d'accessibilité est active, une Annonce avec action ne s'efface pas seule.
- **Rien d'unique** : une Annonce ne porte jamais une information qu'on ne retrouve pas ailleurs, puisqu'elle disparaît.

<!-- exemple annonce:a-essayer -->

## Rédaction

- **Règle** · Reflex · relecture : une Annonce de succès dit ce qui est fait, par son objet et un participe (« Action enregistrée », « Club ajouté »), en une ligne.
- **Règle** · Reflex · relecture `error-message` : une Annonce d'erreur dit ce qui s'est passé, puis quoi faire, sans « Une erreur est survenue » seul ni « Veuillez ».
- **Règle** · Reflex · relecture `exclamation-mark` : aucune Annonce ne finit par un point d'exclamation (« Inscription enregistrée », pas « Inscription validée ! »).
- **Règle** · Reflex · relecture `who-speaks` : sur un Support d'un Club, l'Annonce ne dit ni « je » ni « nous ».
- **Règle** · Reflex · relecture : l'action dit son verbe, « Annuler », jamais « OK » ; « Pourquoi ? » est la seule question.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 7.1, 7.5, 10.7, 13.1.

- **Zone vivante** : `role="status"` (`aria-live="polite"`), présente vide dès le chargement de l'écran, pour que le lecteur d'écran lise ce qui s'y ajoute ; l'Annonce est lue sans prendre le focus (WCAG 4.1.3). Dans l'app, `SnackBar` est annoncée par le système.
- **Icône** : décorative (`aria-hidden="true"`, `ExcludeSemantics`) ; le texte dit le résultat.
- **Délai** : il s'arrête au survol et au focus ; une Annonce avec action ou d'erreur ne s'efface pas seule (WCAG 2.2.1).
- **Bouton Fermer** : nommé « Fermer l'annonce » (`icon-button-without-name`), d'au moins `target-pointer` sur le web et `target-touch` dans l'app.
- **Focus** : l'anneau double du Socle tient sur l'aplat `text` par son contre-anneau `focus-backing`.

| Touche | Effet |
|---|---|
| Tab | atteint l'action puis Fermer, à leur place dans le document |
| Entrée, Espace | active l'action ou Fermer |
| Échap | ferme l'Annonce quand le focus y est |

<!-- jetons:debut annonce-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `surface` | affichée, texte et action | `text` | 4,5:1 | 17,33:1 | oui |
| `surface` | affichée, icône et Fermer | `text` | 3:1 | 17,33:1 | oui |
| `focus-backing` | focus, contre-anneau | `text` | 3:1 | 17,65:1 | oui |
| `text` | l'aplat de l'Annonce contre le fond de l'écran | `background` | 3:1 | 15,57:1 | oui |
| `text` | l'aplat de l'Annonce contre une Carte | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Floor · relecture `fake-success` : afficher « Message envoyé » après la réponse du serveur, jamais au clic.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : une Annonce verte ou rouge sans icône ni texte qui dise le résultat.
- **À faire** · Reflex · relecture : un Avis plutôt qu'une Annonce pour une erreur qu'on doit pouvoir relire.
- **À éviter** · Floor · lint `deprecated-element` : un `alert()` natif pour dire qu'une action a réussi.
- **À faire** · Reflex · relecture : une Annonce avec « Annuler » plutôt qu'une Confirmation devant une action qu'on peut défaire.
- **À faire** · Reflex · relecture `soft-relief-misused` : le relief doux sous l'Annonce, par son jeton.
- **À éviter** · Reflex · relecture `hard-shadow-misused` : une ombre dure sous l'Annonce.
- **À éviter** · Floor · lint `accent-as-error` : une Annonce d'erreur à l'accent du Thème.

## Jetons consommés

<!-- jetons:debut annonce-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `text` | `#15191e` | l'aplat de l'Annonce |
| `surface` | `#fcfdfe` | l'encre du texte, de l'icône, de l'action et de Fermer |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief |
| `font-text` | `"DM Sans", sans-serif` | le texte |
| `font-size-body-dense` | 14 px | le texte |
| `line-height-body-dense` | 20 px | le texte |
| `font-weight-semibold` | 600 | l'action |
| `radius-control` | 4 px | l'arrondi |
| `space-8` | 8 px | le retrait vertical, l'écart entre les parties |
| `space-12` | 12 px | le retrait horizontal |
| `space-16` | 16 px | la marge à l'écran sur téléphone |
| `space-24` | 24 px | la marge à l'écran sur le web large |
| `duration-fast` | 100 ms | le fondu d'apparition et de disparition |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | l'apparition |
| `easing-exit` | `cubic-bezier(0.4, 0, 1, 1)` | la disparition |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau, qui tient sur l'aplat |
| `target-pointer` | 24 px | la cible de Fermer sur le web |
| `target-touch` | 48 px | la cible de Fermer dans l'app |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSToast` | `SnackBar` de Material, flottante, montrée par `ScaffoldMessenger`, habillée par le `ThemeData` de `webisport_design` | le code partagé des Applications (`webisport/lib/core/`) ; le paquet ne livre aucun widget (ADR 0011) |
| PHP | `.ws-toast` | une zone `role="status"` posée une fois dans la coquille du tableau de bord, remplie par le JS | le plugin |
| React | `Toast` | une zone `role="status"` posée une fois dans l'Enveloppe, et une fonction d'appel ; ni Base UI ni bibliothèque d'annonces tant que le natif suffit (ADR 0013) | Webigestion ; le paquet ne livre aucun Composant React |

## Migration

L'Annonce remplace `error_snackbar` et `success_snackbar` (`ErrorSnackbar`, `SuccessSnackbar`) de l'app, `WSDashboard.showNotification` du tableau de bord, et les `alert()` natifs (`deprecated-element`).

Les tons `info` et `warning` de `showNotification` vont au neutre, ou à un Avis.
