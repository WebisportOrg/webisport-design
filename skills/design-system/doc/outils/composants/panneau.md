---
nom: Panneau
statut: Spécifiée
identifiant: [Sheet]
plateformes: [flutter, php, react]
theme: []
resume: Une fiche ou une tâche longue le long du bord droit : non modal, à côté de la liste qu'il pousse, avec son adresse ; modal, sur le voile, pour une tâche qui ne tient pas dans une Fenêtre.
---

# Panneau

## Usage

Le Panneau montre une fiche le long du bord droit de l'écran, sans quitter la liste d'où on l'a ouverte.<!-- provenance:debut --> Il passe de P2 à P1 avec l'ADR 0014.<!-- provenance:fin --> Il a deux variantes :

- **Non modal** (défaut) : on **lit et on traite une fiche** à côté d'une liste ou d'un kanban, et on passe d'une fiche à l'autre sans fermer le Panneau. C'est la variante « fiche en Panneau » du Modèle [Liste et sa fiche](../modeles/liste-et-sa-fiche.md) : une Tâche, une Publication.
- **Modal** : une **tâche qui interrompt la liste et qui est trop longue pour une Fenêtre** (une seule section, mais un texte long à saisir), qu'on veut faire sans quitter l'écran, comme « Nouvelle Tâche » ou « Ajouter un compte rendu ». Ce n'est jamais une fiche qu'on lit.

Pour choisir :

- Une tâche courte (un formulaire de quelques Champs, une question) prend la [Fenêtre](fenetre.md). Une question avant une action qu'on ne défait pas prend la [Confirmation](confirmation.md).
- Une fiche qui a une identité et des Onglets, qu'on lit pour elle-même (un Club, un licencié), prend la fiche en page du Modèle [Liste et sa fiche](../modeles/liste-et-sa-fiche.md).
- **Un formulaire de plusieurs sections va en page** (`long-form-on-page`), dans le Modèle [Formulaire en sections](../modeles/formulaire-en-sections.md), jamais dans un Panneau. Une **fiche modifiable sur place**, elle, reste dans le Panneau non modal, même à plusieurs Cartes : la chose existe déjà, et on l'ouvre depuis sa liste pour la relire et la retoucher (une Publication). La créer, ou la remplir de bout en bout en plusieurs sections, est un formulaire (#73).
- **La conversation avec l'Assistant** est le Panneau de l'[Assistant](assistant.md), dont la Fiche dit les écarts : sa largeur, son pied, et l'absence d'adresse.
- La navigation sur téléphone prend le tiroir de la [Barre latérale](barre-laterale.md), qui n'est pas un Panneau. Les feuilles du bas de l'app (`ReportSheet`) sont une autre entrée, la Feuille du bas (P2).

## Anatomie

1. **Conteneur** : collé au bord droit de la zone de contenu, sur toute sa hauteur, 560 px de large (la largeur de la Fenêtre par défaut ; pas de jeton). Un filet de 1 px en `line` sur son bord gauche, **aucune ombre** et aucun rayon, puisqu'il touche le bord (`soft-relief-misused`, Fondation [Élévation](../fondations/elevation.md)).
2. **Voile** (modal seulement) : `scrim` sur l'écran inerte, comme sous la Fenêtre.
3. **En-tête**, sur `surface`, fermé par un filet `line` en bas, retraits `space-16` en haut et en bas, `space-24` sur les côtés. Il reste en place quand le corps défile. Il porte :
   - le **titre** (`h2`), en Fjalla One `font-size-title-2` et `line-height-title-2`, en capitales par le style ; à sa droite, le bouton Fermer, un [Bouton](bouton.md) discret à icône seule `close`, en `text` (l'exception de sa Fiche) ;
   - dessous, les [Statuts](statut.md) et [Étiquettes](etiquette.md) de la fiche, puis une ligne de métadonnées en `text-muted` : le responsable (son [Portrait](portrait.md) et son nom), l'échéance ;
   - les **actions** de la fiche, sur une ligne sous les métadonnées, écart `space-8` : un Bouton principal au plus (« Prendre la Tâche » ; « Enregistrer » pour une fiche modifiable sur place, un seul pour toutes ses Cartes ; `two-filled-buttons`), des Boutons secondaires, un [Menu](menu.md) pour le reste (« Modifier », « Écarter », « Supprimer »).
4. **Corps** : il défile seul. **Non modal, il est sur `background`**, et ses Blocs sont des [Cartes](carte.md) sur `surface`, chacune ouverte par un [Titre de section](titre-de-section.md), empilées à l'écart `space-16`, retraits `space-16` en haut et en bas et `space-24` sur les côtés. Le relief naît du contraste des deux plans, et ce n'est jamais une carte dans une carte (`card-kit`). L'ordre des Blocs suit la Fondation [Hiérarchie](../../socle/fondations/hierarchie.md) : l'information principale en tête, dans la Carte Mise en avant, l'historique en dernier. **Modal, il est sur `surface`**, uniforme et sans Cartes, comme le corps d'une Fenêtre ; il porte une seule section, sans cadre.
5. **Pied** (modal seulement) : un filet `line` en haut, retraits `space-12` et `space-24`, les actions alignées à droite, écart `space-8` : Annuler (Bouton secondaire), puis l'action de la tâche (Bouton principal). Le Panneau non modal n'a pas de pied : ses actions sont dans l'en-tête.

<!-- exemple panneau:non-modal -->

## Variantes

| Variante | Élément | Place | Adresse | Sous 1280 px de fenêtre |
|---|---|---|---|---|
| non modal (défaut) | `<aside>` nommé | dans la grille de l'écran : il **pousse** la liste, qui reste visible et utilisable à sa gauche | la sienne, dans l'URL de la liste (`?tache=<id>`) | une **page plein écran**, à la même adresse |
| modal | `<dialog>` ouvert par `showModal()` | par-dessus l'écran, sur le voile ; la liste est inerte | aucune, comme une Fenêtre | il reste modal, sur toute la largeur de l'écran |

<!-- exemple panneau:modal -->

**Le point de rupture du Panneau est 1280 px de fenêtre.** Au-dessus, une Barre latérale de 240 px, l'écart `space-24` et le Panneau de 560 px laissent encore 400 px environ à la liste. En dessous, la liste n'aurait plus la place d'être lue à côté de la fiche. Ce point est au-dessus du point de rupture large de l'[Enveloppe](../modeles/enveloppe.md) (1024 px), qui règle la Barre latérale.

- **Non modal, la liste se resserre** : la Table passe en liste par sa requête de conteneur (voir sa Fiche), et un kanban défile en largeur. Le Panneau ne recouvre jamais la liste.
- **Non modal, sous 1280 px**, le Panneau prend toute la zone de contenu de l'Enveloppe, et la liste n'est plus rendue. Son titre devient le `h1` de la page, et ses Titres de section deviennent des `h2`. Le bouton Fermer devient un [Lien](lien.md) « Revenir à la liste des Tâches », en tête, comme sur une fiche en page. L'ordre des Blocs ne change pas, et ce n'est jamais une feuille du bas.
- **Dans l'app**, toujours sous le point de rupture, le Panneau non modal est un écran poussé, avec le retour dans le chrome de l'Enveloppe, et le Panneau modal un écran plein en modale (`fullscreenDialog`).

<!-- exemple panneau:app -->

## États

| État | Rendu |
|---|---|
| Fermé | rien n'est rendu ; non modal, la liste reprend toute la largeur |
| Ouvert, non modal | le Panneau à droite, la liste resserrée à gauche, toutes deux utilisables |
| Ouvert, modal | le voile, le Panneau au bord droit, le reste de l'écran inerte |
| Chargement | l'en-tête et les Cartes du corps en [Squelettes](squelette.md), à leur place ; rien n'apparaît en fondu (`fade-in-on-entry`) |
| Fiche introuvable | l'adresse nomme une fiche qui n'existe plus : le corps porte un [État vide](etat-vide.md) qui le dit (« Cette Tâche n'existe plus. ») et l'action « Revenir à la liste des Tâches » |
| Erreur de chargement | un [Avis](avis.md) d'erreur en tête du corps dit ce qui s'est passé, puis quoi faire (`error-message`) |
| Envoi en cours (modal) | l'action du pied passe à l'état chargement du Bouton ; Annuler et Échap ferment toujours |
| Erreur d'envoi (modal) | un Avis d'erreur en tête du corps, le focus y va ; la saisie est gardée |

<!-- exemple panneau:etats -->

<!-- exemple panneau:modal-en-cours -->

<!-- exemple panneau:modal-erreur -->

Le Panneau modal glisse depuis la droite à l'ouverture (`translate`, `duration-medium`, `easing-enter` ; à la fermeture `easing-exit`), comme le tiroir de l'Enveloppe. Sous `prefers-reduced-motion`, il apparaît sans mouvement (`reduced-motion-ignored`). Le Panneau non modal apparaît sans animation : la liste qui se resserre ne s'anime pas (`transition-properties`).

## Comportement

**Non modal**

- **Ouvrir** : le Lien du nom d'une ligne de la liste (ou d'une carte du kanban) ouvre la fiche dans le Panneau. La ligne entière n'est pas une cible (voir la Fiche de la Table). La ligne de la fiche ouverte est marquée (`aria-current="true"`, fond `background`) tant que le Panneau la montre.
- **Changer de fiche** : un autre Lien de la liste remplace la fiche du Panneau, sans le fermer.
- **Adresse** : le Panneau suit l'URL de la liste (dans Webigestion, `?tache=<id>` et `?publication=<id>`, déjà en place). Ouvrir, changer de fiche ou fermer change l'adresse, et le bouton retour du navigateur revient à l'état précédent. Un lien partagé ou un rechargement rouvre la même fiche, à côté de la liste et sous ses filtres.
- **Focus** : à l'ouverture, le focus va au titre du Panneau (`tabindex="-1"`), qui est annoncé. Tab parcourt le Panneau puis en sort vers le reste de l'écran. Rien n'est inerte.
- **Fermer** : par le bouton Fermer, ou par Échap quand le focus est dans le Panneau. Le focus revient au Lien de la ligne de la fiche montrée, qui n'est pas forcément celle de la première ouverture. Si cette ligne a disparu (la fiche supprimée), il va à la ligne qui la suit, sinon au titre de la liste.
- **Après une action** : une action qui réussit le dit par une [Annonce](annonce.md), après la réponse du serveur (`fake-success`). La fiche et sa ligne se mettent à jour sur place. Une action qui retire la fiche de la liste (« Supprimer », après sa Confirmation) ferme le Panneau.
- **Une Fenêtre ou une Confirmation** peut s'ouvrir depuis le Panneau. Elle rend le focus au Panneau en se fermant.

**Modal**

- **Ouverture** : `showModal()` sur le web. Le focus va au premier Champ du corps (`autofocus`), sinon au premier élément focalisable, sinon au titre.
- **Fermeture** : par Annuler, le bouton Fermer ou Échap. Le focus revient au déclencheur, ou à l'élément qui le suit si le déclencheur a disparu (`modal-focus`).
- **Le voile ne ferme pas le Panneau modal**, comme pour la Fenêtre (`closedby="closerequest"`, `barrierDismissible: false` dans l'app) : un clic de travers ne perd pas une saisie.
- **Tab** reste dans le Panneau. Seule une Confirmation peut se poser dessus. On n'ouvre ni Fenêtre ni autre Panneau par-dessus.
- **Entrée** dans un Champ de texte court envoie le formulaire, dont l'action du pied est le bouton d'envoi. Dans un Champ de texte long, Entrée va à la ligne (voir la Fiche du [Champ](champ.md)).

<!-- exemple panneau:modal-a-essayer -->

**Pas de Panneau dans un Panneau**, et un seul Panneau non modal par écran.

## Rédaction

- **Règle** · Reflex · relecture : le titre nomme la fiche par son nom (« Relire la Fiche Panneau ») ou la tâche par un verbe et son objet (« Nouvelle Tâche »).
- **Règle** · Reflex · relecture : le bouton d'icône s'appelle « Fermer le panneau » ; sous le point de rupture, le Lien nomme sa destination (« Revenir à la liste des Tâches »).
- **Règle** · Reflex · relecture `button-label` : l'action principale reprend la tâche (« Prendre la Tâche », « Créer la Tâche »), jamais « OK » ni « Valider ».
- **Règle** · Reflex · relecture `empty-state-message` : une fiche introuvable dit ce qui manque et porte l'action qui ramène à la liste.
- **Règle** · Reflex · relecture `error-message` : une erreur dit ce qui s'est passé, puis quoi faire.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 7.1, 7.3, 9.1, 9.2, 10.7, 12.6, 12.8, 12.9.

- **Nom** : non modal, un `<aside>` (rôle `complementary`) nommé par son titre (`aria-labelledby`), une région que le lecteur d'écran sait atteindre. Modal, le rôle `dialog` natif, nommé par son titre. Dans l'app, l'écran poussé est nommé par son titre (`Semantics(namesRoute: true)`).
- **Titres** : à côté de la liste, le titre du Panneau est un `h2` sous le `h1` de la liste, et ses Titres de section des `h3`. En page, `h1` et `h2`. Les titres ne sautent pas de niveau (`heading-levels`).
- **Focus** : non modal, il entre au titre à l'ouverture et revient à la ligne à la fermeture (WCAG 2.4.3), et il ne reste pas enfermé. Modal, il reste dans le Panneau et revient au déclencheur (`modal-focus`). L'anneau est celui du Socle, sur `surface` comme sur `background`.
- **Ligne courante** : la ligne de la fiche montrée porte `aria-current="true"`. Elle n'est pas dite par son seul fond (`meaning-by-color-alone`) : son Lien est aussi le nom du Panneau.
- **Bouton Fermer** : un Bouton à icône seule nommé « Fermer le panneau » (`icon-button-without-name`), d'au moins `target-pointer` sur le web et `target-touch` dans l'app.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | parcourent le Panneau ; non modal, en sortent vers l'écran |
| Échap | ferme le Panneau quand le focus y est, et rend le focus |
| Entrée | active le Lien ou le Bouton qui a le focus ; modal, envoie le formulaire depuis un Champ de texte court |

<!-- jetons:debut panneau-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | ouvert, titre de l'en-tête | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | ouvert, métadonnées de l'en-tête | `surface` | 4,5:1 | 6,19:1 | oui |
| `text` | non modal, texte posé sur le corps | `background` | 4,5:1 | 15,57:1 | oui |
| `text` | bouton Fermer, repos | `surface` | 3:1 | 17,33:1 | oui |
| `focus` | focus, en-tête | `surface` | 3:1 | 17,33:1 | oui |
| `focus` | focus, corps non modal | `background` | 3:1 | 15,57:1 | oui |
| `error` | erreur, icône de l'Avis | `surface` | 3:1 | 8,11:1 | oui |
<!-- jetons:fin -->

Le filet `line` du bord et de l'en-tête est décoratif. Le voile est décoratif aussi : il n'est pas un contrôle (le clic n'y fait rien) et n'a pas de nom. Le passage au lecteur d'écran est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : un Panneau non modal pour une fiche qu'on traite depuis une liste, qui garde la liste visible à côté.
- **À faire** · Reflex · relecture `long-form-on-page` : garder dans le Panneau non modal une Publication qu'on retouche, ses Champs dans ses Cartes et un seul « Enregistrer » dans l'en-tête.
- **À éviter** · Reflex · relecture : une fiche complète (description, relations, journal) dans une Fenêtre large.
- **À faire** · Reflex · relecture `card-kit` : le corps du Panneau non modal sur `background`, ses Blocs en Cartes sur `surface`.
- **À éviter** · Reflex · relecture `card-kit` : des Cartes dans le corps d'un Panneau modal, qui est une `surface`.
- **À faire** · Reflex · relecture : une adresse propre pour le Panneau non modal, qui se partage et se recharge.
- **À éviter** · Reflex · relecture : un Panneau non modal qui recouvre la liste au lieu de la pousser, ou qui devient une feuille du bas sur téléphone.
- **À faire** · Floor · relecture `modal-focus` : modal, garder le focus et le rendre au déclencheur ; non modal, rendre le focus à la ligne de la fiche montrée.
- **À éviter** · Reflex · relecture `soft-relief-misused` : un relief sur le bord du Panneau pour le détacher de la liste ou du voile.

## Jetons consommés

<!-- jetons:debut panneau-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | l'en-tête ; le corps du Panneau modal ; les Cartes du corps non modal |
| `background` | `#eef1f4` | le corps du Panneau non modal ; la ligne de la fiche montrée |
| `line` | `#dde2e7` | le filet du bord gauche, sous l'en-tête, au-dessus du pied |
| `scrim` | `rgba(21, 25, 30, 0.55)` | le voile du Panneau modal |
| `text` | `#15191e` | le titre, l'icône Fermer |
| `text-muted` | `#56616e` | les métadonnées de l'en-tête |
| `font-display` | `"Fjalla One", sans-serif` | le titre |
| `font-size-title-2` | 22 px | le titre |
| `line-height-title-2` | 28 px | le titre |
| `space-8` | 8 px | l'écart entre les actions |
| `space-12` | 12 px | le retrait vertical du pied |
| `space-16` | 16 px | le retrait vertical de l'en-tête et du corps, l'écart entre les Cartes |
| `space-24` | 24 px | les retraits latéraux, l'écart avec la liste |
| `duration-medium` | 180 ms | le glissement du Panneau modal |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | l'ouverture du Panneau modal |
| `easing-exit` | `cubic-bezier(0.4, 0, 1, 1)` | la fermeture du Panneau modal |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau |
| `target-pointer` | 24 px | la cible du bouton Fermer sur le web |
| `target-touch` | 48 px | la cible du bouton Fermer dans l'app |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSSheet` | non modal, un écran poussé par le routeur de l'app, à l'adresse de la fiche ; modal, `showDialog` en `fullscreenDialog`, habillé par le `ThemeData` de `webisport_design` | le code partagé des Applications (`webisport/lib/core/`) ; le paquet ne livre aucun widget (ADR 0011) |
| PHP | `.ws-sheet` | non modal, un `<aside>` dans la grille de la section, ouvert par un paramètre de l'URL ; modal, `<dialog>` natif ouvert par `showModal()` | le plugin, tableau de bord |
| React | `Sheet` | non modal, un `<aside>` posé dans la grille de l'appelant, l'état tenu par l'URL ; modal, `<dialog>` natif (ADR 0013), l'état tenu par l'appelant (`open`, `onOpenChange`) | Webigestion ; le paquet ne livre aucun Composant React |

Les conventions communes (rayons, focus, typographie, espacements) sont celles de la Fiche [Bouton](bouton.md).

## Migration

Le Panneau remplace la Fenêtre large qui sert aujourd'hui de fiche dans Webigestion (la Tâche, `fenetres/TaskDialogs.tsx`, et la Publication, `fenetres/PublicationDialog.tsx`) et les panneaux latéraux faits main du tableau de bord.
