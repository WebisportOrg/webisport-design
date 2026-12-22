---
nom: État vide
statut: Spécifiée
identifiant: [EmptyState]
plateformes: [flutter, php, react]
theme: [chrome, accent]
resume: À la place d'une liste sans élément ou d'un chargement échoué, ce qui manque et l'action qui le remplit, sous un petit groupe de bandes.
---

# État vide

## Usage

L'État vide **remplace** un contenu qui n'a rien à montrer, ou qui n'a pas pu se charger : aucun Club à relancer aujourd'hui, aucun résultat pour ce filtre, aucune convocation pour l'instant, la liste des achats qui n'a pas pu se charger. Il dit ce qui manque, puis l'action qui le remplit. Il remplace les états vides de l'app (`CartEmptyState`, `PurchasesEmptyState`, les `_EmptyState` privés…), ses écrans d'erreur de chargement, la part vide et erreur de `StatusMessage` (retiré), `render_empty_state` et les `*-empty` du tableau de bord.

- Il prend la place de la liste, de la Table ou de la section vide, dans son cadre.
- Un chargement n'est pas un vide : des [Squelettes](squelette.md) d'abord, puis le contenu ou l'État vide.
- Un message posé au-dessus d'un contenu qui existe est un [Avis](avis.md).
- Une valeur absente dans une fiche (« Jalons : aucun ») s'écrit dans la ligne, sans État vide.

## Anatomie

1. **Bandes** : le petit groupe de l'état vide de la Fondation [Signatures](../../socle/fondations/signatures.md) : 3 bandes, épaisseur 8, cadre 120 × 56, au `chrome` et à l'`accent` du Thème résolu, décoratives. Leur géométrie est celle de la Fondation, jamais redessinée. **Jamais Néo** (`neo-placement`), jamais une illustration, jamais une icône sur une pastille.
2. **Titre** : ce qui manque, en Fjalla One `font-size-title-3`, en capitales par le style, à l'encre `text`, au niveau de titre que choisit l'appelant (celui qui suit le titre de la zone).
3. **Texte** : ce qui le remplira, ou quoi faire, en DM Sans, à l'encre `text-muted`, sur 44 caractères de large au plus.
4. **Action** : un [Bouton](bouton.md), une seule ; secondaire, ou principal seulement si la vue n'a pas déjà son action principale (`two-filled-buttons`).

Le tout est centré, écart `space-8` entre les parties (`space-16` avant l'action), retrait `space-24` dans une section, `space-48` quand il remplace tout le contenu d'un écran.

## Variantes

Trois cas, qui changent le texte, l'action et le dessin :

| Cas | Titre | Action | Dessin |
|---|---|---|---|
| premier usage | rien n'existe encore (« Aucun Club pour l'instant ») | celle qui crée (« Ajouter un Club ») | les bandes |
| aucun résultat | un filtre ou une recherche ne trouve rien (« Aucun Club ne correspond à ces filtres ») | celle qui retire le filtre (« Effacer les filtres ») | les bandes |
| chargement échoué | ce qui n'a pas pu se charger (« La liste des Clubs n'a pas pu se charger ») | celle qui recharge (« Recharger la liste ») | l'icône `error` en `error`, 24 px, sans pastille, à la place des bandes (arbitrage de Victor, #24 ; les bandes, signe de l'identité, n'accompagnent pas un échec ; l'icône est exigée par `meaning-by-color-alone`) |

**Un seul petit groupe de bandes par écran** (`bands-misused`). Un État vide ne porte ses bandes que si l'écran n'en porte pas déjà un groupe. Dans un Outil web dont la [Barre latérale](barre-laterale.md) porte le petit groupe (Webigestion), c'est le seul groupe de l'écran : un État vide dans le contenu n'a pas de bandes, il garde son icône quand il en a une, son titre, son texte et son action (arbitrage de Victor, #24). De même quand l'écran montre plusieurs États vides : aucun n'a de bandes.

Quand la personne ne peut rien faire pour remplir le vide (un Parent sans convocation), l'État vide n'a pas d'action, et son texte dit ce qui le remplira (« Le FC Exemple vous convoquera ici. »).

## États

L'État vide n'a pas d'état propre ; son action garde ceux du Bouton. Sur un écran au Thème d'un Club, les bandes prennent le `chrome` et l'`accent` de son Thème résolu ; sur un écran Webisport (Webigestion), ceux de l'identité Webisport.

## Comportement

- L'appelant le rend à la place de la liste vide, et le retire dès qu'un élément existe ; il apparaît sans fondu (`fade-in-on-entry`).
- Après « Effacer les filtres » ou « Recharger la liste », le focus reste sur le déclencheur s'il existe encore, sinon il va au titre de la zone.
- Les bandes ne bougent jamais (`auto-moving-content`).

## Rédaction

- **Règle** · Reflex · relecture `empty-state-message` : le titre dit ce qui manque, le texte et l'action disent ce qui le remplit (« Aucun Club à relancer aujourd'hui », « Ajouter un Club »).
- **Règle** · Reflex · relecture : un texte différent pour le premier usage, pour un filtre sans résultat et pour un chargement échoué.
- **Règle** · Reflex · relecture `error-message` : un chargement échoué dit ce qui n'a pas pu se charger, puis quoi faire, sans erreur brute ni « Une erreur est survenue » seul.
- **Règle** · Reflex · relecture `exclamation-mark` : aucun point d'exclamation, ni « Oups ».
- **Règle** · Reflex · relecture `who-speaks` : sur un Support d'un Club, le texte nomme le Club quand il faut un émetteur, jamais « nous ».

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.1, 3.2, 3.3, 9.1.

- **Titre** : un vrai titre (`h2` à `h4`), au niveau qui suit celui de la zone (`heading-levels`).
- **Bandes** : décoratives, `aria-hidden="true"` sur le web, `ExcludeSemantics` dans l'app (`decorative-not-hidden`).
- **Chargement échoué** : l'icône `error` est doublée du titre, qui dit l'échec (`meaning-by-color-alone`) ; quand l'échec suit une action (« Recharger la liste »), la zone qui le contient l'annonce par `role="status"`.
- Aucune touche propre : l'action est un Bouton.

<!-- jetons:debut etat-vide-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `text` | titre, sur le fond de l'écran | `background` | 4,5:1 | 15,57:1 | oui |
| `text` | titre, dans une Carte | `surface` | 4,5:1 | 17,33:1 | oui |
| `text-muted` | texte, sur le fond de l'écran | `background` | 4,5:1 | 5,56:1 | oui |
| `text-muted` | texte, dans une Carte | `surface` | 4,5:1 | 6,19:1 | oui |
| `error` | chargement échoué, icône | `surface` | 3:1 | 8,11:1 | oui |
| `error` | chargement échoué, icône | `background` | 3:1 | 7,29:1 | oui |
<!-- jetons:fin -->

Les bandes, décoratives, n'ont pas de seuil (WCAG 1.4.11 ne vise que l'information) ; un `accent` clair peut se perdre sur le fond, sans rien retirer au sens.

## À faire / À éviter

- **À faire** · Reflex · relecture `empty-state-message` : « Aucun résultat pour « Briancelle » », puis « Effacer la recherche ».
- **À éviter** · Floor · relecture `neo-placement` : Néo dans un état vide.
- **À faire** · Floor · relecture `bands-misused` : un seul petit groupe de bandes sur l'écran, celui du chrome ou celui de l'État vide ; sous une Barre latérale qui porte le sien, l'État vide n'en a pas.
- **À éviter** · Floor · relecture `icon-on-tinted-disc` : une icône de boîte vide sur une pastille, comme `render_empty_state`.
- **À faire** · Reflex · relecture : une action qui fait sortir du vide, quand la personne le peut.
- **À éviter** · Floor · relecture `generated-imagery` : une illustration produite par un modèle d'image.
- **À éviter** · Floor · lint `deprecated-element` : la part vide de `StatusMessage` recopiée.

## Jetons consommés

<!-- jetons:debut etat-vide-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `chrome` | `#004aad` | une bande sur deux |
| `accent` | `#da1212` | l'autre bande |
| `text` | `#15191e` | le titre |
| `text-muted` | `#56616e` | le texte |
| `error` | `#96184f` | l'icône d'un chargement échoué |
| `font-display` | `"Fjalla One", sans-serif` | le titre |
| `font-size-title-3` | 19 px | le titre |
| `line-height-title-3` | 24 px | le titre |
| `font-text` | `"DM Sans", sans-serif` | le texte |
| `font-size-body` | 16 px | le texte, dans l'app et Webigestion |
| `line-height-body` | 24 px | le texte, dans l'app et Webigestion |
| `font-size-body-dense` | 14 px | le texte, dans le tableau de bord |
| `line-height-body-dense` | 20 px | le texte, dans le tableau de bord |
| `space-8` | 8 px | l'écart entre les parties |
| `space-16` | 16 px | l'écart avant l'action |
| `space-24` | 24 px | le retrait dans une section |
| `space-48` | 48 px | le retrait quand il remplace un écran |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Repose sur | Où vit le code |
|---|---|---|---|
| Flutter | `WSEmptyState` | un `Column` centré ; les bandes tracées par un `CustomPainter` qui lit la géométrie des constantes de `webisport_design` | le code partagé des Applications (`webisport/lib/core/`), à la place des états vides de chaque fonction ; le paquet ne livre aucun widget (ADR 0011) |
| PHP | `.ws-empty-state` | une `div`, les bandes en SVG en ligne, `aria-hidden="true"` | le plugin, à la place de `render_empty_state` et des `*-empty` |
| React | `EmptyState` | une `div`, les bandes en SVG en ligne ; aucune primitive de Base UI (ADR 0013) | Webigestion ; le paquet ne livre aucun Composant React |
