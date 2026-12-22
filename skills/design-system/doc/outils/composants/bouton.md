---
nom: Bouton
statut: Spécifiée
identifiant: [Button]
plateformes: [flutter, php, react]
theme: [chrome]
resume: Déclenche une action ici (enregistrer, ouvrir une Fenêtre, supprimer) ; le principal est en aplat de chrome, jamais à l'accent.
---

# Bouton

## Usage

Le Bouton déclenche une action sur l'écran où l'on est : enregistrer, ajouter un Club, marquer une action comme faite, ouvrir une Fenêtre, supprimer. Il remplace `WhiteButton`, `GreenButton`, `WSTheme.filledButton*` (`filledButtonPrimaryStyle`, `filledButtonSecondaryStyle`, `filledButtonWhiteStyle`), `textButtonLinkStype` quand il déclenche une action, les `FilledButton` bruts de l'app, les `.webisport-btn*` et `.wsa-btn` du tableau de bord, `render_button` et `render_icon_button`.

- **Une action principale par vue** : le Bouton principal, en aplat de chrome. Les autres actions sont secondaires (en filet) ou discrètes (en texte dérivé). Aucun Bouton n'est à l'accent : sous un Thème jaune, chaque action porterait la couleur la plus voyante du Club (ADR 0012).
- **Un lien n'est pas un Bouton.** Ce qui mène ailleurs (une fiche, un autre écran, un site web, un numéro à appeler) est un [Lien](lien.md) : le nom d'un Club dans « Ma journée » ou dans la Table en est un. Quand une navigation doit avoir l'allure d'un Bouton (« Ouvrir la Demo », « Appeler Nadia Ferrand »), le Bouton se rend sur un `<a href>` et garde le rôle `link`.
- **Une action destructrice** prend la variante danger, et passe par une [Confirmation](confirmation.md) si elle ne se défait pas.
- **Un réglage qui prend effet tout de suite** est un [Interrupteur](interrupteur.md), pas un Bouton qui bascule. Un filtre qui bascule (une Boîte de chiffres d'une Bande, une Puce de filtre) garde la Fiche de son Composant.
- **Une liste d'actions secondaires** sur une ligne de Table va dans un [Menu](menu.md), derrière un Bouton d'icône.

## Anatomie

1. **Conteneur** : un `<button>` natif (ou un `<a href>` pour une navigation à l'allure de Bouton), au rayon `radius-control`, d'une hauteur fixe par taille (voir ci-dessous), avec une marge intérieure horizontale de `space-16`, `space-12` en compact.
2. **Icône** (facultative) : une icône Material Symbols Rounded de 20 px, au contour, avant le libellé, séparée de lui par `space-8` ; décorative.
3. **Libellé** : sur une ligne, en DM Sans (`font-text`), `font-weight-semibold`, à `font-size-body-dense` (14 px) et `line-height-body-dense`, en casse normale. Un libellé trop long pour sa place passe à la ligne plutôt que d'être tronqué.
4. **Indicateur de chargement** : l'icône `progress_activity`, qui tourne à la place de l'icône (ou devant le libellé s'il n'y en a pas).
5. **Zone d'annonce** : un `role="status"` masqué, présent dès le premier rendu, qui dit le chargement au lecteur d'écran.

Le **Bouton d'icône** n'a que le conteneur, carré, et l'icône, centrée ; son nom accessible est obligatoire (`icon-button-without-name`).

### Conventions communes des contrôles

Les Fiches de la Gamme Outils s'y réfèrent sans les répéter. Les hauteurs et le libellé ont été tranchés par Victor (#24) ; ils sont écrits ici, une seule fois.

| Convention | Valeur | Source |
|---|---|---|
| hauteur d'un contrôle (Bouton, Champ, Liste de choix, Puce de filtre, Pagination, Menu) | `control-height` (40 px) sur le web ; `control-height-compact` (32 px) en compact (Barre de filtres, ligne de Table) ; `target-touch` (48 px) dans l'app ; la cible pointeur minimale reste `target-pointer` (24 px) | arbitrage de Victor (#24) ; Accessibilité ; ADR 0009 |
| libellé d'un contrôle ou d'un libellé court (Bouton, libellé d'un Champ, Puce de filtre, Statut, Étiquette, Barre latérale, Onglets, Menu, Précédente et Suivante de la Pagination) | DM Sans (`font-text`), `font-weight-semibold`, `font-size-body-dense` (14 px) et `line-height-body-dense`, en casse normale ; `font-size-label` (Fjalla One 13 px en capitales) reste aux en-têtes de Table, aux titres de groupe, au Compteur, aux numéros de Pagination, au titre du jour du Fil daté et aux initiales du Portrait | arbitrage de Victor (#24) ; Signature 1 |
| rayons | `radius-control` (4 px) pour un contrôle, un Statut, une Étiquette ; `radius-card` (8 px) pour une Carte, une Fenêtre, un Avis, un Menu ; `radius-full` pour un Portrait, un Compteur, un Interrupteur ; `radius-corner` (24 px) seulement pour le coin du contenu sur le chrome | ADR 0005 ; Signatures |
| espacements | seulement `space-2` à `space-48` (2, 4, 8, 12, 16, 24, 32, 48) | ADR 0005 |
| typographie | les rôles `font-size-*` et `line-height-*` ; Fjalla One (`font-display`) en capitales par le style pour les titres, les noms et les chiffres | Typographie ; Signature 1 |
| focus | l'anneau double `focus` et `focus-backing`, de `focus-width`, décalé de `focus-offset`, instantané, sur tout élément interactif | ADR 0009 ; Accessibilité |
| désactivé | texte `text-muted`, fond `background`, bordure tiretée de 1 px en `field-border` ; jamais d'opacité globale | Couleur (#21) |
| couleurs | seulement des rôles ; `chrome`, `on-chrome`, `accent`, `on-accent` et `colored-text` du Thème résolu ; l'accent est rare et ne fait jamais un contrôle | ADR 0004, 0005, 0012 |
| icônes | Material Symbols Rounded, au contour ; le plein pour l'état actif seulement | ADR 0005 |
| mouvement | `duration-fast`, `duration-medium`, `duration-slow`, `easing-enter`, `easing-exit` ; instantané ou fondu de 100 ms au plus sous `prefers-reduced-motion` | ADR 0009 |
| densité | dans le tableau de bord, corps d'au moins 13 px | ADR 0005 |

## Variantes

| Variante | Fond | Contour | Libellé et icône | Emploi |
|---|---|---|---|---|
| **principal** | `chrome` | aucun (le fond suffit) | `on-chrome` | l'action principale de la vue, une seule : « Ajouter un Club », « Marquer comme faite » dans la fiche, « Enregistrer » |
| **secondaire** (défaut) | `surface` | 1 px `field-border` | `text` | toute autre action : « Annuler », « Modifier l'action », « Relire le Brouillon » |
| **discret** | aucun | aucun | `colored-text` | une action de moindre poids dans une barre d'outils, un pied de Carte, « Effacer les filtres » |
| **danger** | `surface` | 1 px `error` | `error` | une action qui détruit (« Supprimer le Club ») ; jamais en aplat, jamais à l'accent |

| Taille | Hauteur | Emploi |
|---|---|---|
| **standard** | `control-height` (40 px) sur le web, `target-touch` (48 px) dans l'app (voir les conventions) | le cas courant |
| **compact** | `control-height-compact` (32 px) | la Barre de filtres, une ligne de Table, un pied de Carte dense, les gestes d'une [Liste de lignes](liste-de-lignes.md), « Copier » d'un [Texte à copier](texte-a-copier.md) ; jamais dans l'app |

Une **largeur pleine** (le Bouton occupe toute la largeur de son conteneur) sert dans l'app, en pied de formulaire, et remplace `.webisport-btn-block` ; ce n'est pas une variante, mais une mise en page.

Disparaissent à la migration : les variantes `warning`, `success`, `info` et `outline-*` du tableau de bord (une couleur d'état ne fait pas une action), `GreenButton` et `WhiteButton` (le principal est en chrome, le secondaire en filet).

## États

| État | Principal | Secondaire | Discret | Danger |
|---|---|---|---|---|
| Repos | fond `chrome`, libellé `on-chrome` | fond `surface`, filet `field-border`, libellé `text` | libellé `colored-text` | fond `surface`, filet et libellé `error` |
| Survol | libellé souligné (arbitrage de Victor, #24 ; aucun rôle ne fonce le chrome, et une teinte calculée serait une paire non déclarée) | fond `background`, filet `text` | libellé souligné | fond `error-tint` |
| Appui | comme le survol | comme le survol | comme le survol | comme le survol |
| Focus | anneau `focus` autour, contre-anneau `focus-backing` dans le décalage, au clavier seulement (`:focus-visible`), instantané | idem | idem | idem |
| Désactivé | fond `background`, bordure tiretée de 1 px `field-border`, libellé `text-muted` ; hors de l'ordre de tabulation | idem | idem : le discret prend le fond et la bordure tiretée du désactivé, seul signe de l'état sans la couleur (Fondation Couleur) | idem |
| Chargement | l'indicateur tourne à la place de l'icône ; libellé inchangé ; `aria-busy="true"` et `aria-disabled="true"`, clics ignorés ; le Bouton reste atteignable | idem | idem | idem |

Le principal reste lisible sous tout Thème : `on-chrome` est l'encre que la règle de dérivation pose sur `chrome` (4,5:1 au moins, ADR 0004), et un Thème sans couleur foncée prend le chrome de repli. Le désactivé est exempt de contraste (WCAG 1.4.3) ; il tient quand même 4,5:1, et la bordure tiretée le distingue sans la couleur.

## Comportement

- **Entrée** et **Espace** déclenchent l'action (natif). Un Bouton est `type="button"` par défaut ; il n'envoie un formulaire qu'avec `type="submit"`.
- **Chargement** : dès le clic, si l'action attend le serveur, le Bouton passe en chargement ; un second clic ne renvoie rien. Il n'affiche un succès qu'après la réponse du serveur (`fake-success`) : le résultat se dit par une [Annonce](annonce.md) ou par le changement de l'écran, jamais par le Bouton qui passerait au vert.
- **Désactivé** : à éviter quand on peut expliquer. Un Bouton d'envoi reste actif, et l'envoi montre les erreurs des Champs ; un Bouton désactivé laisse la personne sans savoir pourquoi. Il sert quand l'action est impossible pour une raison visible à côté (« Ajouter le Club », tant que la recherche de doublons tourne).
- **Pointeur** : la cible fait au moins `target-pointer` (24 px) ; le Bouton standard du web fait `control-height` (40 px), le compact `control-height-compact` (32 px).
- **Toucher** : dans l'app, au moins `target-touch` (48 × 48 dp), par le dessin ou par une zone élargie (`touch-target-too-small`) ; jamais `shrinkWrap` avec `Size.zero`.
- **Mouvement** : l'indicateur tourne en continu tant que l'action dure, puis s'arrête ; sous le mouvement réduit, il ne tourne pas, et seule la zone d'annonce dit le chargement. Aucune transition de taille ni d'ombre ; aucun rebond.

## Rédaction

- **Règle** · Reflex · relecture `button-label` : le libellé dit un verbe à l'infinitif et son objet (« Ajouter un Club », « Marquer comme faite », « Envoyer la convocation »), jamais « OK », « Valider », « Oui » ni « Confirmer » seuls.
- **Règle** · Reflex · relecture `exclamation-mark` : aucun point d'exclamation dans un libellé.
- **Règle** · Floor · lint `uppercase-in-source` : le libellé s'écrit en casse normale dans la source ; le Bouton n'est jamais en capitales.
- **Règle** · Floor · lint `icon-button-without-name` : un Bouton d'icône a pour nom un verbe et son objet (« Fermer la fiche », « Ouvrir les actions de A.S. Port-Lavande »).
- **Règle** · Reflex · relecture : la zone d'annonce du chargement dit ce qui se passe, au présent (« Enregistrement de l'action »), jamais « Chargement… » seul.
- **Règle** · Reflex · relecture : le Bouton d'une Confirmation reprend le verbe de sa question (« Supprimer ce Club ? », « Supprimer le Club »).
- **Règle** · Reflex · relecture `template-arrow` : aucune flèche collée au libellé (« Suivant → ») ; une icône, s'il en faut une, est l'icône du Bouton.

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 3.3, 7.1, 7.3, 10.7, 11.9 ; pour la cible, le critère 2.5.8 de WCAG 2.2.

- **Rôle et nom** : `button` natif (ou `link` sur un `<a href>`), nommé par son libellé ; un Bouton d'icône par `aria-label` (web), `tooltip` ou `Semantics(label:)` (Flutter). L'icône est `aria-hidden="true"` (`ExcludeSemantics` dans Flutter) : le nom vient du Bouton, jamais de l'icône.
- **Bascule** : un Bouton qui reste enfoncé (un filtre) porte `aria-pressed` et garde le même libellé dans les deux états.
- **Chargement** : la zone `role="status"` existe dès le premier rendu, pour que le lecteur d'écran la suive (WCAG 4.1.3) ; `aria-disabled` plutôt que `disabled`, pour que le focus ne se perde pas pendant l'envoi.
- **Désactivé** : `disabled` natif (hors de l'ordre de tabulation) ; la raison se lit à côté, jamais dans une infobulle seule.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | atteint le Bouton, ou le quitte (même en chargement) |
| Entrée, Espace | déclenche l'action (Entrée seule sur un Bouton rendu en `<a>`) |

<!-- jetons:debut bouton-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `on-chrome` | principal, repos | `chrome` | 4,5:1 | 8,13:1 | oui |
| `text` | secondaire, repos | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | secondaire, survol | `background` | 4,5:1 | 15,57:1 | oui |
| `field-border` | secondaire, contour sur la carte | `surface` | 3:1 | 3,59:1 | oui |
| `field-border` | secondaire, contour sur le fond | `background` | 3:1 | 3,23:1 | oui |
| `colored-text` | discret, sur la carte | `surface` | 4,5:1 | 7,98:1 | oui |
| `colored-text` | discret, sur le fond | `background` | 4,5:1 | 7,17:1 | oui |
| `error` | danger, repos | `surface` | 4,5:1 | 8,11:1 | oui |
| `error` | danger, survol | `error-tint` | 4,5:1 | 6,23:1 | oui |
| `text-muted` | désactivé | `background` | 4,5:1 | 5,56:1 | oui |
| `field-border` | désactivé, bordure tiretée | `background` | 3:1 | 3,23:1 | oui |
| `focus` | focus, sur la carte | `surface` | 3:1 | 17,33:1 | oui |
| `focus-backing` | focus, sur le chrome | `chrome` | 3:1 | 8,13:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `on-chrome` sur `chrome` et `colored-text` sur `surface` et `background` sont des paires déclarées de la source, vérifiées sur chaque Thème de référence (`contrast-pairs`). Le principal n'a pas de contour : son libellé l'identifie, et WCAG 1.4.11 ne demande pas de contraste au fond d'un bouton. Le passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : une seule action principale par vue, les autres en secondaire ou en discret.
- **À éviter** · Finish · relecture `two-filled-buttons` : deux Boutons principaux côte à côte, comme « Marquer comme faite » et « Ajouter un Club » dans la même vue.
- **À faire** · Floor · lint `icon-button-without-name` : nommer le Bouton d'icône des actions d'une ligne « Ouvrir les actions de FC Exemple ».
- **À éviter** · Reflex · relecture : un Bouton à l'accent du Club, ou un Bouton coloré d'un état (vert pour valider).
- **À faire** · Reflex · relecture : un Lien, et non un Bouton, pour le nom d'un Club qui ouvre sa fiche.
- **À éviter** · Floor · relecture `fake-success` : un Bouton qui affiche « Envoyé » avant la réponse du serveur.
- **À éviter** · Floor · test `touch-target-too-small` : un Bouton de l'app réduit sous 48 × 48 dp par `shrinkWrap` et `Size.zero`.
- **À éviter** · Reflex · relecture `soft-relief-misused` : le relief doux sous un Bouton, même au survol.

## Jetons consommés

<!-- jetons:debut bouton-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `chrome` | `#004aad` | le fond du principal |
| `on-chrome` | `#ffffff` | le libellé et l'icône du principal |
| `surface` | `#fcfdfe` | le fond du secondaire et du danger |
| `background` | `#eef1f4` | le survol du secondaire ; le fond du désactivé |
| `text` | `#15191e` | le libellé du secondaire ; son filet au survol |
| `field-border` | `#7a8796` | le filet du secondaire ; la bordure tiretée du désactivé |
| `colored-text` | `#004aad` | le libellé du discret |
| `error` | `#96184f` | le filet et le libellé du danger |
| `error-tint` | `#ffd4e9` | le survol du danger |
| `text-muted` | `#56616e` | le libellé du désactivé |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-weight-semibold` | 600 | le libellé |
| `font-size-body-dense` | 14 px | le libellé |
| `line-height-body-dense` | 20 px | le libellé |
| `radius-control` | 4 px | l'arrondi |
| `space-8` | 8 px | l'écart entre l'icône et le libellé |
| `space-12` | 12 px | la marge horizontale en compact |
| `space-16` | 16 px | la marge horizontale en standard |
| `control-height` | 40 px | la hauteur en standard sur le web |
| `control-height-compact` | 32 px | la hauteur en compact |
| `target-pointer` | 24 px | la cible minimale sur le web |
| `target-touch` | 48 px | la hauteur et la cible dans l'app |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| Flutter | `WSButton` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget (ADR 0011), seulement le `ThemeData` | `FilledButton` (principal), `OutlinedButton` (secondaire, danger), `TextButton` (discret), habillés par le `ThemeData` du paquet ; `IconButton` pour le Bouton d'icône |
| PHP | `.ws-button`, avec `.ws-button--secondary`, `--quiet`, `--danger`, `--compact`, `--icon` | le plugin : le rendu dans `include/dashboard/components/` (`Webisport_Dashboard_Actions::button`, qui remplace `render_button` et `render_icon_button`), la feuille du tableau de bord pour les styles | `<button type="button">` natif, `<a href>` pour une navigation |
| React | `<Button>` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | `<button>` natif (ADR 0013) ; une navigation passe par la prop `render`, qui reçoit le `<a>` ou le lien du routeur |

Le `ThemeData` de `webisport_design` habille déjà les trois boutons de Material en `radius-control` et `target-touch` ; il doit suivre cette Fiche pour le secondaire (filet `field-border` et libellé `text`, et non `colored-text`) et pour le libellé, en DM Sans demi-gras à `font-size-body-dense`, et non en Fjalla One (voir les conventions).
