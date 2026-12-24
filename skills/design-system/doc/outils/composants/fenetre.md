---
nom: Fenêtre
statut: Spécifiée
identifiant: [Dialog]
plateformes: [flutter, php, react]
theme: []
resume: Une tâche courte posée au-dessus de l'écran, sur un voile, qui garde le focus, se ferme avec Échap et le rend à son déclencheur.
---

# Fenêtre

## Usage

La Fenêtre isole une tâche courte sans quitter l'écran : ajouter un Club, dire ce qui suit une action faite, modifier la prochaine action.

- Une question avant une action qu'on ne défait pas prend la [Confirmation](confirmation.md), qui repose sur la Fenêtre.
- Une fiche qu'on consulte ou traite à côté d'une liste (une Tâche, une Publication) prend le [Panneau](panneau.md) non modal, ou la fiche en page du Modèle « Liste et sa fiche ». Jamais une Fenêtre large : son corps reste uniforme, sans Cartes, et une fiche a besoin de Blocs (ADR 0014).
- **Un formulaire de plusieurs sections va en page** (`long-form-on-page`), dans le Modèle [Formulaire en sections](../modeles/formulaire-en-sections.md), jamais dans une Fenêtre. Une seule section trop longue pour elle, au-delà de deux hauteurs d'écran, prend le [Panneau](panneau.md) modal quand on veut la remplir sans quitter la liste. Une Fenêtre ne porte jamais d'étapes : une création en plusieurs étapes est l'[Assistant en étapes](../modeles/assistant-en-etapes.md), en page (arbitrage de Victor, #47).
- Un message qui doit rester lisible est un [Avis](avis.md), dans la page ; jamais une Fenêtre ouverte d'office.

## Anatomie

1. **Voile** : il couvre l'écran derrière la Fenêtre (le `::backdrop` du `<dialog>`, la barrière de `showDialog` dans l'app), en `scrim`, l'encre foncée à 55 % d'opacité (Fondation [Élévation](../fondations/elevation.md)).
2. **Conteneur** : sur `surface`, un filet de 1 px en `line` (ADR 0005 : « les dialogues se posent sur un voile, avec un filet »), rayon `radius-card`, **aucune ombre** (`soft-relief-misused`, `hard-shadow-misused`). Le voile suffit à le détacher de l'écran (Fondation [Élévation](../fondations/elevation.md)).
3. **En-tête** : le titre (`h2`), en Fjalla One `font-size-title-2` et `line-height-title-2`, en capitales par le style ; à sa droite, le bouton Fermer, un [Bouton](bouton.md) discret à icône seule `close`, en `text` (l'exception de sa Fiche). Retraits `space-16` en haut, `space-24` sur les côtés, `space-8` en bas.
4. **Corps** : le contenu, en colonne, sur `surface`, uniforme et sans Cartes (`card-kit` : une Carte y serait une surface sur une surface), écart `space-16`, retraits `space-8` en haut, `space-24` sur les côtés, `space-16` en bas. Lui seul défile quand la Fenêtre dépasse la hauteur de l'écran ; l'en-tête et le pied restent en place.
5. **Pied** : un filet `line` en haut, retraits `space-12` et `space-24`, les actions alignées à droite, écart `space-8` : Annuler (Bouton secondaire), puis l'action de la tâche (Bouton principal). Une action secondaire de la tâche (« Supprimer l'action ») se pose seule à gauche du pied.

Les hauteurs des Boutons et des Champs sont celles de leur Fiche (voir [Bouton](bouton.md)).

<!-- exemple fenetre:defaut -->

<!-- exemple fenetre:action-secondaire -->

## Variantes

| Variante | Largeur maximale | Pour |
|---|---|---|
| défaut | 560 px | un formulaire court : ajouter un Club, modifier une action |
| large | 800 px | un contenu à deux colonnes ou un aperçu : relire un brouillon de message |

Les largeurs, 560 et 800 px,<!-- provenance:debut --> sont celles du prototype de Webigestion ; elles<!-- provenance:fin --> n'ont pas de jeton. Sous ces largeurs, la Fenêtre garde `space-16` de chaque côté de l'écran, et sa hauteur maximale laisse `space-24` en haut et en bas. La [Confirmation](confirmation.md) a sa propre largeur.

<!-- exemple fenetre:large -->

Il n'y a **pas de Fenêtre sans échappatoire** : la règle Floor `modal-focus` veut qu'une modale se ferme toujours avec Échap.

Dans l'app, la Fenêtre est la même, avec les retraits de l'app et des Boutons à `target-touch` ; un formulaire qui ne tient pas dans l'écran du téléphone devient une page.

<!-- exemple fenetre:app -->

## États

| État | Rendu |
|---|---|
| Fermée | rien n'est rendu ; le `<dialog>` est fermé |
| Ouverte | le voile, la Fenêtre au centre, le reste de l'écran inerte |
| Envoi en cours | l'action du pied passe à l'état chargement du Bouton ; les Champs restent lisibles, Annuler et Échap ferment toujours |
| Erreur d'envoi | un Avis d'erreur en tête du corps dit ce qui s'est passé, et le focus y va ; les erreurs de champ restent sous leur Champ |

<!-- exemple fenetre:envoi-en-cours -->

<!-- exemple fenetre:erreur -->

L'ouverture et la fermeture sont un fondu d'opacité de `duration-fast`, sans glissement ni agrandissement (arbitrage de Victor, #24) ; sous le mouvement réduit, elles sont instantanées.

## Comportement

- **Ouverture** : `showModal()` sur le web, `showDialog` dans l'app. Le focus va au premier Champ du corps (`autofocus`), sinon au premier élément focalisable, sinon au titre.
- **Fermeture** : par Annuler, le bouton Fermer ou Échap (l'événement `cancel` du `<dialog>`, confié à l'appelant qui tient l'état). Le focus revient au déclencheur ; si le déclencheur a disparu (la ligne supprimée), l'appelant le pose sur l'élément qui le suit, ou sur le titre de la zone.
- **Le voile ne ferme pas la Fenêtre** : c'est le comportement par défaut du `<dialog>` modal (`closedby="closerequest"`), et un clic de travers ne perd pas une saisie. Dans l'app, `barrierDismissible: false`.
- **Tab** reste dans la Fenêtre : le reste de l'écran est inerte.
- **Pas de Fenêtre dans une Fenêtre** ; seule une Confirmation peut se poser sur une Fenêtre ouverte, et la referme en rendant le focus à la Fenêtre (arbitrage de Victor, #24).
- **Entrée** dans un Champ envoie le formulaire, dont l'action du pied est le bouton d'envoi (`form` et `type="submit"`).

<!-- exemple fenetre:a-essayer -->

## Rédaction

- **Règle** · Reflex · relecture : le titre nomme la tâche, par un verbe et son objet ou par son objet (« Ajouter un Club », « Action faite : et ensuite ? »).
- **Règle** · Reflex · relecture `button-label` : l'action du pied reprend la tâche (« Ajouter le Club », « Enregistrer la suite »), jamais « OK » ni « Valider ».
- **Règle** · Reflex · relecture : le bouton qui renonce s'appelle « Annuler », et le bouton d'icône « Fermer la fenêtre ».
- **Règle** · Reflex · relecture `error-message` : une erreur d'envoi dit ce qui s'est passé, puis quoi faire.
- **Règle** · Reflex · relecture `exclamation-mark` : aucun point d'exclamation, ni dans le titre ni dans l'aide.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 7.1, 7.3, 9.1, 10.7, 12.8, 12.9.

- **Nom** : rôle `dialog` natif, modal, nommé par son titre (`aria-labelledby`) ; décrit par un texte d'introduction seulement s'il existe (`aria-describedby`), jamais vers un élément absent. Dans l'app, `Semantics(scopesRoute: true, namesRoute: true, label: <titre>)`, que `Dialog` pose déjà.
- **Focus** : il entre à l'ouverture et revient au déclencheur à la fermeture (WCAG 2.4.3, `modal-focus`) ; le reste de l'écran est inerte (le modal natif le fait) ; l'anneau est celui du Socle, sur tous les éléments de la Fenêtre.
- **Bouton Fermer** : un Bouton à icône seule nommé « Fermer la fenêtre » (`icon-button-without-name`), d'au moins `target-pointer` sur le web et `target-touch` dans l'app.
- **Voile** : il n'est pas un contrôle (le clic n'y fait rien), et n'a pas de nom.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | parcourent la Fenêtre, sans en sortir |
| Échap | ferme la Fenêtre et rend le focus |
| Entrée | envoie le formulaire depuis un Champ, ou active le Bouton qui a le focus |

<!-- jetons:debut fenetre-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | ouverte, titre et corps | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | ouverte, aide d'un Champ | `surface` | 4,5:1 | 6,19:1 | oui |
| `text` | bouton Fermer, repos | `surface` | 3:1 | 17,33:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
| `error` | erreur d'envoi, icône de l'Avis | `surface` | 3:1 | 8,11:1 | oui |
<!-- jetons:fin -->

Le filet `line` du conteneur et du pied est décoratif : le voile et le changement de fond détachent la Fenêtre, comme pour les filets de la Fiche Couleur (« Échecs connus »). Le voile `scrim` est décoratif et n'a pas de paire. Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Floor · relecture `modal-focus` : rendre le focus au déclencheur à la fermeture, ou à l'élément qui le suit s'il a disparu.
- **À éviter** · Floor · relecture `modal-focus` : une Fenêtre qu'Échap ne ferme pas, comme la modale de mise à jour du tableau de bord.
- **À faire** · Reflex · relecture : un `<dialog>` ouvert par `showModal()`, plutôt qu'une `div` posée sur un calque.
- **À éviter** · Reflex · relecture : une Fenêtre dans une Fenêtre ; seule une Confirmation se pose sur une Fenêtre.
- **À éviter** · Reflex · relecture : une Fenêtre multi-étapes, comme `event-wizard.js` ; elle devient un Assistant en étapes en page.
- **À faire** · Reflex · relecture : garder la saisie quand l'envoi échoue, et dire l'erreur dans la Fenêtre.
- **À éviter** · Reflex · relecture `soft-relief-misused` : le relief doux sous la Fenêtre ; le voile et le filet suffisent.
- **À éviter** · Floor · relecture `reduced-motion-ignored` : une Fenêtre qui glisse ou grandit à l'ouverture sous le mouvement réduit.
- **À éviter** · Floor · lint `deprecated-element` : `alert()` ou `confirm()` natif à la place d'une Fenêtre ou d'une Confirmation.

## Jetons consommés

<!-- jetons:debut fenetre-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond de la Fenêtre |
| `line` | `#dde2e7` | le filet du conteneur et du pied |
| `text` | `#15191e` | le titre, le corps, l'icône Fermer |
| `scrim` | `rgba(21, 25, 30, 0.55)` | le voile |
| `text-muted` | `#56616e` | les aides des Champs, un texte d'introduction |
| `font-display` | `"Fjalla One", sans-serif` | le titre |
| `font-size-title-2` | 22 px | le titre |
| `line-height-title-2` | 28 px | le titre |
| `radius-card` | 8 px | l'arrondi du conteneur |
| `space-8` | 8 px | l'écart entre les actions, le retrait haut du corps |
| `space-12` | 12 px | le retrait vertical du pied |
| `space-16` | 16 px | l'écart du corps, la marge à l'écran sur téléphone |
| `space-24` | 24 px | les retraits latéraux, la marge haute et basse |
| `duration-fast` | 100 ms | le fondu d'ouverture et de fermeture |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | le fondu d'ouverture |
| `easing-exit` | `cubic-bezier(0.4, 0, 1, 1)` | le fondu de fermeture |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
| `target-pointer` | 24 px | la cible du bouton Fermer sur le web |
| `target-touch` | 48 px | la cible du bouton Fermer dans l'app |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSDialog` | `showDialog` et `Dialog` de Material, habillés par le `ThemeData` de `webisport_design` | le code partagé des Applications (`webisport/lib/core/`) ; le paquet ne livre aucun widget (ADR 0011) |
| PHP | `.ws-dialog` | `<dialog>` natif, ouvert par `showModal()` depuis le JS du tableau de bord | le plugin |
| React | `Dialog` | `<dialog>` natif (ADR 0013), l'état tenu par l'appelant (`open`, `onOpenChange`) | Webigestion ; le paquet ne livre aucun Composant React |

## Migration

La Fenêtre remplace `ClosableDialog` et `DialogHeader` de l'app, `Webisport_Modal`, `openModal` et `closeModal` du tableau de bord, et les modales faites main.

Deux modales du tableau de bord n'ont pas de Fenêtre pour suite :

- celle de mise à jour (« Nouvelle version disponible »), ouverte d'office et qui ne se fermait pas, devient un Avis en tête de l'écran ;
- l'empilement des modales (`webisport-modal-stacked`) n'est pas repris.
