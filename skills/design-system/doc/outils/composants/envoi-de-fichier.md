---
nom: Envoi de fichier
statut: Spécifiée
identifiant: [FileUpload]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: Choisit ou dépose un ou plusieurs fichiers, une image à recadrer ou des documents, montre chacun avec son état, et dit avant l'envoi ce qui est accepté.
---

# Envoi de fichier

## Usage

L'Envoi de fichier fait choisir, ou déposer, un fichier à envoyer : la photo d'un membre, le logo d'un partenaire, les documents d'inscription d'un Club sur le Portail Club de Webigestion (règlement intérieur, charte, autorisation parentale). Il est né de l'Envoi d'image, élargi aux documents (PDF) pour le Portail Club (#30) : un seul Composant, deux variantes.

- **Changer la photo d'une personne** passe par lui, posé à côté du [Portrait](portrait.md), qui ne se clique pas.
- **Un lien vers un document** qui existe ailleurs est un [Champ](champ.md) d'adresse, pas un envoi.
- **L'Écusson d'un Club** s'envoie par lui (variante image), sans recadrage : l'Écusson n'est jamais recadré (Fondation [Écusson](../../socle/fondations/ecusson.md)).

## Anatomie

1. **Libellé** : ce qu'on envoie (« Documents d'inscription », « Photo du membre »), comme celui d'un [Champ](champ.md).
2. **Zone de dépôt** : un cadre au filet tireté de 1 px `field-border`, au rayon `radius-card`, sur `surface`, qui porte une icône (`upload_file` pour un document, `add_photo_alternate` pour une image), la phrase de dépôt (« Déposez des PDF ou des images ici ») et le Bouton secondaire « Choisir des fichiers ». Sur téléphone et dans l'app, la phrase de dépôt disparaît : le Bouton seul.
3. **Aide** : ce qui est accepté, toujours visible avant l'envoi (« PDF ou images, 20 Mo au plus par fichier »), en `font-size-caption` et `text-muted`, comme l'aide d'un [Champ](champ.md).
4. **Liste des fichiers** : sous la zone, une ligne par fichier, séparées d'un filet `line` : l'icône du type (`description` pour un PDF) ou la vignette de l'image, le nom du fichier, sa taille (« 1,2 Mo »), son état, et un Bouton d'icône seule `close` nommé « Retirer reglement-interieur.pdf ».
5. **Erreur** : sous la ligne du fichier refusé, l'icône `error` et une phrase en `error`, comme l'erreur d'un Champ.

<!-- exemple envoi-de-fichier:document -->

<!-- exemple envoi-de-fichier:app -->

## Variantes

| Variante | Pour | Différence |
|---|---|---|
| **document** | des PDF, et des images prises comme documents (un justificatif photographié) | un ou plusieurs fichiers ; chaque ligne montre l'icône du type et le nom |
| **image** | une seule image qui sera montrée (une photo, un logo, un Écusson) | un fichier ; l'aperçu remplace la zone une fois l'image choisie, avec « Remplacer » et « Retirer » ; un recadrage facultatif, au rapport fixé par l'appelant (un rond pour un Portrait) |

Les types acceptés, la taille maximale et le nombre de fichiers sont des paramètres du Support, jamais des valeurs du Composant : le Portail Club accepte PDF et images, 20 Mo au plus. L'aide les dit tels qu'ils sont réglés.

<!-- exemple envoi-de-fichier:image -->

## États

| État | Zone ou ligne | Ce qui change |
|---|---|---|
| Repos | zone au filet tireté `field-border` | — |
| Survol de la zone (pointeur) | filet `text` | — |
| Glisser au-dessus | filet plein de 2 px `colored-text`, fond `background` | la phrase devient « Déposez pour envoyer » |
| Focus | anneau `focus` et contre-anneau `focus-backing` sur le Bouton | — |
| Envoi en cours | ligne du fichier | une [Barre de progression](barre-de-progression.md) dans la ligne, sa valeur en pourcentage (« 40 % ») ; le Bouton de retrait annule l'envoi |
| Envoyé | ligne du fichier | l'icône `check_circle` en `success` et « Envoyé », après la réponse du serveur |
| Refusé | ligne du fichier, filet gauche de 2 px `error` | le message d'erreur sous la ligne, avec son icône ; le fichier n'est pas envoyé |
| Désactivé | zone en `background`, filet tireté `field-border`, texte `text-muted` | Bouton `disabled` ; la raison se lit à côté |

Un refus se dit par l'icône, la phrase et le filet, jamais par la couleur seule (`meaning-by-color-alone`).

<!-- exemple envoi-de-fichier:zone -->

## Comportement

- **Choisir** : le Bouton ouvre le sélecteur de fichiers du système (`<input type="file">` dans le web, le sélecteur d'images ou de documents du système dans l'app), filtré sur les types acceptés. Dans l'app, la variante image propose aussi l'appareil photo.
- **Déposer** (web, pointeur) : glisser des fichiers sur la zone les ajoute, comme le Bouton. Le dépôt est un raccourci : tout se fait aussi par le Bouton, au clavier.
- **Vérifier avant d'envoyer** : un fichier d'un type refusé ou trop lourd est refusé tout de suite, sans être envoyé ; les autres partent. Le serveur vérifie de nouveau, et son refus prend la même forme.
- **Envoyer** : chaque fichier part dès qu'il est choisi, et sa ligne montre sa progression ; « Envoyé » ne paraît qu'après la réponse du serveur (`fake-success`). Dans un [Formulaire en sections](../modeles/formulaire-en-sections.md), un fichier envoyé compte comme enregistré.
- **Retirer** : le Bouton de retrait enlève le fichier de la liste ; un fichier déjà envoyé est retiré du serveur aussi, sans Confirmation : une [Annonce](annonce.md) propose « Annuler » pendant sa durée, comme le retrait d'une ligne d'une [Grille de saisie](grille-de-saisie.md). Le focus passe à la ligne suivante, ou au Bouton « Choisir des fichiers » s'il n'en reste pas.
- **Recadrer** (variante image) : le recadrage s'ouvre dans une [Fenêtre](fenetre.md), au rapport fixé, avec « Recadrer l'image » et « Annuler » ; il se règle de trois façons, qui font la même chose :
  - **par des Boutons**, toujours visibles sous l'image : « Réduire l'image » (`remove`) et « Agrandir l'image » (`add`), puis « Déplacer l'image vers la gauche » (`arrow_back`), « vers le haut » (`arrow_upward`), « vers le bas » (`arrow_downward`) et « vers la droite » (`arrow_forward`). Ce sont des [Boutons](bouton.md) secondaires d'icône seule, en deux groupes qui passent à la ligne quand la largeur manque ; chaque appui fait un pas, le même que la touche du clavier ;
  - **en glissant l'image**, au pointeur ou au toucher, et en l'agrandissant à la molette ou au pincement : un raccourci, jamais le seul moyen (WCAG 2.5.1 et 2.5.7)<!-- provenance:debut --> (#88)<!-- provenance:fin --> ;
  - **au clavier**, sur l'image, par les flèches (déplacer) et + et − (agrandir).
- **Butée du recadrage** : l'image ne découvre jamais le bord du cadre. Un Bouton qui ne peut plus rien faire porte `aria-disabled="true"` et prend l'aspect du désactivé, sans `disabled` : il garde le focus, que la personne perdrait en pleine série d'appuis.
- **Mouvement** : la Barre de progression d'une ligne suit sa propre Fiche ; rien n'apparaît en fondu (`fade-in-on-entry`).

<!-- exemple envoi-de-fichier:a-essayer -->

<!-- exemple envoi-de-fichier:recadrage -->

## Rédaction

- **Règle** · Reflex · relecture : l'aide dit les types et la taille acceptés avant l'envoi (« PDF ou images, 20 Mo au plus par fichier »), jamais seulement après un refus.
- **Règle** · Reflex · relecture `error-message` : un refus dit lequel, pourquoi, puis quoi faire (« charte.docx n'a pas été envoyé : seuls les PDF et les images sont acceptés. Enregistrez-le en PDF. »).
- **Règle** · Reflex · relecture `button-label` : le Bouton dit « Choisir des fichiers », « Choisir une image » ou « Remplacer l'image », jamais « Parcourir » ni « Upload ».
- **Règle** · Reflex · relecture : la taille d'un fichier s'écrit en Mo ou en ko, à la virgule française (« 1,2 Mo »).

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.2, 3.3, 7.1, 7.3, 7.5, 10.7, 11.1, 11.2, 11.10, 13.8, 13.10 ; pour le glisser, le critère 2.5.7 de WCAG 2.2.

- **Nom et description** : le Bouton est un `<label>` stylé en Bouton sur un `<input type="file">` visuellement masqué, ou un `<button>` qui l'ouvre ; son nom reprend le libellé (« Choisir des fichiers, Documents d'inscription ») ; l'aide lui est reliée par `aria-describedby`. Dans Flutter, un Bouton nommé de même.
- **Zone de dépôt** : décorative pour les technologies d'assistance ; elle n'est pas focalisable, seul le Bouton l'est.
- **Liste** : une liste (`<ul>`) nommée « Fichiers choisis » ; chaque ligne lit son nom, sa taille et son état.
- **Résultat** : l'envoi, son succès et son refus s'annoncent dans une région `role="status"` du Composant (« reglement-interieur.pdf envoyé », « charte.docx refusé : … »), sans déplacer le focus (WCAG 4.1.3).
- **Boutons du recadrage** : deux groupes (`role="group"`) nommés « Taille de l'image » et « Position de l'image » ; chaque Bouton dit son action et sa direction.
- **Image** : l'aperçu a pour alternative la description de ce qu'il montre (« Photo de Nadia Ferrand ») ; une vignette dans une ligne qui porte déjà le nom du fichier est décorative (`alt=""`).

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passe par le Bouton, puis par le Bouton de retrait de chaque ligne |
| Entrée, Espace | ouvre le sélecteur de fichiers, ou retire le fichier |
| Flèches, + et − | dans le recadrage, sur l'image, la déplacent, l'agrandissent et la réduisent |
| Entrée, Espace | sur un Bouton du recadrage, font un pas |

<!-- jetons:debut envoi-de-fichier-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | repos, phrase de dépôt et nom du fichier | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | aide et taille du fichier | `surface` | 4,5:1 | 6,19:1 | oui |
| `field-border` | repos, filet tireté de la zone | `surface` | 3:1 | 3,59:1 | oui |
| `colored-text` | glisser au-dessus, filet de la zone | `background` | 3:1 | 7,17:1 | oui |
| `success` | envoyé, icône | `surface` | 3:1 | 7,58:1 | oui |
| `error` | refusé, filet et message | `surface` | 4,5:1 | 8,11:1 | oui |
| `text-muted` | désactivé | `background` | 4,5:1 | 5,56:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les contrastes du Bouton et de la Barre de progression sont dans leurs Fiches. Le désactivé est exempt de contraste (WCAG 1.4.3) ; il tient quand même 4,5:1.

## À faire / À éviter

- **À faire** · Reflex · relecture : dire les types et la taille acceptés sous le libellé, avant tout envoi.
- **À éviter** · Floor · relecture `fake-success` : « Envoyé » avant la réponse du serveur.
- **À faire** · Floor · lint `icon-button-without-name` : nommer chaque Bouton de retrait par le fichier qu'il retire.
- **À éviter** · Reflex · relecture : un envoi qui ne se fait que par glisser-déposer, sans Bouton.
- **À éviter** · Reflex · relecture : un recadrage qui ne se règle que par glisser ou pincer, sans Boutons.
- **À éviter** · Floor · relecture `crest-misplaced` : recadrer l'Écusson d'un Club à l'envoi.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : un fichier refusé dit par la seule couleur de sa ligne.

## Jetons consommés

<!-- jetons:debut envoi-de-fichier-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond de la zone et des lignes |
| `background` | `#eef1f4` | le fond de la zone au glisser et au désactivé |
| `field-border` | `#7a8796` | le filet tireté de la zone |
| `colored-text` | `#004aad` | le filet de la zone au glisser |
| `line` | `#dde2e7` | le filet entre deux lignes |
| `text` | `#15191e` | la phrase de dépôt, le nom du fichier, le filet au survol |
| `text-muted` | `#56616e` | l'aide, la taille du fichier, l'icône du type, le désactivé |
| `success` | `#0f5f3a` | l'icône d'un fichier envoyé |
| `error` | `#96184f` | le filet et le message d'un refus |
| `font-text` | `"DM Sans", sans-serif` | les textes |
| `font-size-body-dense` | 14 px | la phrase de dépôt et le nom sur le web |
| `line-height-body-dense` | 20 px | la phrase de dépôt et le nom sur le web |
| `font-size-caption` | 12 px | l'aide |
| `font-size-table` | 14 px | la taille et le message d'erreur |
| `radius-card` | 8 px | le cadre de la zone |
| `space-8` | 8 px | l'écart entre l'icône, la phrase et le Bouton ; le retrait vertical d'une ligne ; l'écart entre deux Boutons du recadrage |
| `space-12` | 12 px | le retrait horizontal d'une ligne |
| `space-24` | 24 px | le retrait de la zone ; l'écart entre les deux groupes de Boutons du recadrage |
| `target-pointer` | 24 px | la cible du Bouton de retrait sur le web |
| `target-touch` | 48 px | la cible du Bouton de retrait dans l'app |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| Flutter | `WSFileUpload`, avec `accept`, `maxBytes`, `multiple` et `variant` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget (ADR 0011) | le sélecteur du système (`file_picker`, `image_picker`) et un recadrage habillé ; reprend `AvatarImage` pour sa part envoi |
| PHP | `.ws-file-upload` | le plugin : le rendu dans `include/dashboard/components/` | `<input type="file">` natif, son `<label>` et la liste des fichiers |
| React | `<FileUpload label="Documents d'inscription" accept={['application/pdf', 'image/*']} maxBytes={20_000_000} multiple />` | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) | `<input type="file">` natif et les événements de glisser-déposer (ADR 0013) ; aucune primitive de Base UI |

## Migration

L'Envoi de fichier remplace `MediaUploadButton` et `LicenceProfilePhotoPicker` dans l'app, `openImagePicker`, `openCroppableMediaPicker` et les appels directs à `wp.media` dans le tableau de bord.
