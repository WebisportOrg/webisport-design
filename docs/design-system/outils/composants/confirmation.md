---
nom: Confirmation
statut: Spécifiée
identifiant: [ConfirmDialog]
plateformes: [flutter, php, react]
theme: []
resume: Une question avant une action qu'on ne défait pas, avec Annuler et un bouton qui reprend le verbe de la question.
---

# Confirmation

## Usage

La Confirmation demande un accord avant une action qu'on ne défait pas : supprimer un match, retirer un Membre d'un groupe, envoyer les convocations à tout l'effectif.

- Une action qu'on peut défaire (archiver, marquer comme faite) n'a pas besoin de Confirmation : elle agit tout de suite, et une [Annonce](annonce.md) propose de l'annuler.
- Une décision qui demande une saisie (un motif, une date) prend la [Fenêtre](fenetre.md).
- Un `alert()` natif devient une Annonce, ou un [Avis](avis.md) s'il doit rester lisible : il n'y a pas de Confirmation à un seul bouton.

## Anatomie

La Confirmation est une [Fenêtre](fenetre.md) réduite : même voile, même conteneur, même anneau de focus.

1. **Voile** et **conteneur** : ceux de la Fenêtre, sans bouton Fermer ni filet de pied ; largeur maximale 400 px<!-- provenance:debut -->, comme la référence Katalyx<!-- provenance:fin -->.
2. **Question** : le titre (`h2`), en Fjalla One `font-size-title-3`, en capitales par le style, qui porte le verbe et son objet (« Supprimer ce match ? ») (arbitrage de Victor, #24 ; Titre 3 plutôt que le Titre 2 de la Fenêtre, parce qu'une question est plus longue qu'un nom de tâche et doit tenir sur deux lignes à 400 px).
3. **Conséquence** : une ou deux phrases en DM Sans `font-size-body` (`font-size-body-dense` dans le tableau de bord), à l'encre `text`, qui disent ce qui sera perdu.
4. **Actions** : Annuler (Bouton secondaire), puis le verbe de la question et son objet : Bouton danger pour une action destructrice, Bouton principal pour une action importante qui ne détruit rien. La Confirmation reprend ces variantes du [Bouton](bouton.md) telles quelles, sans les redéfinir : le danger y reste en `error` sur `surface`, jamais en aplat. Écart `space-8`, alignées à droite ; quand elles ne tiennent pas côte à côte, elles passent l'une sous l'autre, en pleine largeur, dans le même ordre.

<!-- exemple confirmation:app -->

Retraits `space-24` autour, écart `space-12` entre la question et la conséquence, `space-24` avant les actions.

## Variantes

| Variante | Action | Pour |
|---|---|---|
| destructrice | Bouton danger, aux couleurs d'état | supprimer, retirer, vider : ce qui fait perdre des données |
| importante | Bouton principal, en aplat de chrome | envoyer à beaucoup de monde, publier : ce qui ne se rattrape pas sans rien détruire |

<!-- exemple confirmation:destructrice -->

<!-- exemple confirmation:importante -->

Aucune action n'est à l'accent (`accent-as-error`, et aucun bouton à l'accent dans les Outils).

## États

| État | Rendu |
|---|---|
| Ouverte | le voile, la question, le focus sur Annuler |
| En cours | l'action passe à l'état chargement du Bouton ; Annuler reste actif |
| Échec | l'action redevient active ; un Avis d'erreur se pose entre la conséquence et les actions, et le focus y va ; la Confirmation reste ouverte |
| Réussite | la Confirmation se ferme ; l'écran montre le résultat, ou une Annonce le dit |

Pendant une action en cours, Échap et Annuler ferment la Confirmation sans arrêter l'action, dont le résultat arrive alors par une Annonce, et l'appelant désactive le déclencheur jusqu'à la réponse (la règle Floor `modal-focus` veut qu'une modale se ferme toujours avec Échap).

<!-- exemple confirmation:en-cours -->

<!-- exemple confirmation:echec -->

## Comportement

- **Ouverture** : celle de la Fenêtre ; le focus va à **Annuler**, le choix sans perte, pour qu'une Entrée par mégarde ne détruise rien.
- **Fermeture** : Annuler et Échap renoncent ; le voile ne ferme pas (comportement par défaut du `<dialog>` modal). Le focus revient au déclencheur, ou, si l'action l'a fait disparaître (la ligne supprimée), à l'élément qui le suit dans la liste, sinon au titre de la liste.
- **Action** : l'appelant lance l'action au clic ; la Confirmation attend la réponse du serveur avant de se fermer (`fake-success`).
- **Sur une Fenêtre** : une Confirmation peut se poser sur une Fenêtre ouverte (supprimer depuis la Fenêtre de modification) ; en se fermant, elle rend le focus à la Fenêtre.
- Dans l'app, `showDialog` avec `barrierDismissible: false` ; le retour arrière d'Android vaut Annuler.

<!-- exemple confirmation:a-essayer -->

<!-- exemple confirmation:sur-une-fenetre -->

## Rédaction

- **Règle** · Reflex · relecture `confirmation-question` : le titre est une question avec un verbe et son objet (« Supprimer ce match ? »), jamais « Êtes-vous sûr ? ».
- **Règle** · Reflex · relecture `button-label` : l'action reprend le verbe de la question avec son objet (« Supprimer le match »), jamais « Oui », « OK » ni « Confirmer ».
- **Règle** · Reflex · relecture : la conséquence dit ce qui sera perdu, avec des noms et des nombres (« Les 14 convocations de ce match seront supprimées. »), puis « C'est irréversible. » quand ça l'est.
- **Règle** · Reflex · relecture `exclamation-mark` : aucun point d'exclamation, ni dans la question ni dans la conséquence.
- **Règle** · Floor · lint `french-typography` : une espace insécable avant le point d'interrogation de la question.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 7.1, 7.3, 7.5, 10.7, 12.8, 12.9.

- **Nom** : rôle `alertdialog` (posé sur le `<dialog>`), modal, nommé par la question (`aria-labelledby`), décrit par la conséquence (`aria-describedby`). Dans l'app, `Semantics(scopesRoute: true, namesRoute: true)` nommé par la question.
- **Focus** : initial sur Annuler ; rendu au déclencheur, ou à l'élément qui le suit (`modal-focus`).
- **Chargement** : l'état en cours s'annonce par le Bouton (voir sa Fiche) ; l'échec par l'Avis d'erreur, en `role="alert"`.
- **Couleur** : le Bouton danger porte un verbe et son objet (« Supprimer le match ») : la couleur d'erreur n'est jamais le seul signe du danger (`meaning-by-color-alone`).

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passent d'Annuler à l'action, sans sortir |
| Entrée, Espace | activent le Bouton qui a le focus |
| Échap | renonce et rend le focus ; pendant l'action, ferme sans l'arrêter (voir États) |

<!-- jetons:debut confirmation-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | ouverte, question et conséquence | `surface` | 4,5:1 | 17,33:1 | oui |
| `on-chrome` | action importante, repos | `chrome` | 4,5:1 | 8,13:1 | oui |
| `error` | action destructrice, repos et en cours | `surface` | 4,5:1 | 8,11:1 | oui |
| `error` | action destructrice, survol et appui | `error-tint` | 4,5:1 | 6,23:1 | oui |
| `error` | échec, icône de l'Avis | `surface` | 3:1 | 8,11:1 | oui |
| `text` | échec, texte de l'Avis | `surface` | 4,5:1 | 17,33:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les paires des Boutons sont celles de leur Fiche [Bouton](bouton.md), que la Confirmation reprend sans les redéfinir : le Bouton danger a le libellé et le filet `error` sur `surface` au repos et en cours (le chargement garde les couleurs du repos), sur `error-tint` au survol et à l'appui ; son focus est l'anneau commun. L'action d'une Confirmation n'est jamais désactivée : le désactivé du Bouton n'y sert pas. Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture `confirmation-question` : « Retirer Léa Martin du groupe U13 ? », avec « Retirer Léa Martin » sur le bouton.
- **À éviter** · Reflex · relecture `button-label` : « Êtes-vous sûr ? », suivi de « Annuler » et « Confirmer ».
- **À faire** · Reflex · relecture : le Bouton danger pour une action qui détruit, le Bouton principal pour une action qui ne détruit rien.
- **À éviter** · Reflex · relecture : une Confirmation devant une action qu'on peut défaire ; l'Annonce propose de l'annuler.
- **À faire** · Floor · relecture `fake-success` : attendre la réponse du serveur avant de fermer la Confirmation et de dire le résultat.
- **À éviter** · Floor · lint `deprecated-element` : `confirm()` ou `alert()` natif.
- **À éviter** · Floor · lint `accent-as-error` : l'action destructrice à l'accent du Thème.

## Jetons consommés

<!-- jetons:debut confirmation-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond ; le fond du Bouton danger au repos |
| `line` | `#dde2e7` | le filet du conteneur |
| `text` | `#15191e` | la question, la conséquence |
| `scrim` | `rgba(21, 25, 30, 0.55)` | le voile (voir Fenêtre) |
| `chrome` | `#004aad` | l'action importante (Bouton principal) |
| `on-chrome` | `#ffffff` | l'encre de l'action importante |
| `error` | `#96184f` | le libellé et le filet de l'action destructrice (Bouton danger) |
| `error-tint` | `#ffd4e9` | le fond du Bouton danger au survol et à l'appui |
| `font-display` | `"Fjalla One", sans-serif` | la question |
| `font-size-title-3` | 19 px | la question |
| `line-height-title-3` | 24 px | la question |
| `font-size-body` | 16 px | la conséquence, dans l'app et Webigestion |
| `line-height-body` | 24 px | la conséquence |
| `font-size-body-dense` | 14 px | la conséquence, dans le tableau de bord |
| `line-height-body-dense` | 20 px | la conséquence, dans le tableau de bord |
| `radius-card` | 8 px | l'arrondi du conteneur |
| `space-8` | 8 px | l'écart entre les actions |
| `space-12` | 12 px | l'écart entre la question et la conséquence |
| `space-24` | 24 px | les retraits, l'écart avant les actions |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSConfirmDialog` | `WSDialog` (`showDialog`), qui rend la réponse par `Navigator.pop` | le code partagé des Applications (`webisport/lib/core/`) ; le paquet ne livre aucun widget (ADR 0011) |
| PHP | `.ws-confirm-dialog` | `<dialog>` natif en `role="alertdialog"`, ouvert par le JS du tableau de bord, qui rend une promesse | le plugin |
| React | `ConfirmDialog` | `<dialog>` natif (ADR 0013), bâti sur `Dialog` | Webigestion ; le paquet ne livre aucun Composant React |

## Migration

La Confirmation remplace `DeleteConfirmationDialog` de l'app, `deleteConfirmation` du tableau de bord, et les `confirm()` natifs, retirés (`deprecated-element`).
