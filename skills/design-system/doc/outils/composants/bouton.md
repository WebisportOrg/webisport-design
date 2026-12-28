---
nom: Bouton
statut: Spécifiée
identifiant: [Button]
plateformes: [flutter, php, react]
theme: [chrome, dérivé]
resume: Déclenche une action ici (enregistrer, ouvrir une Fenêtre, supprimer) ; le principal est au chrome, le secondaire à la Teinte du Thème, jamais gris ni à l'accent.
---

# Bouton

## Usage

Le Bouton déclenche une action sur l'écran où l'on est : enregistrer, ajouter un Club, marquer une action comme faite, ouvrir une Fenêtre, supprimer.

- **Une action principale par vue** : le Bouton principal, en aplat de chrome. Les autres actions sont secondaires (à la Teinte du Thème) ou discrètes (en texte dérivé). Aucun Bouton n'est à l'accent (`accent-is-rare`) : sous un Thème jaune, chaque action porterait la couleur la plus voyante du Club (ADR 0012).
- **Aucun Bouton n'est gris** (`grey-button`) : le gris ne dit que le désactivé, et ce qui se clique porte la couleur du Club.
- **Une seule réponse a ses couleurs** : « Présent » et « Absent », dans l'app, à une convocation ou à un entraînement ([ci-dessous](#la-réponse-à-une-convocation-dans-lapp)).
- **Un Bouton agit, un Lien mène ailleurs** (`button-or-link`). Une fiche, un autre écran, un site web, un numéro à appeler est un [Lien](lien.md) souligné : le nom d'un Club dans « Ma journée », « Voir toutes les Inscriptions », « Ouvrir la Demo ». Une navigation prend l'allure d'un Bouton dans trois cas : celle qui ouvre la page où l'action commence (« Ajouter un licencié », qui ouvre son formulaire) et, dans l'app seulement, « Voir plus » sur la ligne d'un [Titre de section](titre-de-section.md) et les [liens d'un partenaire](#les-liens-dun-partenaire-dans-lapp). Ce Bouton se rend sur un `<a href>` et garde le rôle `link`.
- **Une action destructrice** prend la variante danger, et passe par une [Confirmation](confirmation.md) si elle ne se défait pas.
- **Un réglage qui prend effet tout de suite** est un [Interrupteur](interrupteur.md), pas un Bouton qui bascule. Un filtre qui bascule (une [Carte de chiffres](carte-de-chiffres.md) compacte, une Puce de filtre) garde la Fiche de son Composant.
- **Une liste d'actions secondaires** sur une ligne de Table va dans un [Menu](menu.md), derrière un Bouton « Actions » ; le geste attendu de la ligne garde son Bouton à côté (Fiche [Table](table.md)).

## Anatomie

1. **Conteneur** : un `<button>` natif (ou un `<a href>` pour ouvrir la page où l'action commence), au rayon `radius-control`, d'une hauteur fixe par taille (voir ci-dessous), avec une marge intérieure horizontale de `space-16`, `space-12` en compact.
2. **Icône** (facultative) : une icône Material Symbols Rounded de 20 px, au contour, avant le libellé, séparée de lui par `space-8` ; décorative.
3. **Libellé** : sur une ligne, en DM Sans (`font-text`), `font-weight-semibold`, à `font-size-body-dense` (14 px) et `line-height-body-dense`, en casse normale. Un libellé trop long pour sa place passe à la ligne plutôt que d'être tronqué.
4. **Indicateur de chargement** : l'icône `progress_activity`, qui tourne à la place de l'icône (ou devant le libellé s'il n'y en a pas).
5. **Zone d'annonce** : un `role="status"` masqué, présent dès le premier rendu, qui dit le chargement au lecteur d'écran.

Le **Bouton d'icône** n'a que le conteneur, carré, et l'icône, centrée ; son nom accessible est obligatoire (`icon-button-without-name`).

### Conventions communes des contrôles

Les Fiches de la Gamme Outils s'y réfèrent sans les répéter.<!-- provenance:debut --> Les hauteurs et le libellé ont été tranchés par Victor (#24) ; ils sont écrits ici, une seule fois.<!-- provenance:fin -->

| Convention | Valeur | Source |
|---|---|---|
| hauteur d'un contrôle (Bouton, Champ, Liste de choix, Puce de filtre, Pagination, Menu) | `control-height` (40 px) sur le web ; `control-height-compact` (32 px) en compact (Barre de filtres, ligne de Table) ; `target-touch` (48 px) dans l'app ; la cible pointeur minimale reste `target-pointer` (24 px) | arbitrage de Victor (#24) ; Accessibilité ; ADR 0009 |
| libellé d'un contrôle ou d'un libellé court (Bouton, libellé d'un Champ, Puce de filtre, Statut, Étiquette, Barre latérale, Onglets, Menu, Précédente et Suivante de la Pagination) | DM Sans (`font-text`), `font-weight-semibold`, `font-size-body-dense` (14 px) et `line-height-body-dense`, en casse normale ; `font-size-label` (Fjalla One 13 px en capitales) reste aux en-têtes de Table, aux titres de groupe, au Compteur, aux numéros de Pagination, au titre du jour du Fil daté et aux initiales du Portrait | arbitrage de Victor (#24) ; Signature 1 |
| rayons | `radius-control`, `radius-card` ou `radius-full`, selon ce qu'on arrondit : le tableau [Les arrondis](../../socle/fondations/espacement.md#les-arrondis) donne l'emploi de chacun ; `radius-corner` seulement pour le coin du contenu sur le chrome | ADR 0005 ; Espacement ; Signatures |
| espacements | seulement `space-2` à `space-48` (2, 4, 8, 12, 16, 24, 32, 48) | ADR 0005 |
| typographie | les rôles `font-size-*` et `line-height-*` ; Fjalla One (`font-display`) en capitales par le style pour les titres, les noms et les chiffres | Typographie ; Signature 1 |
| focus | l'anneau double `focus` et `focus-backing`, de `focus-width`, décalé de `focus-offset`, instantané, sur tout élément interactif | ADR 0009 ; Accessibilité |
| désactivé | texte `text-muted`, fond `background`, bordure tiretée de 1 px en `field-border` ; jamais d'opacité globale | Couleur (#21) |
| couleurs | seulement des rôles ; ceux du Thème résolu : `chrome`, `on-chrome`, `accent`, `on-accent`, `colored-text`, `theme-tint`, `theme-tint-strong` et `theme-mark` ; l'accent est rare et ne fait jamais un contrôle | ADR 0004, 0012, 0015 |
| élément coché, choisi ou actif | fond `theme-tint`, libellé et icône en `colored-text`, et toujours une marque qui ne tient pas à la couleur (coche, point, soulignement, icône pleine) ; au survol, `theme-tint-strong` | ADR 0015 ; #63 |
| relief | `shadow-soft` sous une Carte et ce qui flotte sur la page, jamais sous un contrôle, un Statut ou une Étiquette ; dans l'app, un Bouton rond flotte, et l'ombre dure va sous un jour et sous les deux Boutons de réponse | ADR 0016 ; Élévation ; #99 |
| icônes | Material Symbols Rounded, au contour ; le plein pour l'état actif seulement ; les glyphes métier (maillot, terrain, convocation…) du paquet, sur la même grille. [Où les prendre](#les-icônes-par-plateforme) | ADR 0005 |
| mouvement | la couleur au survol et à l'appui, en `duration-fast` ; le reste suit la Fondation [Mouvement](../../socle/fondations/mouvement.md) ; tout est instantané sous `prefers-reduced-motion` | ADR 0009, 0016 |
| densité | dans le tableau de bord, corps d'au moins 13 px | ADR 0005 |

## Variantes

| Variante | Fond | Contour | Libellé et icône | Emploi |
|---|---|---|---|---|
| **principal** | `chrome` | aucun (le fond suffit) | `on-chrome` | l'action principale de la vue, une seule : « Ajouter un Club », « Marquer comme faite » dans la fiche, « Enregistrer » |
| **secondaire** (défaut) | `theme-tint` | aucun | `colored-text` | toute autre action : « Annuler », « Modifier l'action », « Relire le Brouillon » |
| **discret** | aucun | aucun | `colored-text` | une action de moindre poids dans une barre d'outils, un pied de Carte, « Effacer les filtres » |
| **danger** | `surface` | 1 px `error` | `error` | une action qui détruit (« Supprimer le Club ») ; jamais en aplat, jamais à l'accent |
| **sur le chrome** | aucun | 1 px `on-chrome` | `on-chrome` | une action posée sur le chrome : « Ouvrir l'Assistant » dans la [Barre latérale](barre-laterale.md) ; jamais sur un fond clair |

<!-- exemple bouton:variantes -->

<!-- exemple bouton:sur-le-chrome -->

| Taille | Hauteur | Emploi |
|---|---|---|
| **standard** | `control-height` (40 px) sur le web, `target-touch` (48 px) dans l'app (voir les conventions) | le cas courant |
| **compact** | `control-height-compact` (32 px) | la Barre de filtres, une ligne de Table, un pied de Carte dense, l'action d'un [Titre de section](titre-de-section.md), les gestes d'une [Liste de lignes](liste-de-lignes.md), « Copier » d'un [Texte à copier](texte-a-copier.md) ; jamais dans l'app |

<!-- exemple bouton:tailles -->

**Le bouton Fermer fait exception** : dans l'en-tête d'une [Fenêtre](fenetre.md) ou d'un [Panneau](panneau.md), le Bouton d'icône discret `close` est en `text`, pas en `colored-text`. Il range ce qu'on a ouvert, et ne dispute pas la couleur du Club aux actions (#73).

<!-- exemple bouton:fermer -->

Le secondaire garde la teinte du Club sous tout Thème, même sous un Club rouge : une action destructrice se reconnaît à son verbe, à son icône, à son filet et à sa Confirmation (ADR 0015). En contraste forcé (`forced-colors`), où les fonds disparaissent, le principal et le secondaire reçoivent un filet.

### La réponse à une convocation, dans l'app

La réponse à une convocation ou à un entraînement est le geste le plus fréquent d'un Parent. Ses deux Boutons gardent la couleur de leur sujet, la présence en vert et l'absence en rose, et le volume de l'ombre dure (#99). **Ces couleurs et cette ombre ne servent qu'à cette réponse** : un « Enregistrer » n'est jamais vert.

| Bouton | Fond | Contour | Libellé et icône | Ombre dure |
|---|---|---|---|---|
| **Absent** | `surface` | 1 px `line` | `error`, icône `close` | `shadow-hard` |
| **Présent** | `success` | aucun | `surface`, icône `check` | `shadow-hard-success` |

- **L'aplat de « Présent » est `success`, l'encre du sujet, et non `success-solid`**, qui ne porte jamais de texte. Son ombre, d'un vert plus foncé, ne vient que de son jeton (`gradient-or-glow`).
- **Le libellé** est en Fjalla One, `font-size-title-3` et `line-height-title-3`, en casse normale : la seule exception à DM Sans. Toujours l'icône et le mot.
- **La place** : côte à côte, à largeur égale, « Absent » à gauche, séparés de `space-12`, sous le nom de la personne concernée (« Convocation pour Gabriel Bertrand »). Quand le texte agrandi ne tient plus, l'un passe sous l'autre.
- **Une fois la réponse donnée**, les deux Boutons laissent la place à un [Statut](statut.md) (« Présent », « Absent ») et à un Bouton secondaire, « Modifier mon choix », qui les ramène.

<!-- exemple bouton:reponse -->

<!-- exemple bouton:reponse-a-essayer -->

### Les liens d'un partenaire, dans l'app

Sur la fiche d'un partenaire, « Appeler », « Itinéraire », Facebook et les autres liens utiles sont des Boutons, chacun à la couleur qu'on lui connaît (Fondation [Couleur](../../socle/fondations/couleur.md#les-liens-dun-partenaire)). **Ces couleurs ne servent qu'à ces liens** ; l'action principale du partenaire (« Visiter le site ») reste le Bouton principal, au chrome.

| Fond | Contour | Libellé, icône ou logo | Ombre |
|---|---|---|---|
| `surface` | 1 px `line` | le `partner-link-*` du lien ; `colored-text` pour le site du partenaire, `text-muted` pour un réseau sans couleur | aucune |

- **Le fond ne change jamais** : à l'appui, le libellé se souligne. Sur la Teinte du Thème, plusieurs de ces couleurs passeraient sous 4,5:1.
- **Le logo et le mot**, toujours les deux, de la même couleur. Le logo d'un réseau est tracé par l'app, puisque Material Symbols Rounded n'en a pas ; il est décoratif.
- **Le rôle est `link`** : chacun ouvre une autre app ou un site.

### Les Boutons ronds de l'app

Des Boutons d'icône seule, ronds (`radius-full`), qui **flottent sur la page** : ils portent donc le relief doux, que les autres Boutons n'ont jamais (`soft-relief-misused`). Le web n'en a pas.

| Bouton rond | Taille | Fond | Icône | Emploi |
|---|---|---|---|---|
| **de l'en-tête** | `target-touch` (48 px), icône de 20 px | `surface` | `text` | à cheval sur le chrome et le contenu : les messages, les notifications, la boutique, et « + » quand l'écran crée quelque chose (Modèle [Enveloppe](../modeles/enveloppe.md)) |
| **flottant** | 56 px, icône de 24 px | `chrome` | `on-chrome` | l'action propre à un écran de détail, à portée du pouce : « Ajouter une photo », « Ouvrir la discussion ». Un seul par écran, en bas à droite, à `space-16` des bords et de la navigation basse |

- Le flottant est l'action principale de son écran : pas d'autre Bouton principal à côté. Une action de liste (« Ajouter une convocation ») est le « + » de l'en-tête, jamais un flottant.
- La fin du contenu lui laisse sa place, pour qu'il ne couvre jamais la dernière ligne.

<!-- exemple bouton:ronds -->

Une **largeur pleine** (le Bouton occupe toute la largeur de son conteneur) sert dans l'app, en pied de formulaire ; ce n'est pas une variante, mais une mise en page.

<!-- exemple bouton:app -->

## États

| État | Principal | Secondaire | Discret | Danger |
|---|---|---|---|---|
| Repos | fond `chrome`, libellé `on-chrome` | fond `theme-tint`, libellé `colored-text` | libellé `colored-text` | fond `surface`, filet et libellé `error` |
| Survol | libellé souligné (arbitrage de Victor, #24 ; aucun rôle ne fonce le chrome, et une teinte calculée serait une paire non déclarée) | fond `theme-tint-strong` | libellé souligné | fond `error-tint` |
| Appui | comme le survol | comme le survol | comme le survol | comme le survol |
| Focus | anneau `focus` autour, contre-anneau `focus-backing` dans le décalage, au clavier seulement (`:focus-visible`), instantané | idem | idem | idem |
| Désactivé | fond `background`, bordure tiretée de 1 px `field-border`, libellé `text-muted` ; hors de l'ordre de tabulation | idem | idem : le discret prend le fond et la bordure tiretée du désactivé, seul signe de l'état sans la couleur (Fondation Couleur) | idem |
| Chargement | l'indicateur tourne à la place de l'icône ; libellé inchangé ; `aria-busy="true"` et `aria-disabled="true"`, clics ignorés ; le Bouton reste atteignable | idem | idem | idem |

<!-- exemple bouton:etats -->

**Présent et Absent** : à l'appui, « Présent » souligne son libellé et « Absent » passe à `error-tint`. Désactivés, ils prennent le désactivé commun, sans ombre. Pendant l'envoi, le Bouton pressé est en chargement et l'autre désactivé.

**Les Boutons ronds** : à l'appui, celui de l'en-tête passe à `theme-tint`, et le flottant, qui n'a pas de libellé à souligner, reçoit le voile `chrome-veil`. Le relief ne change pas.

**Sur le chrome**, le repos a un filet et un libellé `on-chrome`, sans fond ; le survol et l'appui posent le voile clair de la [Barre latérale](barre-laterale.md) ; le focus se voit par le contre-anneau `focus-backing`.

Le principal reste lisible sous tout Thème : `on-chrome` est l'encre que la règle de dérivation pose sur `chrome` (4,5:1 au moins, ADR 0004), et un Thème sans couleur foncée prend le chrome de repli. Le désactivé est exempt de contraste (WCAG 1.4.3) ; il tient quand même 4,5:1, et la bordure tiretée le distingue sans la couleur.

## Comportement

- **Entrée** et **Espace** déclenchent l'action (natif). Un Bouton est `type="button"` par défaut ; il n'envoie un formulaire qu'avec `type="submit"`.
- **Chargement** : dès le clic, si l'action attend le serveur, le Bouton passe en chargement ; un second clic ne renvoie rien. Il n'affiche un succès qu'après la réponse du serveur (`fake-success`) : le résultat se dit par une [Annonce](annonce.md) ou par le changement de l'écran, jamais par le Bouton qui passerait au vert.
- **Désactivé** : à éviter quand on peut expliquer. Un Bouton d'envoi reste actif, et l'envoi montre les erreurs des Champs ; un Bouton désactivé laisse la personne sans savoir pourquoi. Il sert quand l'action est impossible pour une raison visible à côté (« Ajouter le Club », tant que la recherche de doublons tourne).
- **Pointeur** : la cible fait au moins `target-pointer` (24 px) ; le Bouton standard du web fait `control-height` (40 px), le compact `control-height-compact` (32 px).
- **Toucher** : dans l'app, au moins `target-touch` (48 × 48 dp), par le dessin ou par une zone élargie (`touch-target-too-small`) ; jamais `shrinkWrap` avec `Size.zero`.
- **Mouvement** : l'indicateur tourne en continu tant que l'action dure, puis s'arrête ; sous le mouvement réduit, il ne tourne pas, et seule la zone d'annonce dit le chargement. Le fond change en `duration-fast` au survol et à l'appui. Aucune transition de taille, aucun relief qui change, aucun rebond : un Bouton à ombre dure ne s'enfonce pas.

<!-- exemple bouton:chargement -->

<!-- exemple bouton:ouvrir-une-page -->

## Rédaction

- **Règle** · Reflex · relecture `button-label` : le libellé dit un verbe à l'infinitif et son objet (« Ajouter un Club », « Marquer comme faite », « Envoyer la convocation »), jamais « OK », « Valider », « Oui » ni « Confirmer » seuls. « Présent » et « Absent » font exception : la ligne au-dessus dit pour qui l'on répond.
- **Règle** · Reflex · relecture `exclamation-mark` : aucun point d'exclamation dans un libellé.
- **Règle** · Floor · lint `uppercase-in-source` : le libellé s'écrit en casse normale dans la source ; le Bouton n'est jamais en capitales.
- **Règle** · Floor · lint `icon-button-without-name` : un Bouton d'icône a pour nom un verbe et son objet (« Fermer la fiche », « Ouvrir les actions de A.S. Port-Lavande »).
- **Règle** · Reflex · relecture : la zone d'annonce du chargement dit ce qui se passe, au présent (« Enregistrement de l'action »), jamais « Chargement… » seul.
- **Règle** · Reflex · relecture : le Bouton d'une Confirmation reprend le verbe de sa question (« Supprimer ce Club ? », « Supprimer le Club »).
- **Règle** · Reflex · relecture `template-arrow` : aucune flèche collée au libellé (« Suivant → ») ; une icône, s'il en faut une, est l'icône du Bouton.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 7.1, 7.3, 10.7, 11.9 ; pour la cible, le critère 2.5.8 de WCAG 2.2.

- **Rôle et nom** : `button` natif (ou `link` sur un `<a href>`), nommé par son libellé ; un Bouton d'icône par `aria-label` (web), `tooltip` ou `Semantics(label:)` (Flutter). L'icône est `aria-hidden="true"` (`ExcludeSemantics` dans Flutter) : le nom vient du Bouton, jamais de l'icône.
- **Réponse** : « Absent » et « Présent » sont dans un groupe (`role="group"`, `Semantics(container: true)`) nommé par la ligne qui les précède (« Convocation pour Gabriel Bertrand ») : avec deux enfants convoqués, on sait pour qui l'on répond. Après la réponse, le focus va à « Modifier mon choix ».
- **Bouton rond** : son nom dit le verbe et l'objet, et le nombre de son [Compteur](compteur.md) (« Ouvrir les notifications, 12 nouvelles »).
- **Bascule** : un Bouton qui reste enfoncé (un filtre) porte `aria-pressed` et garde le même libellé dans les deux états.
- **Chargement** : la zone `role="status"` existe dès le premier rendu, pour que le lecteur d'écran la suive (WCAG 4.1.3) ; `aria-disabled` plutôt que `disabled`, pour que le focus ne se perde pas pendant l'envoi.
- **Désactivé** : `disabled` natif (hors de l'ordre de tabulation) ; la raison se lit à côté, jamais dans une infobulle seule. Un Bouton pressé en série, qui arrive en butée sous le doigt (le recadrage d'un [Envoi de fichier](envoi-de-fichier.md)), porte `aria-disabled` à la place, avec le même aspect, pour garder le focus.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | atteint le Bouton, ou le quitte (même en chargement) |
| Entrée, Espace | déclenche l'action (Entrée seule sur un Bouton rendu en `<a>`) |

<!-- jetons:debut bouton-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `on-chrome` | principal, repos | `chrome` | 4,5:1 | 8,13:1 | oui |
| `colored-text` | secondaire, repos | `theme-tint` | 4,5:1 | 6,61:1 | oui |
| `colored-text` | secondaire, survol et appui | `theme-tint-strong` | 4,5:1 | 5,66:1 | oui |
| `colored-text` | discret, sur la carte | `surface` | 4,5:1 | 7,98:1 | oui |
| `colored-text` | discret, sur le fond | `background` | 4,5:1 | 7,17:1 | oui |
| `text` | discret, bouton Fermer | `surface` | 3:1 | 17,33:1 | oui |
| `error` | danger, repos | `surface` | 4,5:1 | 8,11:1 | oui |
| `error` | danger, survol | `error-tint` | 4,5:1 | 6,23:1 | oui |
| `on-chrome` | sur le chrome, libellé et filet | `chrome` | 4,5:1 | 8,13:1 | oui |
| `surface` | Présent, repos | `success` | 4,5:1 | 7,58:1 | oui |
| `error` | Absent, repos | `surface` | 4,5:1 | 8,11:1 | oui |
| `text` | rond de l'en-tête, icône | `surface` | 3:1 | 17,33:1 | oui |
| `text` | rond de l'en-tête, appui | `theme-tint` | 3:1 | 14,35:1 | oui |
| `on-chrome` | rond flottant, icône | `chrome` | 3:1 | 8,13:1 | oui |
| `text-muted` | désactivé | `background` | 4,5:1 | 5,56:1 | oui |
| `field-border` | désactivé, bordure tiretée | `background` | 3:1 | 3,23:1 | oui |
| `focus` | focus, sur la carte | `surface` | 3:1 | 17,33:1 | oui |
| `focus-backing` | focus, sur le chrome | `chrome` | 3:1 | 8,13:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `on-chrome` sur `chrome` et `colored-text` sur `surface`, `background`, `theme-tint` et `theme-tint-strong` sont des paires déclarées de la source, vérifiées sur chaque Thème de référence (`contrast-pairs`). Le principal et le secondaire n'ont pas de contour : leur libellé les identifie, et WCAG 1.4.11 ne demande pas de contraste au fond d'un bouton. Le passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : une seule action principale par vue, les autres en secondaire ou en discret.
- **À éviter** · Finish · relecture `two-filled-buttons` : deux Boutons principaux côte à côte, comme « Marquer comme faite » et « Ajouter un Club » dans la même vue.
- **À faire** · Floor · lint `icon-button-without-name` : nommer le Bouton d'icône des actions d'une ligne « Ouvrir les actions de FC Exemple ».
- **À éviter** · Reflex · relecture `accent-is-rare` : un Bouton à l'accent du Club.
- **À éviter** · Floor · relecture `one-color-one-subject` : un Bouton à une Couleur de sujet, comme le vert pour enregistrer ; « Présent » et « Absent », dans l'app, sont les seuls. Les couleurs des liens d'un partenaire ne sont pas des Couleurs de sujet.
- **À éviter** · Reflex · relecture `hard-shadow-misused` : l'ombre dure sous un Bouton secondaire de l'app, comme sous ses boutons blancs d'aujourd'hui.
- **À faire** · Reflex · relecture : le « + » rond de l'en-tête pour créer, et non un grand Bouton en tête de liste.
- **À éviter** · Reflex · relecture `grey-button` : un secondaire gris, ou blanc à filet gris, qu'on prend pour un Bouton désactivé.
- **À faire** · Reflex · relecture `button-or-link` : un Lien, et non un Bouton, pour le nom d'un Club qui ouvre sa fiche.
- **À éviter** · Floor · relecture `fake-success` : un Bouton qui affiche « Envoyé » avant la réponse du serveur.
- **À éviter** · Floor · test `touch-target-too-small` : un Bouton de l'app réduit sous 48 × 48 dp par `shrinkWrap` et `Size.zero`.
- **À éviter** · Reflex · relecture `soft-relief-misused` : le relief doux sous un Bouton posé dans la page, même au survol.

## Jetons consommés

<!-- jetons:debut bouton-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `chrome` | `#004aad` | le fond du principal |
| `on-chrome` | `#ffffff` | le libellé et l'icône du principal ; le libellé et le filet sur le chrome |
| `theme-tint` | `#e1e7ff` | le fond du secondaire |
| `theme-tint-strong` | `#cad7fc` | le survol et l'appui du secondaire |
| `colored-text` | `#004aad` | le libellé du secondaire et du discret |
| `text` | `#15191e` | l'icône du bouton Fermer et des ronds de l'en-tête |
| `surface` | `#fcfdfe` | le fond du danger, d'« Absent » et des ronds de l'en-tête ; le libellé de « Présent » |
| `success` | `#0f5f3a` | le fond de « Présent », dans l'app |
| `line` | `#dde2e7` | le contour d'« Absent » |
| `shadow-hard` | `2px 3px 0 0 #aeb8c3` | l'ombre d'« Absent » |
| `shadow-hard-success` | `2px 3px 0 0 #083420` | l'ombre de « Présent » |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief des Boutons ronds de l'app |
| `chrome-veil` | `rgba(255, 255, 255, 0.08)` | l'appui du rond flottant |
| `background` | `#eef1f4` | le fond du désactivé |
| `field-border` | `#7a8796` | la bordure tiretée du désactivé |
| `error` | `#96184f` | le filet et le libellé du danger ; le libellé d'« Absent » |
| `error-tint` | `#ffd4e9` | le survol du danger, l'appui d'« Absent » |
| `text-muted` | `#56616e` | le libellé du désactivé |
| `partner-link-call` | `#15803d` | le lien d'un partenaire : « Appeler » |
| `partner-link-email` | `#1d4ed8` | le lien d'un partenaire : « Écrire » |
| `partner-link-directions` | `#c2410c` | le lien d'un partenaire : « Itinéraire » |
| `partner-link-facebook` | `#0571ec` | le lien d'un partenaire : Facebook |
| `partner-link-instagram` | `#d73657` | le lien d'un partenaire : Instagram |
| `partner-link-linkedin` | `#0a66c2` | le lien d'un partenaire : LinkedIn |
| `partner-link-youtube` | `#ec0000` | le lien d'un partenaire : YouTube |
| `partner-link-tiktok` | `#111111` | le lien d'un partenaire : TikTok |
| `partner-link-x` | `#111111` | le lien d'un partenaire : X |
| `partner-link-other` | `#7c3aed` | le lien d'un partenaire : un autre lien |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-weight-semibold` | 600 | le libellé |
| `font-size-body-dense` | 14 px | le libellé |
| `line-height-body-dense` | 20 px | le libellé |
| `font-display` | `"Fjalla One", sans-serif` | le libellé de « Présent » et d'« Absent » |
| `font-size-title-3` | 19 px | le même |
| `line-height-title-3` | 24 px | le même |
| `radius-control` | 4 px | l'arrondi |
| `radius-full` | 9999 px | les Boutons ronds de l'app |
| `space-8` | 8 px | l'écart entre l'icône et le libellé |
| `space-12` | 12 px | la marge horizontale en compact |
| `space-16` | 16 px | la marge horizontale en standard |
| `control-height` | 40 px | la hauteur en standard sur le web |
| `control-height-compact` | 32 px | la hauteur en compact |
| `target-pointer` | 24 px | la cible minimale sur le web |
| `target-touch` | 48 px | la hauteur et la cible dans l'app |
| `duration-fast` | 100 ms | la couleur au survol et à l'appui |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| Flutter | `WSButton` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget (ADR 0011), seulement le `ThemeData` | `FilledButton` (principal), `OutlinedButton` (secondaire), `TextButton` (discret), habillés par le `ThemeData` du paquet ; danger et sur le chrome, un `OutlinedButton` dont le widget pose le fond et le filet ; `IconButton` pour le Bouton d'icône ; `WSAnswerButtons` pour la réponse, dont chaque Bouton est un `TextButton` dans un `DecoratedBox` à l'ombre ; `WSRoundButton` pour les ronds, le flottant dans le `floatingActionButton` du `Scaffold`, `elevation: 0` et `WsTokens.shadowSoft` autour |
| PHP | `.ws-button`, avec `.ws-button--secondary`, `--quiet`, `--danger`, `--on-chrome`, `--compact`, `--icon`, et `--close` pour le bouton Fermer | le plugin : le rendu dans `include/dashboard/components/` (`Webisport_Dashboard_Actions::button`), la feuille du tableau de bord pour les styles | `<button type="button">` natif, `<a href>` pour ouvrir la page où l'action commence |
| React | `<Button>` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | `<button>` natif (ADR 0013) ; l'ouverture d'une page passe par la prop `render`, qui reçoit le `<a>` ou le lien du routeur |

Le `ThemeData` de `webisport_design` habille les boutons de Material : `radius-control`, `target-touch`, le libellé en DM Sans demi-gras à `font-size-body-dense`, le principal au chrome, le secondaire à `theme-tint` sans filet, le discret en `colored-text`, le survol et l'appui (la teinte appuyée du secondaire, le libellé souligné des deux autres, sans le voile de Material), et le fond et le libellé du désactivé. Le focus y est un filet de 2 px en `focus`. Le widget de l'app ajoute ce que Material ne sait pas tracer : la bordure tiretée du désactivé et l'anneau de focus double. `FilledButton.tonal` ne s'emploie pas : Material lui donne le thème de `FilledButton`, donc le chrome.

### Les icônes par plateforme

| Plateforme | Material Symbols Rounded | Glyphes métier |
|---|---|---|
| Flutter | le paquet pub [`material_symbols_icons`](https://pub.dev/packages/material_symbols_icons), à une version épinglée par l'app : `Icon(Symbols.close_rounded, weight: 400)`, et `fill: 1` pour l'état actif. Toujours la forme `_rounded`, jamais `Icons.` | `WsGlyphs` de `webisport_design`, des chemins SVG : `SvgPicture.asset(WsGlyphs.convocation)`, et `WsGlyphs.convocationFilled` pour l'état actif, par `flutter_svg`, que l'app a déjà ; la couleur par `colorFilter` |
| PHP, React | un SVG par icône, copié de Google Fonts, au contour, en 20 px, graisse 400 | les SVG de `icones/` dans `@webisport/design`, `<nom>.svg` et `<nom>-plein.svg` |

Une icône est décorative : `SvgPicture` porte `excludeFromSemantics: true` (`missing-alt`), et le nom vient du Bouton ou du libellé. Un `Icon` sans `semanticLabel` est déjà muet. Les SVG de `WsGlyphs` prennent la taille de l'icône qu'ils côtoient, 20 ou 24 px.

## Migration

Le Bouton remplace `WhiteButton`, `GreenButton`, `WSTheme.filledButton*` (`filledButtonPrimaryStyle`, `filledButtonSecondaryStyle`, `filledButtonWhiteStyle`), `textButtonLinkStype` quand il déclenche une action, les `FilledButton` bruts de l'app, les `.webisport-btn*` et `.wsa-btn` du tableau de bord, `render_button` et `render_icon_button` (remplacés par `Webisport_Dashboard_Actions::button`). Sa largeur pleine remplace `.webisport-btn-block`.

Disparaissent à la migration : les variantes `warning`, `success`, `info` et `outline-*` du tableau de bord (une couleur d'état ne fait pas une action), `GreenButton` et `WhiteButton` (le principal est au chrome, le secondaire à la Teinte du Thème).

Dans l'app, la réponse remplace les deux icônes sans mot de `convocation_controls_presence.dart` et d'`evenement_controls_presence.dart`. Le rond flottant remplace les `FloatingActionButton` ronds à la couleur vive ; un `FloatingActionButton.extended`, qui porte un libellé, devient le « + » de l'en-tête ou un Bouton dans la page.
