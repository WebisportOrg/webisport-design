---
nom: Couleur
statut: Brouillon
resume: Les couleurs primitives du Socle (identité Webisport, encres, neutres, chrome de repli, états), le Thème de Club qu'elles accueillent, et les paires de contraste qu'elles tiennent.
---

# Couleur

## Rôle

La Couleur fixe toutes les valeurs brutes de couleur de Webisport : les deux couleurs de l'identité et leur variante foncée, deux encres, une rampe de neutres légèrement bleutés, le chrome de repli et les trois couleurs d'état avec leur lavis. Une Gamme n'en crée aucune : elle les choisit par des rôles (`background`, `surface`, `text`, `line`, `error`…), écrits dans la source des jetons avec leur usage, ce qu'il faut éviter et leurs paires de contraste.

Le **Thème de Club** n'est pas une valeur du Socle : un Club fixe deux couleurs, et la règle de dérivation (ADR 0004 et 0006, `packages/design/src/theme/`) en calcule le Thème résolu : `chrome` et `accent` en aplats exacts, leurs encres `on-chrome` et `on-accent`, et `colored-text`, le texte coloré dérivé du chrome. Un Club ne touche jamais aux neutres, aux états, au focus ni au désactivé. L'identité Webisport passe par la même règle : le bleu fait le chrome, le rouge l'accent.

Elle ne fixe pas : l'ombre dure ([Signatures](signatures.md)), le voile des dialogues (Élévation, second lot), ni les rôles de chaque Gamme, qui vivent dans `tokens/outils.tokens.json` et `tokens/publication.tokens.json`. Il n'y a pas de thème sombre en v1 (ADR 0005).

Les valeurs de l'identité sont celles de l'ADR 0002. Les autres sont des **propositions** relevées dans les prototypes (`proto/direction-outils` au commit `2f78a3e`, noté O, et `proto/direction-publication` au commit `eef04fe`, noté P), marquées « à arbitrer » dans la source jusqu'à l'arbitrage du conseil (ticket #18).

## Règles

- **Règle** · Floor · lint `hardcoded-color` : une couleur passe par un rôle de la Gamme ; ni hex, ni `Color(0x…)`, ni `rgb()`, ni classe Tailwind hors du pont.
- **Règle** · Floor · test `contrast-pairs` : chaque rôle de couleur déclare ses paires de contraste ; une paire sous son seuil fait échouer la génération.
- **Règle** · Floor · lint `manual-role-override` : aucun rôle n'est surchargé à la main, ni `--ws-*` redéfini hors du bloc injecté depuis le Thème résolu.
- **Règle** · Floor · relecture `raw-club-color` : un Support d'un Club n'emploie que le Thème résolu, jamais une couleur saisie par le Club.
- **Règle** · Floor · lint `accent-as-error` : l'accent et le rouge `#DA1212` ne signalent jamais une erreur.
- **Règle** · Floor · relecture `meaning-by-color-alone` : une couleur d'état est toujours doublée d'une icône et d'un texte.
- **Règle** · Reflex · relecture : l'accent est rare (onglet actif, élément de menu actif, filet, bouton d'action principal) ; l'aplat de couleur vient du chrome.
- **Règle** · Reflex · relecture : le chrome et l'accent ne se posent jamais l'un sur l'autre en texte ; l'accent se pose sur le chrome en aplat, avec `on-accent` dedans.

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

La règle de dérivation pose sur chaque aplat celle des deux encres qui contraste le plus. L'ADR 0002 cite le blanc pur (« le blanc y tient 8,1:1 et 5,2:1 ») ; les prototypes emploient `#fcfdfe`.

<!-- jetons:debut couleur-encres -->
| Jeton | Valeur | Emploi | Provenance | Autre option |
|---|---|---|---|---|
| `color.ink.light` | `#ffffff` | l'encre sur un aplat foncé (chrome, accent foncé) | ADR 0002 | `#fcfdfe` (O:l.143, P:l.138) |
| `color.ink.dark` | `#15191e` | le texte sur fond clair, l'encre sur un aplat clair | O:l.143, P:l.138 | — |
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
| `color.neutral.300` | `#b9c2cc` | le filet appuyé, l'en-tête de table | O:l.158 (`lineStrong`) |
| `color.neutral.400` | `#aeb8c3` | la couleur de l'ombre dure | O:l.158 (`shadow`) |
| `color.neutral.600` | `#56616e` | le texte secondaire | O:l.158 (`muted`) |
<!-- jetons:fin -->

### Le chrome de repli

Quand aucune des deux couleurs d'un Club ne tient le blanc à 4,5:1, le chrome prend ce neutre foncé (ADR 0004), et la Signature 3 tient sous tout Thème.

<!-- jetons:debut couleur-repli -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.fallback-chrome` | `#1d2530` | le chrome d'un Thème sans couleur foncée | O:l.163, P:l.148 (`CHROME_NEUTRE`) |
<!-- jetons:fin -->

### Les couleurs d'état

Fixes, communes aux deux Gammes, jamais prises au Thème du Club. Chacune a un lavis, le fond d'un Statut ou d'un Avis, mélange de l'état et de la carte à 13 % (O:l.190). L'erreur s'écarte du rouge `#da1212` et des rouges des Clubs (récit 42) ; la règle de dérivation avertit un Club dont une couleur a une teinte proche de la sienne.

<!-- jetons:debut couleur-etats -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `color.success` | `#136f45` | succès, présence, paiement reçu | O:l.158-161 |
| `color.success-tint` | `#deebe6` | le lavis du succès | O:l.190 |
| `color.warning` | `#975a06` | attention, en attente | O:l.158-161 |
| `color.warning-tint` | `#efe8de` | le lavis de l'attention | O:l.190 |
| `color.error` | `#b01048` | erreur, refus, absence | O:l.158-161 |
| `color.error-tint` | `#f2dee6` | le lavis de l'erreur | O:l.190 |
<!-- jetons:fin -->

### Valeurs sans jeton

Aucun prototype ne fixe le **focus**, le **désactivé** ni une couleur **d'information** : la source n'en porte pas encore. Le focus est un rôle fixe du Socle (ADR 0009), qui doit tenir 3:1 sur la carte, le fond, le chrome et l'accent de tout Thème ; le désactivé est exempt de contraste (WCAG 1.4.3) mais se distingue par un motif autre que la couleur (WCAG 1.4.1). Le conseil d'agents les propose ; voir la Planche « Focus et désactivé ».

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
| `color.warning` | `color.warning-tint` | 4,5:1 | 4,56:1 | oui |
| `color.error` | `color.error-tint` | 4,5:1 | 5,43:1 | oui |
| `color.error` | `color.neutral.100` | 4,5:1 | 6,14:1 | oui |
| `color.neutral.300` | `color.neutral.0` | 3:1 | 1,76:1 | non |
| `color.neutral.200` | `color.neutral.0` | 3:1 | 1,28:1 | non |
<!-- jetons:fin -->

Échecs connus : le filet appuyé et le filet décoratif ne tiennent pas 3:1. Ils ne sont donc jamais la seule limite d'un champ ou d'un bouton : un champ se lit par son libellé et son fond, ou prend une bordure qui tient 3:1 (valeur à arbitrer). L'attention tient 4,57:1 sur son lavis, avec une marge faible.

## À faire / À éviter

- **À faire** · Floor · test `contrast-pairs` : déclarer la paire de contraste de tout nouveau rôle, aplats compris, avant de l'employer.
- **À éviter** · Floor · lint `hardcoded-color` : recopier un hex du Thème d'un Club ou du Socle dans un Support.
- **À faire** · Floor · relecture `meaning-by-color-alone` : afficher « Absent » avec l'icône d'erreur et son libellé dans un Statut.
- **À éviter** · Floor · lint `accent-as-error` : colorer un message d'erreur à l'accent du Thème.
- **À faire** · Reflex · relecture : poser l'onglet actif en aplat d'accent avec `on-accent`, sur le chrome.
- **À éviter** · Reflex · relecture : écrire un lien à l'accent sur fond clair ; il prend `colored-text`.

## Jetons

Les primitifs de cette Fiche vivent dans `tokens/socle.tokens.json` ; une Gamme les choisit par ses rôles (`background`, `surface`, `text`, `text-muted`, `line`, `line-strong`, `shadow-color`, `success`, `success-tint`, `warning`, `warning-tint`, `error`, `error-tint`). Le Thème résolu ajoute `chrome`, `on-chrome`, `accent`, `on-accent` et `colored-text`.

- **Web** : variables `--ws-*` de `@webisport/design/outils.css` et `publication.css`, le pont Tailwind `@webisport/design/tailwind.css` ; les rôles du Thème sont injectés depuis le Thème résolu par le plugin.
- **Flutter** : constantes de `webisport_design` (`tokens.g.dart`), et le `ThemeData` construit depuis le Thème résolu.
- **E-mails du club** : la table `@webisport/design/email/valeurs.json`, en hex.
