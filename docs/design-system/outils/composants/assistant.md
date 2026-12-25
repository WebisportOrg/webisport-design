---
nom: Assistant
statut: Spécifiée
identifiant: [Assistant]
plateformes: [php]
theme: [chrome, dérivé]
resume: Le panneau de conversation du tableau de bord, à côté de la page, où l'Assistant tutoie, montre ce qu'il vérifie, répond en Cartes et ne change rien sans l'accord de la personne.
---

# Assistant

## Usage

L'Assistant répond aux questions d'un dirigeant dans le tableau de bord de son Club : il lit les données, explique ce qui se passe, propose une action et montre où faire le reste. Il accompagne la page ouverte, sans la remplacer.

- Il s'ouvre par « Ouvrir l'Assistant », dans la [Barre latérale](barre-laterale.md) ou la barre haute du téléphone ; jamais par une bulle posée sur le contenu.
- Il s'ouvre aussi avec une question déjà posée : depuis un point à vérifier de l'Accueil, ou par l'action « Pourquoi ? » d'une [Annonce](annonce.md) d'erreur.
- **Éteint** pour un Club, il n'a ni Bouton ni panneau. Rien ne dit qu'il pourrait exister.
- Un formulaire en plusieurs étapes est un [Assistant en étapes](../modeles/assistant-en-etapes.md) : un Modèle, sans rapport avec celui-ci.
- La conversation sur WhatsApp suit la Rédaction de cette Fiche, pas son dessin.

**Il tutoie la personne qu'il aide**, seul de tous les Supports (ADR 0009). Le contrôle ne le laisse faire que dans son code et texte par texte : voir [Le tutoiement](#rédaction), dans la Rédaction.

## Anatomie

1. **Panneau** : le [Panneau](panneau.md), avec quatre écarts qui tiennent à une conversation :
   - il fait 420 px de large, pas 560 : il accompagne une page entière, qui garde 620 px à côté de lui et d'une Barre latérale dans une fenêtre de 1280 px ;
   - son corps est toujours sur `background`, même modal, parce qu'il porte des Cartes ;
   - il a un pied, la saisie, même non modal ;
   - il n'a pas d'adresse : il suit la personne d'une page à l'autre.
2. **En-tête** : le titre « Assistant » (`h2`), puis trois [Boutons](bouton.md) d'icône discrets : « Voir l'historique » (`history`), « Commencer une conversation » (`add`) et « Fermer l'Assistant » (`close`, en `text`). Retraits `space-16`.
3. **Fil** : les messages, du plus ancien au plus récent, à l'écart `space-16`. Il défile seul.
4. **Message de la personne** : à droite, 85 % de la largeur au plus, sur `theme-tint` à l'encre `colored-text`, rayon `radius-card`, retraits `space-8` et `space-12`. Ses retours à la ligne sont gardés.
5. **Message de l'Assistant** : à gauche, sur toute la largeur, en `text` à même le fond, **sans bulle ni portrait**. Dans l'ordre : ce qu'il a vérifié, le texte, les Cartes, le guide. Le texte admet le gras, les listes et les [Liens](lien.md), rien d'autre.
6. **Saisie** : en pied, sur `surface`, sous un filet `line` : un [Champ](champ.md) texte long, son libellé « Ton message », une aide, et le Bouton secondaire « Envoyer le message ». Le Champ fait une ligne au départ et six au plus.

<!-- exemple assistant:panneau -->

### L'accueil

Une conversation vide s'ouvre sur « Bonjour » et le prénom, une phrase qui dit ce que fait l'Assistant, puis quatre suggestions au plus. Une suggestion est un Bouton secondaire en pleine largeur, écrit comme la question qu'il envoie. Il n'y a ni Emblème, ni Néo (`neo-placement`), ni émoji.

<!-- exemple assistant:accueil -->

### La réponse en Cartes

Une chose constatée par [Carte](carte.md), à l'écart `space-12`, retraits `space-16` : son [Statut](statut.md), un titre, une explication, puis au besoin une action, un message pour un Parent et un Lien vers l'écran concerné. Le titre (`h3`) est une phrase : il s'écrit en DM Sans `font-weight-semibold`, comme le titre d'un Avis, pas en Titre de section.

| Constat | Statut | Ton | Icône |
|---|---|---|---|
| le Club peut corriger | « À corriger » | attention | `warning` |
| un Parent doit agir | « Au Parent d'agir » | attention | `schedule` |
| rien à faire | « Tout va bien » | succès | `check` |
| le support s'en occupe | « Transmis au support » | neutre | `schedule` |
| une simple information | aucun : ce n'est pas un état | — | — |

Une Carte qui porte une action en attente n'a pas ce Statut : celui de l'action suffit.

Le message préparé pour un Parent est un [Texte à copier](texte-a-copier.md), au libellé « Message pour le Parent ». Il **vouvoie**.

<!-- exemple assistant:cartes -->

### L'action proposée

L'Assistant ne modifie rien de lui-même. Il décrit l'action, et la personne l'accepte ou l'écarte. La Carte est la confirmation : aucune Fenêtre ne s'ouvre par-dessus.

1. **Statut** : « En attente de ton accord », au ton attention, icône `schedule`.
2. **Aperçu** : une [Liste de définitions](liste-de-definitions.md) de trois lignes, toujours les mêmes : « Ce que je vais faire », « Effet », « Notifications ». La troisième dit « Aucune. » quand personne n'est prévenu.
3. **Boutons** : l'action, par son verbe et son objet (« Relier le compte »), puis « Écarter l'action », secondaire.

L'action est en Bouton principal tant qu'elle est seule à attendre. À partir de deux, chacune passe en secondaire, et un Bouton principal au bas de la réponse les fait toutes (« Faire les 2 actions »), l'une après l'autre.

<!-- exemple assistant:plusieurs -->

La **transmission au support** est une action comme les autres, avec un Champ « Commentaire (facultatif) » et le Bouton « Envoyer au support ». Elle n'entre jamais dans « Faire les 2 actions ».

<!-- exemple assistant:support -->

### Le guide pas à pas

Quand la personne doit faire elle-même, une Carte porte les étapes en liste numérotée, puis le Bouton secondaire « Me montrer », qui ouvre la page et y désigne l'élément.

<!-- exemple assistant:guide -->

### L'avis sur la réponse

Sous la dernière réponse seulement : « Cette réponse t'est utile ? », puis deux Boutons secondaires compacts, « Réponse utile » et « Réponse inutile ». Une question nouvelle le retire.

<!-- exemple assistant:avis -->

### L'historique

Il prend la place du fil et de la saisie : le Bouton « Revenir à la conversation », une Carte « Conversations » (les vingt dernières, leur titre souligné et leur date), puis une Carte « Demandes au support » (les dix dernières, avec leur Statut : « En cours », neutre `schedule` ; « Résolue », succès `check`).

<!-- exemple assistant:historique -->

## Variantes

| Fenêtre | Forme | Place |
|---|---|---|
| 1280 px et plus | non modale | une colonne de 420 px à droite, qui **pousse** la page |
| de 640 à 1279 px | modale | 420 px au bord droit, sur le voile `scrim` |
| moins de 640 px | modale | tout l'écran |

Pas de variante Flutter ni React : seul le tableau de bord en a un.

## États

| État | Rendu |
|---|---|
| Fermé | rien n'est rendu ; la page reprend toute sa largeur |
| Accueil | le bonjour et les suggestions |
| Réflexion en cours | une ligne par vérification, en `text-muted` : `check` pour une vérification finie, `progress_activity` qui tourne pour celle en cours |
| Réponse arrivée | les lignes de vérification restent, toutes cochées, au-dessus de la réponse |
| Action en cours | son Bouton passe en chargement, l'autre est désactivé |
| Action faite | le Statut « Fait » (succès, `check`) remplace la demande, avec le résultat ; « Annuler cette action » si on peut la défaire |
| Action échouée | le Statut « Échec » (erreur, `error`), ce qui s'est passé, puis quoi faire |
| Action écartée, annulée | le Statut neutre « Écartée » ou « Annulée », icône `close` |
| Erreur | un [Avis](avis.md) d'erreur dans le fil, à la place de la réponse, avec « Relancer la réponse » ; le message de la personne reste |
| Conversation ou historique en chargement | des [Squelettes](squelette.md) à la place des messages ou des lignes ; si le chargement échoue, un [État vide](etat-vide.md) d'échec et son Bouton pour recommencer, jamais des Squelettes qui restent |
| Historique vide | la Carte dit « Aucune conversation pour l'instant. » ; sans demande au support, sa Carte n'est pas montrée |

<!-- exemple assistant:reflexion -->

<!-- exemple assistant:action -->

<!-- exemple assistant:erreur -->

## Comportement

**Le panneau**

- **Ouvrir** porte le focus au Champ, et `Ctrl + J` (`⌘ + J` sur Mac) l'ouvre ou le ferme de partout. Ouvert avec une question déjà posée, le focus va au titre de l'Assistant (`tabindex="-1"`) : il n'y a rien à taper. Fermé sur l'historique, il se rouvre sur la conversation.
- **Fermer** : par son Bouton, ou par Échap quand le focus est dans le panneau. Le focus revient à ce qui l'a ouvert, même si la page l'a redessiné depuis, sinon à « Ouvrir l'Assistant ».
- **D'une page à l'autre** : la conversation est gardée le temps de la session du navigateur. À côté de la page, le panneau reste ouvert au changement de page, sans prendre le focus. Modal, il se ferme : il cacherait la page demandée.
- **Passage d'une forme à l'autre** : quand la fenêtre franchit 1280 px, le panneau reste ouvert, avec son fil et la saisie en cours.
- **Mouvement** : celui du Panneau. Modal, il glisse ; à côté de la page, il apparaît d'un coup.

**La conversation**

- **Entrée envoie**, Maj + Entrée va à la ligne : c'est la seule exception au Champ texte long, et l'aide le dit. Entrée n'envoie rien pendant une composition au clavier.
- **Pendant une réponse**, on peut taper la question suivante, mais pas l'envoyer : le Bouton est `aria-disabled` et garde sa place.
- **Défilement** : le fil va au début de ce qui arrive, jamais à sa fin. Il ne bouge pas si la personne est remontée lire.
- **Une réponse interrompue** par un changement de page reprend seule à l'ouverture de la page suivante.
- **Un message non envoyé** reste dans le fil, au-dessus de l'Avis d'erreur ; « Relancer la réponse » le renvoie sans qu'on le retape.

**L'action**

- Le résultat ne paraît qu'après la réponse du serveur (`fake-success`). Le focus va alors au Statut, puisque les Boutons ont disparu.
- « Faire les 2 actions » s'arrête au premier échec : les actions suivantes restent en attente.
- Une action faite met à jour la page ouverte à côté, quand elle montre ce qui a changé.

**« Me montrer »** ouvre la page, puis donne le focus à l'élément désigné et l'amène à l'écran. L'anneau de focus se voit alors même à la souris, jusqu'à ce que le focus parte : `:focus-visible` ne s'y applique pas toujours, l'élément porte donc un attribut que la feuille habille du même anneau, retiré au `blur`. Un titre ou un texte reçoit `tabindex="-1"` pour la même durée. Si l'élément n'existe pas, une Annonce le dit (« Je n'ai pas trouvé « Relancer » sur cette page. »).

**« Pourquoi ? »** est l'action d'une Annonce d'erreur du tableau de bord, quand l'Assistant est allumé : il s'ouvre et envoie le message d'erreur, avec la page où il est paru.

## Rédaction

### Le tutoiement

L'Assistant tutoie la personne qu'il aide, et dit « je ». C'est la seule exception à `formal-address`, une règle Floor. Ce n'est pas une Levée : sa raison est ici, une fois pour toutes. `webisport-design verifier` la reconnaît à deux conditions, ensemble :

1. **le fichier est du code de l'Assistant**, nommé dans `webisport-design.json`. On nomme des fichiers, jamais un dossier :

   ```json
   "assistant": ["assets/outils/assistant.js", "include/features/support/rest/assistant.php"]
   ```

2. **le texte porte le repère** `tutoiement: Assistant`, dans un commentaire, au bout de sa ligne ou seul sur la ligne du dessus :

   ```js
   // tutoiement: Assistant
   const welcome = 'Dis-moi ce qui coince.'
   const parentMessage = 'Votre cotisation n’est pas encore réglée.'
   ```

Le repère ne vaut que pour une ligne et pour cette règle. Un texte de plusieurs lignes le porte sur chacune ; un heredoc, qui ne peut pas contenir de commentaire, s'écrit donc en chaînes. Sans lui, un tutoiement échoue même dans le code de l'Assistant ; hors de ces fichiers, il échoue même avec lui. Une suggestion, que la personne envoie en tutoyant l'Assistant (« Peux-tu vérifier les paiements ? »), prend aussi le repère. **Un message destiné à quelqu'un d'autre ne prend jamais le repère** : un message pour un Parent, une notification, un e-mail vouvoient. Les consignes données au modèle de langage ne sont pas jugées ; elles lui demandent de tenir ces règles.

### Les textes

- **Règle** · Floor · lint, relecture `formal-address` : l'Assistant tutoie la personne qu'il aide, dans son code et sous son repère ; ce qu'il prépare pour quelqu'un d'autre vouvoie.
- **Règle** · Floor · lint `emoji-in-text` : aucun émoji, ni dans ses textes fixes, ni dans ses réponses.
- **Règle** · Floor · relecture `nothing-invented` : il ne dit que ce qu'il a lu ; quand il ne sait pas, il le dit.
- **Règle** · Floor · relecture `fake-success` : il ne dit jamais qu'une action est faite avant la réponse du serveur.
- **Règle** · Reflex · relecture `button-label` : le Bouton d'une action dit ce qu'elle fait (« Relier le compte »), jamais « Confirmer » ni « OK » ; sa zone d'annonce le dit pendant l'attente (« Liaison du compte »).
- **Règle** · Reflex · relecture `error-message` : une erreur dit ce qui s'est passé, puis quoi faire, sans code ni message brut du serveur.
- **Règle** · Reflex · relecture `exclamation-mark` : aucun point d'exclamation, même pour remercier.
- **Règle** · Reflex · relecture : une vérification s'écrit au présent et nomme ce qui est lu (« Je lis la fiche de Lina Roux »), jamais « Chargement… ».
- **Règle** · Reflex · relecture : il s'appelle « Assistant », sans autre nom ni prénom.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.2, 3.3, 7.1, 7.3, 7.5, 9.1, 9.3, 10.7, 11.1, 12.8, 12.9, 13.8.

- **Panneau** : un `<dialog>` nommé par son titre, ouvert par `showModal()` quand il est modal, par l'attribut `open` à côté de la page. Son en-tête est un `<div>` : un `<header>` y serait une seconde bannière de la page. Modal, il garde le focus et le rend (`modal-focus`).
- **Fil** : `role="log"`, nommé « Conversation » ; ce qui arrive est lu sans prendre le focus. L'Avis d'erreur y perd son `role="alert"`, pour n'être lu qu'une fois. Une conversation rechargée est posée en une fois sous `aria-busy="true"`, pour ne pas être relue en entier.
- **Qui parle** : chaque message commence par « Toi : » ou « Assistant : », visible du seul lecteur d'écran. À l'œil, la place et le fond le disent ensemble (`meaning-by-color-alone`).
- **Vérifications** : l'icône est décorative ; la phrase suffit.
- **Indicateur** : il tourne tant que la réponse se prépare, et reste immobile sous le mouvement réduit.
- **Avis sur la réponse** : un `role="group"` nommé « Avis sur cette réponse » ; après le choix, le focus va au remerciement.
- **Titres** : le panneau est un `h2`, ses Cartes des `h3`.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | parcourent le panneau ; à côté de la page, en sortent ; modal, y restent |
| Ctrl + J, ⌘ + J | ouvre l'Assistant et va au Champ, ou le ferme |
| Entrée | dans le Champ, envoie le message |
| Maj + Entrée | dans le Champ, va à la ligne |
| Échap | ferme l'Assistant quand le focus y est, et rend le focus |

<!-- jetons:debut assistant-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `colored-text` | message de la personne | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `text` | message de l'Assistant | `background` | 4,5:1 | 15,57:1 | oui |
| `text` | texte d'une Carte, saisie | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | vérifications, avis sur la réponse | `background` | 4,5:1 | 5,56:1 | oui |
| `text-muted` | dates, aide de la saisie | `surface` | 4,5:1 | 6,19:1 | oui |
| `colored-text` | nom d'une conversation | `surface` | 4,5:1 | 7,98:1 | oui |
| `focus` | focus, dans le fil | `background` | 3:1 | 15,57:1 | oui |
| `focus` | focus, dans l'en-tête et la saisie | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les contrastes des Boutons, des Statuts et de l'Avis sont dans leurs Fiches. Le passage au lecteur d'écran (NVDA, VoiceOver) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : montrer ce que l'Assistant vérifie, étape par étape, et le garder au-dessus de la réponse.
- **À éviter** · Reflex · relecture : trois points qui clignotent, sans dire ce qui se passe.
- **À faire** · Reflex · relecture : une action décrite par ce qu'elle fait, son effet et qui sera prévenu, avant son Bouton.
- **À éviter** · Reflex · relecture : une Confirmation en Fenêtre après « Relier le compte » ; la Carte a déjà demandé l'accord.
- **À éviter** · Floor · lint, relecture `formal-address` : poser le repère `tutoiement: Assistant` sur un message pour un Parent, ou déclarer un fichier qui n'est pas à l'Assistant.
- **À éviter** · Floor · lint `emoji-as-icon` : un pouce, une étoile ou une croix en caractère ; un libellé, ou une icône de Material Symbols Rounded.
- **À éviter** · Reflex · relecture : une bulle autour des réponses de l'Assistant ; elle ferait une Carte dans une bulle.

## Jetons consommés

<!-- jetons:debut assistant-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `background` | `#eef1f4` | le corps du panneau |
| `surface` | `#fcfdfe` | l'en-tête, la saisie, les Cartes |
| `line` | `#dde2e7` | le filet du bord gauche, de l'en-tête, de la saisie, entre deux lignes d'une Carte |
| `scrim` | `rgba(21, 25, 30, 0.55)` | le voile, sous 1280 px |
| `theme-tint` | `#e1e7ff` | le fond d'un message de la personne |
| `colored-text` | `#004aad` | son encre ; le nom d'une conversation |
| `text` | `#15191e` | le texte de l'Assistant et des Cartes |
| `text-muted` | `#56616e` | les vérifications, les dates, l'avis sur la réponse, l'aide |
| `chrome` | `#004aad` | le Bouton principal d'une action |
| `on-chrome` | `#ffffff` | son libellé |
| `font-text` | `"DM Sans", sans-serif` | tout, sauf le titre du panneau |
| `font-size-body-dense` | 14 px | les messages et les Cartes |
| `line-height-body-dense` | 20 px | leur interligne |
| `font-weight-semibold` | 600 | le titre d'une Carte, le bonjour |
| `radius-card` | 8 px | un message de la personne, une Carte |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief d'une Carte et d'un Avis |
| `space-4` | 4 px | entre deux vérifications, deux étapes, deux Boutons d'icône |
| `space-8` | 8 px | le retrait vertical d'un message ; entre deux Boutons, deux suggestions |
| `space-12` | 12 px | le retrait latéral d'un message ; entre les parties d'une réponse et d'une Carte |
| `space-16` | 16 px | les retraits du panneau et des Cartes ; entre deux messages |
| `space-24` | 24 px | le retrait d'une liste |
| `control-height` | 40 px | la hauteur du Champ au départ |
| `duration-medium` | 180 ms | le glissement du panneau modal |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | son ouverture |
| `easing-exit` | `cubic-bezier(0.4, 0, 1, 1)` | sa fermeture |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| PHP | `.ws-assistant` | un `<dialog>` natif dans la grille de l'[Enveloppe](../modeles/enveloppe.md), le Panneau et les Composants cités ; aucune dépendance | le plugin, tableau de bord |

Les conventions communes (rayons, focus, typographie, espacements) sont celles de la Fiche [Bouton](bouton.md).

## Migration

L'Assistant remplace le panneau d'`assistant.js` et `assistant.css` (`.wsa-*`) du tableau de bord.

- Son nom « Assistant Webiclub » devient « Assistant ».
- Les émojis et les glyphes (la main qui salue, les pouces, les étoiles, les croix) deviennent des mots ou des icônes nommées.
- Les trois points de la réflexion laissent la place aux vérifications.
- « Confirmer » devient le verbe de l'action, « Tout corriger » devient « Faire les N actions », et « Annuler », devant une action proposée, devient « Écarter l'action ».
- « Action du parent » devient « Au Parent d'agir » ; « C'est normal » rejoint « Tout va bien » ; « Info » n'a plus de Statut.
- « Copié » sur le Bouton devient l'Annonce du Texte à copier.
- « Pourquoi ? » se branche sur l'Annonce du Socle, et non sur l'ancienne notification.
- « Test de ton club », le texte de la notification d'essai, passe au vouvoiement : il ne s'adresse pas à la personne que l'Assistant aide.
