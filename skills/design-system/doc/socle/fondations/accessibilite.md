---
nom: Accessibilité
statut: Spécifiée
resume: Le Floor WCAG 2.2 AA de tous les Supports, E-mails compris, la grille RGAA qui le décrit, les cibles, le focus, le mouvement réduit, et qui le vérifie.
---

# Accessibilité

## Rôle

**WCAG 2.2 AA, entièrement en Floor, sur tous les Supports des deux Gammes, E-mails compris** (ADR 0009). Le RGAA 4.1.2 sert de grille de critères, selon la méthode du DSFR (critères concernés et contrastes mesurés par état dans chaque Fiche, échecs écrits franchement), sans déclaration de conformité ni reprise de ses textes.

- Le Floor est un choix de qualité. L'European Accessibility Act ne vise que des services aux consommateurs, dont la boutique d'un Club, et le choix de ce qu'il faudrait publier est ouvert ailleurs (spec #15, hors périmètre) ; aucun texte lu ne cite WCAG ni le RGAA.
- Chaque Fiche porte un onglet Accessibilité : les critères RGAA concernés, puis les contrastes mesurés par état.
- Un Composant interactif ne passe Prête qu'après un passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA), par Victor.

Le focus est un **anneau double**, fixe<!-- provenance:debut -->, tranché par le conseil du ticket #18<!-- provenance:fin --> : l'anneau `color.focus` (`#15191e`) de 2 px, décalé de 2 px, et dans le décalage le contre-anneau `color.focus-backing` (`#ffffff`) de 2 px. À eux deux, ils tiennent au moins 4,20:1 sur n'importe quelle couleur, chrome ou accent de tout Thème compris ; aucune couleur unique n'y parvient. Sur le web : `outline: 2px solid var(--ws-focus); outline-offset: 2px; box-shadow: 0 0 0 2px var(--ws-focus-backing);`.

Elle ne fixe pas le détail de chaque Composant, dans sa Fiche.

## Règles

- **Règle** · Floor · test `contrast-pairs` : chaque paire déclarée tient l'AA, calculée sur les hex émis.
- **Règle** · Floor · relecture `meaning-by-color-alone` : une erreur porte toujours une icône et un texte.
- **Règle** · Floor · test `touch-target-too-small` : 48 × 48 dp dans les apps, 24 × 24 px sur le web.
- **Règle** · Floor · relecture `focus-ring` : un anneau de 2 px décalé de 2 px, dans le rôle de focus fixe du Socle.
- **Règle** · Floor · lint `outline-none` : jamais `outline: none` sans remplacement visible (un `outline` non nul, une `box-shadow`, une bordure) ; décaler ou colorer un anneau retiré ne le rend pas.
- **Règle** · Floor · relecture `text-scaling-blocked` : l'agrandissement du texte n'est jamais bloqué, et les écrans tiennent 200 %.
- **Règle** · Floor · relecture `reduced-motion-ignored` : mouvement réduit, transition instantanée ou fondu de 100 ms au plus.
- **Règle** · Floor · relecture `auto-moving-content` : rien ne défile ni ne clignote seul sans pause.
- **Règle** · Floor · lint `icon-button-without-name` : un bouton d'icône a un nom.
- **Règle** · Floor · relecture `decorative-not-hidden` : bandes, icônes décoratives et ombre dure masquées.
- **Règle** · Reflex · relecture `composed-accessible-name` : sur le web, un nom fait de plusieurs morceaux s'écrit en un seul texte masqué, et les morceaux visibles sont masqués aux technologies d'assistance.
- **Règle** · Floor · lint `missing-alt` : toute image publiée a un texte alternatif.
- **Règle** · Floor · test `missing-lang` : la langue est déclarée.
- **Règle** · Floor · relecture `modal-focus` : une modale rend le focus à son déclencheur et se ferme avec Échap.

## Échelle ou valeurs

### Cibles, focus et mouvement

<!-- jetons:debut accessibilite -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `dimension.target-touch` | 48 px | cible minimale dans les apps, en dp | ADR 0009 |
| `dimension.target-pointer` | 24 px | cible minimale dans le tableau de bord et sur le web | ADR 0009 ; WCAG 2.5.8 |
| `dimension.control-height` | 40 px | hauteur d'un contrôle du web (Bouton, Champ) ; dans l'app, la cible tactile | arbitrage de Victor (#24) |
| `dimension.control-height-compact` | 32 px | hauteur d'un contrôle compact du web (Barre de filtres, ligne de Table) | arbitrage de Victor (#24) |
| `dimension.focus-width` | 2 px | épaisseur de l'anneau de focus | ADR 0009 |
| `dimension.focus-offset` | 2 px | décalage de l'anneau de focus | ADR 0009 |
| `duration.fast` | 100 ms | le plus long fondu permis sous le mouvement réduit | ADR 0009 ; Katalyx |
<!-- jetons:fin -->

### Nom composé, sur le web

Un nom accessible se compose souvent de plusieurs morceaux : le chiffre et le libellé d'une Carte de chiffres, puis son indication ; le libellé d'une entrée de navigation ou d'un Onglet, puis son Compteur ; le nom d'une étape, puis son état. Composé de ces morceaux, il se lit mal : Chromium insère une espace avant tout morceau rendu comme un bloc, texte masqué en position absolue ou élément d'une boîte flexible, et le nom devient « 3 Inscriptions non démarrées , Voir » ou « Identité , étape courante » (relevé par la QA de [plugin-webisport#168](https://github.com/WebisportOrg/plugin-webisport/issues/168), #55).

Le nom s'écrit donc **en un seul texte masqué visuellement**, ponctuation comprise, et les morceaux visibles sont masqués aux technologies d'assistance (`aria-hidden="true"`). Ce texte reprend tout le texte visible, dans son ordre, pour qu'une commande vocale qui dit ce qu'elle voit atteigne l'élément (WCAG 2.5.3) ; il n'est jamais un `aria-label` posé sur un élément sans rôle. Le masquage visuel garde le texte dans l'arbre d'accessibilité (découpe par `clip`, jamais `display: none` ni `visibility: hidden`) ; il ne s'emploie que dans un élément qui prend son nom de son contenu (lien, bouton, onglet) ou pour un texte lu dans le flux (l'étape courante). Dans l'app, `MergeSemantics` ou le `Semantics` de l'élément porte le libellé entier et les morceaux sont exclus (`ExcludeSemantics`) : Flutter n'a pas ce défaut.

```html
<!-- visually-hidden : la classe de masquage visuel du Support, par découpe -->
<a class="ws-number-card" href="/inscriptions?etat=non-demarree">
  <span class="visually-hidden">3 Inscriptions non démarrées, Voir</span>
  <span aria-hidden="true">3</span>
  <span aria-hidden="true">Inscriptions non démarrées</span>
  <span aria-hidden="true">Voir</span>
</a>
```

### Seuils

| Cas | WCAG 2.2 | RGAA 4.1.2 |
|---|---|---|
| texte | 1.4.3 : 4,5:1 ; 3:1 à partir de 24 px, ou 18,5 px gras | 3.2 |
| composant d'interface, élément graphique | 1.4.11 : 3:1 contre les couleurs voisines | 3.3 |
| information par la couleur seule | 1.4.1 : interdite | 3.1 |
| sans exigence | texte d'un composant inactif, décoratif, logotype | cas particuliers de 3.2 et 3.3 |

### Qui vérifie

| Outil | Ce qu'il juge | Où |
|---|---|---|
| la chaîne des jetons | le contraste des paires déclarées, sur les hex émis de chaque Thème de référence | ce dépôt, `pnpm design:tokens` |
| `meetsGuideline` | taille des cibles, cibles nommées, contraste du texte | tests de widgets des apps |
| axe-core | les pages web | plugin, Webigestion |
| ast-grep | `outline-none`, `icon-button-without-name`, `missing-alt`, la Rédaction | chaque Support, `design:check` |
| une personne | lecteur d'écran, avant qu'un Composant interactif passe Prête | Victor |

## Accessibilité

**Critères RGAA** (4.1.2) : 1.1 à 1.3 (images), 3.1 à 3.3 (couleurs), 7.1 et 7.3 (scripts et clavier), 8.3 (langue), 10.4 (agrandissement), 10.7 (focus visible), 11.1 et 11.9 (formulaires, intitulés), 12.8 (ordre de tabulation), 13.8 (contenus en mouvement) ; pour les cibles, le critère 2.5.8 de WCAG 2.2, que le RGAA 4.1.2 ne couvre pas.

Les contrastes mesurés vivent dans les Fiches [Couleur](couleur.md) (primitifs) et dans la source (rôles de Gamme et Thème résolu) ; les Planches les montrent sous chaque Thème de référence.

## À faire / À éviter

- **À faire** · Floor · test `touch-target-too-small` : élargir la zone de toucher d'une icône de 24 px jusqu'à 48 × 48 dp.
- **À éviter** · Floor · test `touch-target-too-small` : un `shrinkWrap` avec `Size.zero` sur un bouton de l'app.
- **À faire** · Floor · relecture `focus-ring` : un anneau de focus au rôle fixe du Socle, visible sur le chrome comme sur la carte.
- **À éviter** · Floor · lint `outline-none` : retirer l'anneau de focus du tableau de bord sans le remplacer.
- **À faire** · Floor · relecture `reduced-motion-ignored` : couper le glissement d'une Fenêtre sous le mouvement réduit.
- **À éviter** · Floor · relecture `text-scaling-blocked` : fixer `textScaler` à 1 pour garder une mise en page.

## Jetons

`dimension.target-touch`, `dimension.target-pointer`, `dimension.control-height`, `dimension.control-height-compact`, `dimension.focus-width`, `dimension.focus-offset` et `duration.fast` vivent dans `tokens/socle.tokens.json`. Les Outils en tirent `target-touch`, `target-pointer`, `control-height`, `control-height-compact`, `focus-width`, `focus-offset` et `duration-fast` (`--ws-*`, constantes Dart) ; la Publication `focus-width`, `focus-offset` et les durées. Sous `prefers-reduced-motion: reduce`, les trois durées tombent à 0 dans les CSS du paquet (Fondation [Mouvement](mouvement.md)).
