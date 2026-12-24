---
nom: Interrupteur
statut: Spécifiée
identifiant: [Switch]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: Active ou désactive un réglage qui prend effet tout de suite, sans bouton d'envoi ; actif, son rail prend le texte dérivé du chrome.
---

# Interrupteur

## Usage

L'Interrupteur active ou désactive un réglage qui prend effet dès qu'on le touche : recevoir les rappels de convocation, publier une page, ouvrir les inscriptions.

- **Une option qui part avec un formulaire**, à l'envoi, est une [Case à cocher](case-a-cocher.md) : un Interrupteur dans un formulaire laisse croire que le réglage est déjà pris.
- **Une réponse Oui ou Non** à une question est un [Choix unique](choix-unique.md).
- **Une action** (« Archiver ») est un [Bouton](bouton.md), même si elle se défait.
- **Un filtre** qui s'active est une Puce de filtre ou une Carte de chiffres choisie, pas un Interrupteur.

## Anatomie

1. **Libellé** : avant l'Interrupteur, sur la même ligne, en `text`, à la taille du corps de l'écran ; il nomme le réglage, et ne change pas avec l'état.
2. **Rail** : une pilule au rayon `radius-full`, de 40 × 24 px sur le web et de 52 × 32 dp dans l'app (arbitrage de Victor, #24 ; 24 px tiennent la cible pointeur par le dessin ; 52 × 32 dp sont les mesures de Material 3, que le `Switch` de Flutter dessine déjà).
3. **Bouton du rail** : un rond au rayon `radius-full`, de 16 px sur le web et de 24 dp dans l'app, à `space-4` du bord du rail ; à gauche inactif, à droite actif.
4. **Icône du bouton** (app) : actif, l'icône `check` en `colored-text` dans le bouton.
5. **Aide** et **erreur** : sous le libellé, comme celles du [Champ](champ.md).

La ligne entière (libellé et rail) est la cible : au moins `target-pointer` (24 px) sur le web, `target-touch` (48 dp) dans l'app. Dans une liste de réglages, le rail s'aligne au bout de la ligne, à droite, et les lignes se séparent d'un filet `line`.

## Variantes

L'Interrupteur n'a pas de variante. Il se pose seul (un réglage en tête de page) ou en liste de réglages, une ligne par réglage.

<!-- exemple interrupteur:reglages -->

<!-- exemple interrupteur:seul -->

## États

| État | Rail | Bouton | Libellé |
|---|---|---|---|
| Inactif | `surface`, filet de 1 px `field-border` | `text-muted`, à gauche | `text` |
| Actif | plein de `colored-text` | `surface`, à droite (avec `check` dans l'app) | `text` |
| Survol | le filet passe à `text` (inactif) | inchangé | inchangé |
| Focus | anneau `focus` et contre-anneau `focus-backing` autour du rail, instantané | inchangé | inchangé |
| Enregistrement | inchangé, `aria-busy="true"` ; un second changement attend la réponse | inchangé | inchangé |
| Erreur | l'Interrupteur revient à l'état d'avant ; le message d'erreur se pose sous le libellé, avec son icône | inchangé | inchangé |
| Désactivé | fond `background`, bordure tiretée de 1 px `field-border` | `text-muted` | `text-muted` ; `disabled` natif |

<!-- exemple interrupteur:etats -->

L'état se distingue sans la couleur : le bouton change de côté, et le rail passe du vide au plein.

## Comportement

- **Effet immédiat** : basculer l'Interrupteur enregistre le réglage, sans bouton d'envoi. Le rail bascule tout de suite, puis l'enregistrement part ; si le serveur refuse, l'Interrupteur revient à l'état d'avant et l'erreur dit pourquoi et quoi faire. Aucune [Annonce](annonce.md) « Enregistré » ne paraît avant la réponse du serveur (`fake-success`) ; la position du rail suffit au succès.
- **Espace** bascule (natif sur une case) ; Entrée aussi sur le web, comme le veut le motif `switch` de l'APG. Un clic ou un toucher sur le libellé bascule aussi.
- **Réglage lourd** : un réglage qui touche d'autres personnes (fermer les inscriptions à tous les Parents) passe par une [Confirmation](confirmation.md) avant de basculer ; l'Interrupteur ne bascule qu'après l'accord.
- **Mouvement** : le bouton glisse d'un bord à l'autre en `duration-fast`, `easing-enter` ; sous le mouvement réduit, il change de côté sans glisser.
- **Toucher** : dans l'app, toute la ligne bascule, d'au moins 48 dp de haut.

<!-- exemple interrupteur:refus -->

<!-- exemple interrupteur:app -->

## Rédaction

- **Règle** · Reflex · relecture : le libellé nomme le réglage à l'état actif, au présent ou à l'infinitif (« Envoyer les rappels de convocation »), jamais une négation (« Ne plus envoyer »).
- **Règle** · Reflex · relecture : le libellé ne change pas avec l'état, et ne dit ni « Activé » ni « Désactivé » : le rôle `switch` le dit au lecteur d'écran, la position le dit à l'œil.
- **Règle** · Reflex · relecture `error-message` : l'erreur dit ce qui n'a pas été enregistré, puis quoi faire (« Le rappel n'a pas été activé : la connexion a échoué. Réessayez. »).
- **Règle** · Reflex · relecture : l'aide dit ce que le réglage change, et pour qui (« Les Parents reçoivent un rappel la veille de l'entraînement. »).

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1, 3.3, 7.1, 7.3, 7.5, 10.7, 11.1, 11.2 ; pour la cible, le critère 2.5.8 de WCAG 2.2.

- **Rôle et nom** : un `<input type="checkbox" role="switch">` natif, nommé par son `<label>` ; `checked` dit l'état, que le lecteur d'écran lit « activé » ou « désactivé ». Dans Flutter, `Switch` dans une ligne qui fusionne le libellé et le rail (`MergeSemantics`, ou `SwitchListTile`).
- **Description** : aide et erreur par `aria-describedby`.
- **Résultat** : l'erreur d'enregistrement se pose dans une zone `role="status"` liée au réglage, pour être annoncée sans déplacer le focus (WCAG 4.1.3) ; le focus reste sur l'Interrupteur.
- **Icône du bouton** : décorative.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | atteint l'Interrupteur, ou le quitte |
| Espace, Entrée | bascule le réglage |

<!-- jetons:debut interrupteur-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | libellé | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | libellé, sur le fond | `background` | 4,5:1 | 15,57:1 | oui |
| `field-border` | inactif, filet du rail | `surface` | 3:1 | 3,59:1 | oui |
| `field-border` | inactif, filet du rail sur le fond | `background` | 3:1 | 3,23:1 | oui |
| `text-muted` | inactif, bouton | `surface` | 3:1 | 6,19:1 | oui |
| `colored-text` | actif, rail | `surface` | 3:1 | 7,98:1 | oui |
| `colored-text` | actif, rail sur le fond | `background` | 3:1 | 7,17:1 | oui |
| `surface` | actif, bouton | `colored-text` | 3:1 | 7,98:1 | oui |
| `colored-text` | actif, icône du bouton | `surface` | 3:1 | 7,98:1 | oui |
| `error` | erreur | `surface` | 4,5:1 | 8,11:1 | oui |
| `text-muted` | désactivé | `background` | 4,5:1 | 5,56:1 | oui |
| `field-border` | désactivé, bordure tiretée | `background` | 3:1 | 3,23:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `colored-text` sur `surface` et `background` est une paire déclarée de la source, à 4,5:1, vérifiée sur chaque Thème de référence (`contrast-pairs`). Le passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : un Interrupteur pour un réglage enregistré dès qu'on le bascule.
- **À éviter** · Reflex · relecture : un Interrupteur dans un formulaire qui a un Bouton « Enregistrer » ; c'est une Case à cocher.
- **À faire** · Floor · relecture `reduced-motion-ignored` : couper le glissement du bouton sous le mouvement réduit.
- **À éviter** · Floor · relecture `fake-success` : une Annonce « Réglage enregistré » avant la réponse du serveur.
- **À éviter** · Floor · relecture `colored-text-role` : un rail actif à l'accent du Club, ou vert comme un succès.

## Jetons consommés

<!-- jetons:debut interrupteur-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le rail inactif ; le bouton actif |
| `background` | `#eef1f4` | le rail désactivé |
| `field-border` | `#7a8796` | le filet du rail inactif ; la bordure tiretée du désactivé |
| `colored-text` | `#004aad` | le rail actif ; l'icône du bouton dans l'app |
| `text` | `#15191e` | le libellé ; le filet au survol |
| `text-muted` | `#56616e` | le bouton inactif ; le désactivé |
| `line` | `#dde2e7` | le filet entre deux lignes d'une liste de réglages |
| `error` | `#96184f` | le message d'erreur |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
| `font-text` | `"DM Sans", sans-serif` | le libellé |
| `font-size-body-dense` | 14 px | le libellé sur le web |
| `line-height-body-dense` | 20 px | le libellé sur le web |
| `font-size-body` | 16 px | le libellé dans l'app |
| `line-height-body` | 24 px | le libellé dans l'app |
| `radius-full` | 9999 px | le rail et son bouton |
| `space-4` | 4 px | l'écart entre le bouton et le bord du rail |
| `space-16` | 16 px | l'écart entre le libellé et le rail |
| `duration-fast` | 100 ms | le glissement du bouton |
| `easing-enter` | `cubic-bezier(0.2, 0, 0, 1)` | la courbe du glissement |
| `target-pointer` | 24 px | la cible minimale sur le web |
| `target-touch` | 48 px | la cible dans l'app |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| Flutter | `WSSwitch` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget, seulement le `ThemeData` (ADR 0011) | `Switch` (avec `thumbIcon`) ou `SwitchListTile`, habillés par le `ThemeData` |
| PHP | `.ws-switch` | le plugin : le rendu dans `include/dashboard/components/`, la feuille du tableau de bord pour les styles | `<input type="checkbox" role="switch">` natif et son `<label>` |
| React | `<Switch>` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | `<input type="checkbox" role="switch">` natif (ADR 0013) ; le `Switch` de Base UI n'entre pas, puisque le natif suffit |

## Migration

L'Interrupteur remplace `.webisport-switch-*` du tableau de bord et ses six copies (`pr-toggle-*`, `club-emails-switch`…), et les `Switch` et `SwitchListTile` bruts de l'app. Les six copies du tableau de bord, de tailles et de couleurs différentes, se ramènent à lui.
