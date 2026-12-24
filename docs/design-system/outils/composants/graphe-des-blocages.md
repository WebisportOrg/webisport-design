---
nom: Graphe des blocages
statut: Spécifiée
identifiant: [BlockingGraph]
plateformes: [react]
theme: [dérivé]
resume: Les Tâches d'un Chantier par vagues, de gauche à droite, reliées par les flèches de leurs blocages ; chaque Tâche dit en texte ce qu'elle attend et ce qu'elle débloque, et la Table reste l'équivalent complet.
---

# Graphe des blocages

## Usage

Le Graphe des blocages montre les Tâches d'un Chantier de Webigestion par vagues : d'abord les Tâches sans blocage, puis chaque vague qui attend la précédente, reliées par les flèches de leurs blocages (#36). Il répond à « par où commencer, et qu'est-ce qui attend quoi ». Il n'est employé que par Webigestion<!-- provenance:debut --> : il entre en P1 par l'amendement de l'ADR 0012<!-- provenance:fin -->.

- **Il est proposé au choix**, par le [Choix de la vue](choix-de-la-vue.md), à côté de la [Table](table.md), qui est la vue par défaut et l'équivalent complet : tout ce que dit le Graphe, la Table le dit aussi (sa colonne « Bloquée par »). Le Graphe n'est jamais la seule vue des Tâches.
- **Sous 768 px** de large, il n'est pas proposé : la Table reste seule, et le Choix de la vue disparaît.
- **Une vingtaine de Tâches** est sa limite de lisibilité : au-delà, les flèches se croisent et ne se suivent plus. C'est un conseil d'usage, sans bascule automatique (arbitrage de Victor, #36) : le Graphe reste proposé, et le Support garde la Table par défaut.
- Les blocages forment un graphe sans cycle : Webigestion refuse un blocage qui en créerait un. Le Graphe ne dessine pas de cycle.
- Il ne sert ni de planning (pas de dates, pas de durées) ni d'éditeur : on ne crée ni ne retire un blocage en tirant une flèche ; cela se fait dans la fiche de la Tâche.

## Anatomie

1. **Consigne** : une phrase au-dessus, en `text-muted`, `font-size-caption` : « Chaque colonne attend la précédente. Survolez une Tâche, ou atteignez-la au clavier, pour voir ce qu'elle attend et ce qu'elle débloque. »
2. **Colonnes** : une par profondeur, de gauche à droite, chacune sous son en-tête, un [Titre de section](titre-de-section.md) (« Sans blocage », « Vague 2 », « Vague 3 »…) au niveau que fixe le Support. Largeur de 240 px ; `space-48` entre deux colonnes, pour les flèches ; `space-12` entre deux Tâches d'une colonne.
3. **Tâche** : un bloc sur `surface`, au relief `shadow-soft` des Cartes, sans filet, au rayon `radius-card`, retrait de `space-12`. Il porte, de haut en bas :
   - son **libellé**, un [Lien](lien.md) isolé, donc souligné, qui ouvre la fiche de la Tâche dans un [Panneau](panneau.md) non modal, à la même adresse que depuis la Table (`?tache=<id>`), en `colored-text`, DM Sans `font-size-body-dense`, `font-weight-semibold` ;
   - ses [Étiquettes](etiquette.md) (genre, mode : « Décision », « Par un Agent ») ;
   - son [Statut](statut.md) avec son icône (« Faisable », `play_arrow` ; « Bloquée », `lock` ; « En cours », `schedule` ; « Faite », en succès ; « Écartée », `close`) ;
   - ses **lignes de blocage**, en `text`, `font-size-detail` et `line-height-detail` : « Bloquée par « Le plan du mois » », ou « Bloquée par 2 Tâches » ; « Débloque « Produire les visuels » », ou « Débloque 3 Tâches ». Une ligne absente quand il n'y a rien à dire.
4. **Flèches** : une par blocage, du bord droit de la Tâche qui bloque au bord gauche de la Tâche bloquée, avec sa pointe ; trait de 1,5 px en `line-strong`, plein si la Tâche qui bloque est À faire ou En cours, tireté si elle est terminée. Elles n'ont aucun relief. Dessinées dans un SVG posé sous les Tâches, décoratif.
5. **Zone** : les colonnes et les flèches, dans une zone qui défile à l'horizontale quand les colonnes dépassent la largeur.

<!-- exemple graphe-des-blocages:vagues -->

## Variantes

Une seule. Les Tâches portent trois marquages, que le Support donne :

| Marquage | Rendu |
|---|---|
| À faire ou En cours (défaut) | fond `surface`, relief `shadow-soft`, sans filet |
| Faisable | le même, avec un filet de 2 px `colored-text`, et son Statut « Faisable » |
| Faite ou Écartée | fond `background`, filet de 1 px `line`, sans relief, et son Statut « Faite » ou « Écartée » ; le texte garde ses couleurs et son contraste |

Une Tâche Faite ou Écartée (terminée) n'est jamais atténuée par l'opacité, qui ferait passer son texte sous le contraste exigé : le fond `background`, l'absence de relief et son Statut la disent. Le Statut porte toujours son icône. Faisable ne se dit jamais par la seule couleur : le filet double et le Statut la disent ensemble.

<!-- exemple graphe-des-blocages:marquages -->

## États

| État | Rendu |
|---|---|
| Repos | les Tâches et leurs flèches en `line-strong` |
| Survol d'une Tâche | la Tâche ne se soulève pas ; ses flèches entrantes et sortantes passent en `colored-text`, à 2 px ; les autres ne changent pas |
| Focus sur le libellé d'une Tâche | l'anneau `focus` et le contre-anneau `focus-backing` autour du libellé, et ses flèches mises en avant, comme au survol |
| Chargement | un [Squelette](squelette.md) de trois colonnes de blocs |
| Aucune Tâche | l'[État vide](etat-vide.md) de l'onglet, quelle que soit la vue choisie |
| Tâche ouverte dans le Panneau | le Graphe se resserre à côté du Panneau et défile en largeur ; le libellé de la Tâche montrée porte `aria-current="true"` ; sous 1280 px de fenêtre, la fiche prend la page et le Graphe n'est plus rendu (Fiche [Panneau](panneau.md)) |

<!-- exemple graphe-des-blocages:chargement -->

<!-- exemple graphe-des-blocages:vide -->

<!-- exemple graphe-des-blocages:tache-ouverte -->

## Comportement

- **Colonnes** : une Tâche se place dans la colonne qui suit la plus avancée des Tâches qui la bloquent, terminées comprises ; une Tâche sans blocage va dans la première. Dans une colonne, les Tâches suivent l'ordre de la Table.
- **Lignes de blocage** : « Bloquée par » ne compte que les Tâches qui bloquent encore (À faire ou En cours) ; « Débloque » compte les Tâches qu'elle bloque. Le nom de la Tâche quand il n'y en a qu'une, sinon leur nombre (arbitrage de Victor, #36). La description accessible de la Tâche donne la liste complète des noms, les Tâches terminées comprises, marquées comme telles : c'est le texte des flèches tiretées. La Table en dit autant.
- **Mise en avant** : au survol d'une Tâche et au focus de son libellé, ses flèches entrantes et sortantes passent en `colored-text` et à 2 px, d'un coup, sans transition (`transition-properties` : l'épaisseur ne s'anime jamais). Elle cesse quand le pointeur ou le focus s'en va.
- **Ouvrir** : un clic ou Entrée sur le libellé ouvre la fiche de la Tâche dans le Panneau, et le focus va à son titre ; un autre libellé remplace la fiche sans fermer le Panneau. À sa fermeture, le focus revient au libellé de la Tâche montrée, ramené dans la vue.
- **Défilement** : quand les colonnes dépassent la largeur, la zone défile à l'horizontale, à la molette, au doigt ou à la barre de défilement ; au clavier, une Tâche qui reçoit le focus est ramenée dans la vue, si bien que Tab suffit à tout parcourir. Le contenu en deux dimensions autorise ce défilement (exception du critère 1.4.10 de WCAG) ; la Table, elle, n'en a pas.
- **Mise à jour** : une Tâche qui change (tranchée par un Équipier, prise par un Agent) se replace sans animation ; le focus reste sur la même Tâche, ramenée dans la vue.

## Rédaction

- **Règle** · Reflex · relecture : les en-têtes de colonne disent « Sans blocage », puis « Vague 2 », « Vague 3 », sans autre titre.
- **Règle** · Reflex · relecture : une ligne de blocage nomme la Tâche entre guillemets quand il n'y en a qu'une (« Bloquée par « Le plan du mois » »), et dit le nombre sinon (« Bloquée par 2 Tâches »).
- **Règle** · Reflex · relecture : la consigne dit comment lire les colonnes et comment voir les blocages, au pointeur comme au clavier.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.2, 3.1, 7.1, 7.3, 9.1, 9.3, 10.7, 10.11, 12.8, 13.9.

- **Flèches** : décoratives ; le SVG porte `aria-hidden="true"`. Aucune information n'est portée par les seules flèches : chaque Tâche la dit en texte.
- **Structure** : chaque colonne est une section sous son titre, ses Tâches une liste (`<ul>`) ; le lecteur d'écran lit les vagues dans l'ordre.
- **Tâche** : son libellé est un `<a href>` natif (`button-or-link`) ; sa description accessible (`aria-describedby`) donne la liste complète : « Bloquée par : Le plan du mois ; Les messages du mois (Faite). Débloque : Relire et valider les Publications de janvier. »
- **Zone qui défile** : `role="region"`, nommée « Graphe des blocages » ; elle n'est pas un arrêt de tabulation, puisque chaque Tâche qui reçoit le focus est ramenée dans la vue.
- **Ordre du focus** : une seule étape de Tab par Tâche, sur son libellé, colonne après colonne, de haut en bas ; le Graphe n'ajoute aucune navigation propre aux flèches du clavier.
- **Équivalent** : la Table, proposée par le Choix de la vue, porte toute l'information du Graphe.

| Touche | Effet |
|---|---|
| Tab, Maj + Tab | passent d'une Tâche à l'autre, colonne après colonne |
| Entrée | sur le libellé, ouvre la fiche de la Tâche dans le Panneau |

<!-- jetons:debut graphe-des-blocages-contrastes -->
| Jeton | État | Sur | Seuil | Ratio | Tient |
|---|---|---|---|---|---|
| `colored-text` | libellé d'une Tâche | `surface` | 4,5:1 | 7,98:1 | oui |
| `colored-text` | libellé d'une Tâche Faite ou Écartée | `background` | 4,5:1 | 7,17:1 | oui |
| `text` | lignes de blocage | `surface` | 4,5:1 | 17,33:1 | oui |
| `text` | lignes de blocage, Tâche Faite ou Écartée | `background` | 4,5:1 | 15,57:1 | oui |
| `text-muted` | consigne | `background` | 4,5:1 | 5,56:1 | oui |
| `colored-text` | filet d'une Tâche Faisable | `background` | 3:1 | 7,17:1 | oui |
| `colored-text` | flèche mise en avant | `background` | 3:1 | 7,17:1 | oui |
| `focus` | focus | `surface` | 3:1 | 17,33:1 | oui |
<!-- jetons:fin -->

Les ratios sont calculés sous le Thème Webisport ; sous le Thème d'un Club, `colored-text` sur `surface` et `background` est une paire déclarée de la source, vérifiée sur chaque Thème de référence (`contrast-pairs`). Les flèches au repos en `line-strong` et les filets `line` sont décoratifs. Les contrastes des Étiquettes, des Statuts et du Titre de section sont dans leurs Fiches. Le passage au lecteur d'écran (NVDA, VoiceOver) est exigé pour que la Fiche passe Prête.

## À faire / À éviter

- **À faire** · Reflex · relecture : proposer le Graphe à côté de la Table, jamais à sa place.
- **À éviter** · Floor · relecture `meaning-by-color-alone` : une Tâche Faisable dite par la seule couleur de son filet, sans son Statut.
- **À éviter** · Floor · relecture `decorative-not-hidden` : des flèches lues par le lecteur d'écran.
- **À faire** · Reflex · relecture : dire en texte, dans chaque Tâche, ce qu'elle attend et ce qu'elle débloque.
- **À éviter** · Reflex · relecture : atténuer une Tâche Faite ou Écartée par l'opacité.
- **À éviter** · Reflex · relecture `soft-relief-misused` : un relief plus fort sous une Tâche Faisable ou survolée.
- **À éviter** · Reflex · relecture `transition-properties` : animer l'épaisseur des flèches mises en avant.
- **À éviter** · Reflex · relecture : proposer le Graphe sous 768 px de large.

## Jetons consommés

<!-- jetons:debut graphe-des-blocages-jetons -->
| Jeton | Valeur | Emploi |
|---|---|---|
| `surface` | `#fcfdfe` | le fond d'une Tâche |
| `background` | `#eef1f4` | le fond de l'écran ; le fond d'une Tâche Faite ou Écartée |
| `shadow-soft` | `0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07)` | le relief d'une Tâche |
| `line` | `#dde2e7` | le filet d'une Tâche Faite ou Écartée |
| `line-strong` | `#b9c2cc` | les flèches au repos |
| `colored-text` | `#004aad` | le libellé d'une Tâche ; le filet d'une Tâche Faisable ; les flèches mises en avant |
| `text` | `#15191e` | les lignes de blocage |
| `text-muted` | `#56616e` | la consigne |
| `font-text` | `"DM Sans", sans-serif` | le libellé, les lignes de blocage, la consigne |
| `font-size-body-dense` | 14 px | le libellé d'une Tâche |
| `line-height-body-dense` | 20 px | le libellé d'une Tâche |
| `font-weight-semibold` | 600 | le libellé d'une Tâche |
| `font-size-detail` | 13 px | les lignes de blocage |
| `line-height-detail` | 18 px | les lignes de blocage |
| `font-size-caption` | 12 px | la consigne |
| `line-height-caption` | 16 px | la consigne |
| `radius-card` | 8 px | le coin d'une Tâche |
| `space-8` | 8 px | l'écart entre le libellé, les Étiquettes, le Statut et les lignes de blocage |
| `space-12` | 12 px | le retrait d'une Tâche ; l'écart entre deux Tâches d'une colonne |
| `space-48` | 48 px | l'écart entre deux colonnes, où passent les flèches |
| `focus` | `#15191e` | l'anneau de focus |
| `focus-backing` | `#ffffff` | le contre-anneau de focus |
<!-- jetons:fin -->

## Plateformes

| Plateforme | Nom | Où vit le code | Élément |
|---|---|---|---|
| React | `<BlockingGraph tasks={taches} currentTaskId={id} taskHref={(id) => …} headingLevel={3} />` | Webigestion ; le paquet ne livre aucun Composant React (ADR 0011) | des `<section>` et `<ul>` natifs, les Liens du routeur ; les colonnes calculées dans Webigestion ; les flèches dans un `<svg aria-hidden="true">` écrit à la main, sans bibliothèque de graphe ; aucune primitive de Base UI (ADR 0013) |
