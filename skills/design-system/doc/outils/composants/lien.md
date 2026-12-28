---
nom: Lien
statut: Spécifiée
identifiant: [Link]
plateformes: [flutter, php, react]
theme: [dérivé]
resume: Mène ailleurs (une fiche, un écran, un site web, un numéro à appeler), en texte dérivé du chrome, toujours souligné.
---

# Lien

## Usage

Le Lien mène ailleurs : à la fiche d'un Club, à un autre écran, à un site web, à une adresse e-mail ou à un numéro à appeler.<!-- provenance:debut --> Il est passé en P1 parce que le tableau de bord l'emploie et que Webigestion en a besoin dès « Ma journée » (#26).<!-- provenance:fin -->

- **Le nom d'une chose qui a sa fiche est un Lien** : le nom d'un Club dans « Ma journée », dans la Table ou dans une carte du suivi des Clubs ; le nom d'un Membre dans une liste.
- **Un Lien n'est pas un [Bouton](bouton.md).** Ce qui agit ici (enregistrer, ouvrir une Fenêtre, marquer comme faite) est un Bouton, même s'il a l'allure d'un texte : c'est alors un Bouton discret. Ce qui mène ailleurs est un Lien (`button-or-link`). Trois navigations seulement prennent l'allure d'un Bouton, rendu alors sur un `<a href>` : l'ouverture de la page où une action commence (« Ajouter un licencié ») et, dans l'app, « Voir plus » sur la ligne d'un [Titre de section](titre-de-section.md) et les [liens d'un partenaire](bouton.md#les-liens-dun-partenaire-dans-lapp).
- **Une entrée de navigation** de la Barre latérale ou un onglet ne sont pas des Liens de cette Fiche : ils ont la leur ([Barre latérale](barre-laterale.md), [Onglets](onglets.md)).

## Anatomie

1. **Élément** : un `<a href>` natif, avec une vraie adresse.
2. **Texte** : le nom de la destination, en `colored-text`, dans la police et la taille du texte qui le porte.
3. **Soulignement** : un trait sous le texte, de la couleur du texte (voir Variantes).
4. **Icône** (facultative) : une icône Material Symbols Rounded de la hauteur du texte, décorative : en tête pour dire la nature d'un lien (`call`, `mail`), en queue pour un lien qui ouvre un nouvel onglet (`open_in_new`), à `space-4` du texte.

## Variantes

| Variante | Rendu | Emploi |
|---|---|---|
| **dans le texte** | `colored-text`, souligné au repos comme au survol, à la graisse du texte | un lien dans une phrase, une aide, un Avis |
| **isolé** | `colored-text`, `font-weight-semibold`, toujours souligné (Repères de clic, arbitrage de Victor, [#45](https://github.com/WebisportOrg/webisport-design/issues/45) ; seul sur sa ligne, un nom en `colored-text` se confondait avec du texte) | un lien seul sur sa ligne : le nom d'un Club dans une liste, le lien de retour de l'En-tête de page, un numéro de téléphone ou une adresse e-mail dans une fiche |
| **sur le chrome** | `on-chrome`, toujours souligné | un lien posé sur le chrome (pied de la Barre latérale, barre haute) ; jamais `colored-text`, qui ne tient pas sur le chrome |

<!-- exemple lien:dans-le-texte -->

<!-- exemple lien:isole -->

<!-- exemple lien:sur-le-chrome -->

Un Lien posé sur un nom en Fjalla One (le nom d'un Club en tête de sa carte) garde Fjalla One, ses capitales par le style et sa graisse unique ; il ne prend que la couleur et le soulignement de sa variante. Un Lien posé dans un [Avis](avis.md) est sur `surface`, comme dans toute Carte.

<!-- exemple lien:nom-en-titre -->

Un Lien n'a pas de couleur de lien visité (arbitrage de Victor, #24 ; dans un outil, on revient chaque jour aux mêmes fiches, et une seconde couleur dirait moins que le Statut ou la date de la ligne). Il n'a pas non plus de flèche, ni tapée dans le texte (`template-arrow`), ni en icône, à une exception : le lien de retour de l'[En-tête de page](en-tete-de-page.md), que précède l'icône `arrow_back`, décorative (arbitrage de Victor, #31 ; une convention attendue pour remonter d'un niveau).

## États

| État | Dans le texte | Isolé | Sur le chrome |
|---|---|---|---|
| Repos | `colored-text`, souligné | `colored-text`, demi-gras, souligné | `on-chrome`, souligné |
| Survol | inchangé | inchangé | inchangé |
| Appui | comme le survol | comme le survol | comme le survol |
| Focus | anneau `focus` et contre-anneau `focus-backing` autour du texte, instantané ; sur plusieurs lignes, l'anneau entoure chaque morceau | idem | idem |

<!-- exemple lien:etats -->

<!-- exemple lien:focus-sur-le-chrome -->

Un Lien n'a pas d'état désactivé : une destination qui n'existe pas encore s'écrit en texte, sans lien. Un Lien n'a pas d'état de chargement : la page ou l'écran qu'il ouvre montre le sien.

## Comportement

- **Entrée** suit le lien (natif) ; Espace fait défiler la page, comme partout sur le web.
- **Même onglet** par défaut. Un nouvel onglet seulement pour un site web extérieur ou un document (la Demo, le site web d'un Club) : `target="_blank"`, `rel="noopener"`, l'icône `open_in_new` en queue et « (nouvel onglet) » dans le nom accessible. Ctrl ou Cmd et un clic ouvrent un nouvel onglet sur tout Lien, parce qu'il a une vraie adresse.
- **Téléphone et e-mail** : `tel:` et `mailto:`, avec l'icône `call` ou `mail` en tête ; le texte montre le numéro ou l'adresse, le nom accessible dit l'action quand le texte ne la dit pas.
- **Pointeur** : un Lien isolé occupe au moins `target-pointer` (24 px) de haut, par son interligne ou une marge ; un Lien dans le texte suit la ligne, exempté du critère de cible (WCAG 2.5.8, exception « en ligne »).
- **Toucher** : dans l'app, un Lien isolé a une cible d'au moins `target-touch` (48 dp) ; un lien dans un texte long de l'app reste rare.
- **Dans l'app** : un Lien vers un écran de l'app navigue dans l'app ; un Lien vers un site web ouvre le navigateur du système.
- **Mouvement** : le soulignement paraît sans transition.

<!-- exemple lien:nouvel-onglet -->

## Rédaction

- **Règle** · Reflex · relecture : le texte du Lien nomme sa destination (« V.B.C. Briancelle », « Voir la convocation du samedi »), jamais « Cliquez ici », « ici » ni « En savoir plus » seuls.
- **Règle** · Reflex · relecture `template-arrow` : aucune flèche collée au texte (« Voir la fiche → »).
- **Règle** · Reflex · relecture : un Lien qui ouvre un nouvel onglet le dit dans son nom accessible, « (nouvel onglet) ».
- **Règle** · Floor · lint `french-typography` : un numéro de téléphone s'écrit par paires séparées d'espaces insécables U+00A0 (« 06 00 00 00 41 »).
- **Règle** · Reflex · lint `email-spelling` : « Écrire un e-mail à Nadia Ferrand », jamais « Envoyer un mail ».

## Accessibilité

**Critères RGAA** (4.1.2) : 3.2, 6.1, 6.2, 7.1, 10.6, 10.7, 13.2 ; pour la cible, le critère 2.5.8 de WCAG 2.2.

- **Rôle et nom** : `link` natif du `<a href>`, nommé par son texte ; deux Liens de même texte mènent au même endroit (RGAA 6.1). Un Lien dont le texte ne suffit pas hors contexte (un numéro dans une ligne) prend un nom complet par `aria-label` qui commence par son texte visible (« 06 00 00 00 41, appeler Nadia Ferrand »), WCAG 2.5.3.
- **Distinction** : dans une phrase, `colored-text` ne tient pas 3:1 contre `text` (voir le tableau) : le soulignement est donc obligatoire, et il est le motif qui distingue le Lien sans la couleur (WCAG 1.4.1, RGAA 10.6). Le Lien isolé est souligné lui aussi, au repos : c'est un des Repères de clic des Outils (`click-cue`), pour que ce qui se clique se voie sans le deviner.
- **Icônes** : décoratives (`aria-hidden="true"`) ; l'ouverture d'un nouvel onglet est dite dans le nom, pas par la seule icône. Sur le web, ce nom est un seul texte masqué visuellement (« Demo du FC Exemple (nouvel onglet) »), et le texte visible est masqué aux technologies d'assistance (`aria-hidden="true"`) : un suffixe masqué « (nouvel onglet) » posé après le texte visible peut être lu avec une espace de trop (`composed-accessible-name`, Fondation [Accessibilité](../../socle/fondations/accessibilite.md)). Un Lien dans une phrase qui ouvre un nouvel onglet suit la même technique.
- **Jamais un faux lien** : ni `<a href="#">` qui lance une action, ni `<span>` cliquable ; le premier est un Bouton, le second n'est atteint ni au clavier ni par le lecteur d'écran.
- **Flutter** : `Semantics(link: true)` sur le Lien isolé ; le `Link` de `url_launcher` sur le web.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | atteint le Lien, ou le quitte |
| Entrée | suit le lien |

<!-- jetons:debut lien-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `colored-text` | repos, sur la carte | `surface` | 4,5:1 | 7,98:1 | oui |
| `colored-text` | repos, sur le fond | `background` | 4,5:1 | 7,17:1 | oui |
| `on-chrome` | sur le chrome | `chrome` | 4,5:1 | 8,13:1 | oui |
| `colored-text` | dans le texte, contre le texte voisin | `text` | 3:1 | 2,17:1 | non |
| `focus` | focus, sur la carte | `surface` | 3:1 | 17,33:1 | oui |
| `focus-backing` | focus, sur le chrome | `chrome` | 3:1 | 8,13:1 | oui |
<!-- jetons:fin -->

Échec connu : `colored-text` ne se distingue pas de `text` à 3:1, sous le Thème Webisport comme sous les autres (les deux sont foncés). Le soulignement d'un Lien n'est donc jamais retiré, dans le texte comme isolé. Sous le Thème d'un Club, `colored-text` sur `surface`, `background` et les cinq Lavis des sujets, et `on-chrome` sur `chrome`, sont des paires déclarées de la source, vérifiées sur chaque Thème de référence (`contrast-pairs`). Le passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Floor · relecture `colored-text-role` : le nom d'un Club en `colored-text`, jamais à l'accent.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : un Lien dans une phrase qu'on ne reconnaît qu'à sa couleur, sans soulignement.
- **À éviter** · Reflex · relecture `click-cue` : un Lien isolé sans soulignement au repos, comme le nom d'un Club dans une Table qui ne se souligne qu'au survol.
- **À faire** · Reflex · relecture : un `<a href>` avec une vraie adresse, que Ctrl et un clic ouvrent dans un nouvel onglet.
- **À éviter** · Reflex · relecture : un `<a href="#">` qui lance une action, comme « Voir le groupe » de `groups.js` ; c'est un Bouton, ou un Lien vers la fiche du groupe.
- **À éviter** · Reflex · relecture : un nouvel onglet pour une fiche de l'outil ; il se réserve aux sites web extérieurs et aux documents.

## Jetons consommés

<!-- jetons:debut lien-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `colored-text` | `#004aad` | le texte et le soulignement sur fond clair |
| `on-chrome` | `#ffffff` | le texte et le soulignement sur le chrome |
| `font-weight-semibold` | 600 | le Lien isolé en DM Sans |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
| `focus-width` | 2 px | l'épaisseur de l'anneau |
| `focus-offset` | 2 px | le décalage de l'anneau |
| `space-4` | 4 px | l'écart entre l'icône et le texte |
| `target-pointer` | 24 px | la cible minimale du Lien isolé sur le web |
| `target-touch` | 48 px | la cible du Lien isolé dans l'app |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| Flutter | `WSLink` | le code partagé des Applications (`webisport/lib/core/widgets/`) ; `webisport_design` ne livre aucun widget, seulement le `ThemeData` (ADR 0011) | une zone cliquable sous `Semantics(link: true)` pour le Lien isolé, un `TextSpan` à `recognizer` dans un `Text.rich` pour le lien dans le texte ; le `Link` de `url_launcher` pour une adresse web |
| PHP | `.ws-link`, avec `--standalone`, `--on-chrome` | le plugin : la feuille du tableau de bord ; aucun rendu PHP propre, le Lien est un `<a>` qui porte la classe | `<a href>` natif |
| React | `<Link>` | Webigestion (le paquet ne livre aucun Composant React, ADR 0011) | `<a href>` natif (ADR 0013), ou le lien du routeur de Webigestion, qui rend un `<a href>` ; aucune primitive de Base UI |

## Migration

Le Lien remplace `.webisport-link`, les liens stylés à la main du tableau de bord et `textButtonLinkStype` quand il mène ailleurs.
