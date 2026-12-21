---
nom: Couleur
statut: Spécifiée
resume: Les couleurs primitives du Socle (identité Webisport, encres, neutres, chrome de repli, états), le Thème de Club qu'elles accueillent, et les paires de contraste qu'elles tiennent.
---

# Couleur

## Rôle

La Couleur fixe toutes les valeurs brutes de couleur de Webisport : les deux couleurs de l'identité et leur variante foncée, deux encres, une rampe de neutres légèrement bleutés, le chrome de repli et les trois couleurs d'état avec leur lavis. Une Gamme n'en crée aucune : elle les choisit par des rôles (`background`, `surface`, `text`, `line`, `error`…), écrits dans la source des jetons avec leur usage, ce qu'il faut éviter et leurs paires de contraste.

Le **Thème de Club** n'est pas une valeur du Socle : un Club fixe deux couleurs, et la règle de dérivation (ADR 0004 et 0006, `packages/design/src/theme/`) en calcule le Thème résolu : `chrome` et `accent` en aplats exacts, leurs encres `on-chrome` et `on-accent`, et `colored-text`, le texte coloré dérivé du chrome. Un Club ne touche jamais aux neutres, aux états, au focus ni au désactivé. L'identité Webisport passe par la même règle : le bleu fait le chrome, le rouge l'accent.

Deux points de la règle de dérivation, où le conseil s'est divisé, ont été tranchés par Victor (#21) : une couleur est quasi blanche à partir d'un ton HCT de 90, sans borne de chroma (Gemini Neon en ajoutait une sous 20) ; et quand le chrome passe au repli, l'accent est celle des deux couleurs qui contraste le plus avec le chrome de repli, où il se pose en aplat, et non plus la plus foncée (proposition d'Opus). Ce second point change les rôles : la règle passe en version 2.

Le texte coloré tient 4,5:1 sur chaque fond clair où il se pose : `background` et `surface`, et depuis la version 3 de la règle les trois lavis `success-tint`, `warning-tint` et `error-tint`, où se pose le Lien d'un Avis des Outils (#55). Sous un chrome proche de l'erreur, il tombait à 4,11:1 sur le lavis d'erreur ; il s'assombrit désormais un peu plus, à sa teinte, plutôt que de faire d'un Lien sur un lavis une exception à `colored-text-role`.

Elle ne fixe pas : l'ombre dure ([Signatures](signatures.md)), le voile des dialogues ([Élévation](elevation.md)), ni les rôles de chaque Gamme, qui vivent dans `tokens/outils.tokens.json` et `tokens/publication.tokens.json`. Il n'y a pas de thème sombre en v1 (ADR 0005).

Les valeurs de l'identité sont celles de l'ADR 0002. Les autres ont été relevées dans les prototypes (`proto/direction-outils` au commit `2f78a3e`, noté O, et `proto/direction-publication` au commit `eef04fe`, noté P), puis tranchées par le conseil d'agents du ticket #18 (Opus 5.5, GPT 6.1 Sol, Gemini Neon) ; la colonne Provenance donne leur origine. Le désactivé, où le conseil s'est divisé, a été tranché par Victor (#21) : aucune valeur de cette Fiche ne reste « à arbitrer ».

## Règles

- **Règle** · Floor · lint `hardcoded-color` : une couleur passe par un rôle de la Gamme ; ni hex, ni `Color(0x…)`, ni `rgb()`, ni classe Tailwind hors du pont.
- **Règle** · Floor · test `contrast-pairs` : chaque rôle de couleur déclare ses paires de contraste ; une paire sous son seuil fait échouer la génération.
- **Règle** · Floor · lint `manual-role-override` : aucun rôle n'est surchargé à la main, ni `--ws-*` redéfini hors du bloc injecté depuis le Thème résolu.
- **Règle** · Floor · relecture `raw-club-color` : un Support d'un Club n'emploie que le Thème résolu, jamais une couleur saisie par le Club.
- **Règle** · Floor · lint `accent-as-error` : l'accent et le rouge `#DA1212` ne signalent jamais une erreur.
- **Règle** · Floor · relecture `meaning-by-color-alone` : une couleur d'état est toujours doublée d'une icône et d'un texte.
- **Règle** · Reflex · relecture : l'accent est rare (onglet actif, élément de menu actif, filet, bouton d'action principal) ; l'aplat de couleur vient du chrome.
- **Règle** · Reflex · relecture : le chrome et l'accent ne se posent jamais l'un sur l'autre en texte ; l'accent se pose sur le chrome en aplat, avec `on-accent` dedans.
- **Règle** · Floor · relecture `focus-ring` : le focus est l'anneau double `color.focus` et `color.focus-backing`, jamais une couleur du Thème.

## Échelle ou valeurs

### L'identité Webisport

Le bleu fait le chrome, le rouge un accent d'action rare. Le bleu nuit est la variante foncée du bleu (fonds des cartons vidéo, bloc d'ouverture de webisport.com), pas une troisième couleur.

<!-- jetons:debut couleur-identite -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.webisport.blue` | `#004aad` | le chrome des Supports à l'identité Webisport | ADR 0002 |
| `color.webisport.red` | `#da1212` | l'accent de l'identité Webisport ; jamais une erreur | ADR 0002 |
| `color.webisport.night` | `#0a286e` | les fonds foncés du Studio et de webisport.com | ADR 0002 |
| `color.webisport.light` | `#f4f8fb` | les fonds « Journal » et l'encre claire sur le bleu nuit | P:l.149 (`WS.clair`) |
<!-- jetons:fin -->

### Les encres

La règle de dérivation pose sur chaque aplat celle des deux encres qui contraste le plus. L'encre claire est le blanc pur de l'ADR 0002 (« le blanc y tient 8,1:1 et 5,2:1 ») : le `#fcfdfe` des prototypes perdait 0,15 de ratio sur chaque aplat. Le contrôle « ni noir ni blanc purs » de Katalyx n'est pas repris, et le noir pur reste l'encre de repli d'un aplat que ni l'une ni l'autre ne tient (règle de dérivation).

<!-- jetons:debut couleur-encres -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.ink.light` | `#ffffff` | l'encre sur un aplat foncé (chrome, accent foncé) | ADR 0002 ; conseil #18 |
| `color.ink.dark` | `#15191e` | le texte sur fond clair, l'encre sur un aplat clair | O:l.143, P:l.138 ; conseil #18 |
<!-- jetons:fin -->

### Les neutres

Des gris à la teinte voisine de 210°, comme le bleu de l'identité, du fond de la carte au texte secondaire.

<!-- jetons:debut couleur-neutres -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.neutral.0` | `#fcfdfe` | la carte, le panneau, le champ | O:l.158 (`card`) |
| `color.neutral.50` | `#f6f7f9` | le pied des E-mails du club | P:l.439 |
| `color.neutral.100` | `#eef1f4` | le fond de l'écran | O:l.158 (`surface`) |
| `color.neutral.200` | `#dde2e7` | le filet décoratif, le séparateur | O:l.158 (`line`) |
| `color.neutral.300` | `#b9c2cc` | le filet appuyé décoratif, l'en-tête de table ; jamais la seule limite d'un champ | O:l.158 (`lineStrong`) |
| `color.neutral.400` | `#aeb8c3` | la couleur de l'ombre dure | O:l.158 (`shadow`) |
| `color.neutral.500` | `#7a8796` | la bordure d'un champ ou d'un bouton à contour (3:1) | conseil #18 |
| `color.neutral.600` | `#56616e` | le texte secondaire | O:l.158 (`muted`) |
<!-- jetons:fin -->

### Le chrome de repli

Quand aucune des deux couleurs d'un Club ne tient le blanc à 4,5:1, le chrome prend ce neutre foncé (ADR 0004), et la Signature 3 tient sous tout Thème. L'accent est alors celle des deux couleurs qui contraste le plus avec lui (tranché par Victor, #21) : pour « Jaune et ciel », le jaune (11,25:1) plutôt que le ciel (7,37:1).

<!-- jetons:debut couleur-repli -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.fallback-chrome` | `#1d2530` | le chrome d'un Thème sans couleur foncée | O:l.163, P:l.148 (`CHROME_NEUTRE`) |
<!-- jetons:fin -->

### Le focus

Un anneau double, fixe, jamais pris au Thème du Club (ADR 0009) : l'anneau `color.focus` de 2 px, décalé de 2 px, et dans ce décalage le contre-anneau `color.focus-backing`. Aucune couleur unique ne tient 3:1 à la fois sur les fonds clairs et sur tous les chromes ; les deux encres, à 17,65:1 l'une de l'autre, en tiennent au moins 4,20:1 sur n'importe quelle couleur (conseil #18).

<!-- jetons:debut couleur-focus -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.focus` | `#15191e` | l'anneau de focus | ADR 0009 ; conseil #18 |
| `color.focus-backing` | `#ffffff` | le contre-anneau, dans le décalage | ADR 0009 ; conseil #18 |
<!-- jetons:fin -->

### Les couleurs d'état

Fixes, communes aux deux Gammes, jamais prises au Thème du Club. Chacune a un lavis, le fond d'un Statut ou d'un Avis, mélange de l'état et de la carte à 13 % (O:l.190). L'attention est assombrie par rapport au prototype (5,30:1 sur son lavis au lieu de 4,57:1). L'erreur, framboise foncé à 0° de teinte HCT, s'écarte de 26,3° du rouge `#da1212` et de 23,5° du rouge de la Démo foot (récit 42) ; la règle de dérivation avertit un Club dont une couleur est à moins de 20° de sa teinte. Il n'y a pas de couleur d'information en v1 : un Avis d'information est neutre (lavis `color.neutral.100`, icône et texte), pour ne pas se confondre avec le chrome bleu de nombreux Thèmes.

<!-- jetons:debut couleur-etats -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.success` | `#136f45` | succès, présence, paiement reçu | O:l.158-161 |
| `color.success-tint` | `#deebe6` | le lavis du succès | O:l.190 |
| `color.warning` | `#8a4f00` | attention, en attente | O:l.158-161, assombri ; conseil #18 |
| `color.warning-tint` | `#ede6dd` | le lavis de l'attention | O:l.190 ; conseil #18 |
| `color.error` | `#ad2762` | erreur, refus, absence | conseil #18 |
| `color.error-tint` | `#f2e1ea` | le lavis de l'erreur | O:l.190 ; conseil #18 |
<!-- jetons:fin -->

### Le désactivé

Pas d'opacité globale, l'aplat retiré, un fond neutre clair et un motif qui distingue l'état sans la couleur (WCAG 1.4.1), même si un composant inactif est exempt de contraste (WCAG 1.4.3). Le conseil s'accordait sur ce principe et s'est divisé sur les valeurs, tranchées par Victor (#21) :

| Texte | Fond | Motif |
|---|---|---|
| `color.neutral.600` | `color.neutral.100` | bordure tiretée de 1 px, `color.neutral.500` |

## Accessibilité

**Critères RGAA** (4.1.2) : 3.1 (information par la couleur seule), 3.2 (contraste du texte), 3.3 (contraste des composants et éléments graphiques).

Les seuils : 4,5:1 pour un texte, 3:1 pour un texte de 24 px ou de 18,5 px gras et pour un élément non textuel (WCAG 1.4.3 et 1.4.11) ; un logotype, l'Écusson compris, et un composant inactif en sont exempts. Les paires des rôles de Gamme et du Thème résolu sont contrôlées par la chaîne, sur les hex émis de chaque Thème de référence ; celles-ci sont mesurées sur les primitifs.

<!-- jetons:debut couleur-contrastes -->
| Jeton | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|
| `color.ink.dark` | `color.neutral.0` | 4,5:1 | 17,33:1 | oui |
| `color.ink.dark` | `color.neutral.100` | 4,5:1 | 15,57:1 | oui |
| `color.neutral.600` | `color.neutral.0` | 4,5:1 | 6,19:1 | oui |
| `color.neutral.600` | `color.neutral.100` | 4,5:1 | 5,56:1 | oui |
| `color.neutral.600` | `color.neutral.50` | 4,5:1 | 5,88:1 | oui |
| `color.ink.light` | `color.webisport.blue` | 4,5:1 | 8,13:1 | oui |
| `color.ink.light` | `color.webisport.red` | 4,5:1 | 5,15:1 | oui |
| `color.ink.light` | `color.webisport.night` | 4,5:1 | 13,62:1 | oui |
| `color.ink.light` | `color.fallback-chrome` | 4,5:1 | 15,44:1 | oui |
| `color.success` | `color.success-tint` | 4,5:1 | 5,05:1 | oui |
| `color.warning` | `color.warning-tint` | 4,5:1 | 5,30:1 | oui |
| `color.error` | `color.error-tint` | 4,5:1 | 5,15:1 | oui |
| `color.error` | `color.neutral.100` | 4,5:1 | 5,71:1 | oui |
| `color.neutral.500` | `color.neutral.0` | 3:1 | 3,59:1 | oui |
| `color.neutral.500` | `color.neutral.100` | 3:1 | 3,23:1 | oui |
| `color.focus` | `color.neutral.100` | 3:1 | 15,57:1 | oui |
| `color.focus-backing` | `color.fallback-chrome` | 3:1 | 15,44:1 | oui |
| `color.neutral.300` | `color.neutral.0` | 3:1 | 1,76:1 | non |
| `color.neutral.200` | `color.neutral.0` | 3:1 | 1,28:1 | non |
<!-- jetons:fin -->

Échecs connus : le filet appuyé et le filet décoratif ne tiennent pas 3:1. Ils ne sont donc jamais la seule limite d'un champ ou d'un bouton, qui prend `color.neutral.500` (rôle `field-border`). Le contre-anneau de focus tient sur chaque chrome par construction : tout chrome tient le blanc à 4,5:1 (ADR 0004).

## À faire / À éviter

- **À faire** · Floor · test `contrast-pairs` : déclarer la paire de contraste de tout nouveau rôle, aplats compris, avant de l'employer.
- **À éviter** · Floor · lint `hardcoded-color` : recopier un hex du Thème d'un Club ou du Socle dans un Support.
- **À faire** · Floor · relecture `meaning-by-color-alone` : afficher « Absent » avec l'icône d'erreur et son libellé dans un Statut.
- **À éviter** · Floor · lint `accent-as-error` : colorer un message d'erreur à l'accent du Thème.
- **À faire** · Reflex · relecture : poser l'onglet actif en aplat d'accent avec `on-accent`, sur le chrome.
- **À éviter** · Reflex · relecture : écrire un lien à l'accent sur fond clair ; il prend `colored-text`.

## Jetons

Les primitifs de cette Fiche vivent dans `tokens/socle.tokens.json` ; une Gamme les choisit par ses rôles (`background`, `surface`, `text`, `text-muted`, `line`, `line-strong`, `field-border`, `focus`, `focus-backing`, `shadow-color`, `success`, `success-tint`, `warning`, `warning-tint`, `error`, `error-tint`). Le Thème résolu ajoute `chrome`, `on-chrome`, `accent`, `on-accent` et `colored-text`.

- **Web** : variables `--ws-*` de `@webisport/design/outils.css` et `publication.css`, le pont Tailwind `@webisport/design/tailwind.css` ; les rôles du Thème sont injectés depuis le Thème résolu par le plugin.
- **Flutter** : constantes de `webisport_design` (`tokens.g.dart`), et le `ThemeData` construit depuis le Thème résolu.
- **E-mails du club** : la table `@webisport/design/email/valeurs.json`, en hex.
