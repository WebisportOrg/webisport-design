---
nom: Mouvement
statut: Spécifiée
resume: Le mouvement répond à un geste et ne met jamais en scène ; ses trois durées, ses deux courbes, et l'instantané pour qui demande moins de mouvement.
---

# Mouvement

## Rôle

Le Mouvement fixe ce qui bouge, combien de temps et selon quelle courbe. **Il répond à un geste, il ne met pas en scène** (ADR 0016) : on survole, on appuie, on ouvre, on change d'Onglet, et l'interface répond. Au chargement, rien ne bouge. L'effet plairait une fois, et l'on ouvre l'Accueil d'un Club plusieurs fois par jour.

- **Oui** : le survol, l'appui, l'ouverture d'un Menu, d'une Annonce, d'une Fenêtre ou d'un Panneau, le glissement de l'Onglet actif, le tiroir du menu.
- **Non** : des blocs qui arrivent en cascade, des chiffres qui défilent, des barres, des anneaux ou des courbes qui se remplissent au chargement, des Cartes qui se soulèvent.
- **Tout est instantané** pour la personne qui demande moins de mouvement à son système.

Une valeur qui change sous les yeux parce que la personne vient d'agir (une tâche faite, une barre qui avance) répond à un geste : elle peut glisser jusqu'à sa nouvelle position.

Elle ne fixe pas : le détail de chaque Composant, dans sa Fiche, l'anneau de focus, toujours instantané ([Accessibilité](accessibilite.md)), ni le montage des vidéos du Studio.

## Règles

- **Règle** · Reflex · relecture `fade-in-on-entry` : aucun contenu ne se met en scène à son arrivée.
- **Règle** · Reflex · relecture `transition-properties` : une transition porte la position, l'opacité ou la couleur, jamais la taille ni `all`.
- **Règle** · Reflex · relecture : une transition prend un jeton de durée et un jeton de courbe, jamais une valeur écrite à la main.
- **Règle** · Reflex · relecture `bounce` : ni rebond ni dépassement sur un état d'interface.
- **Règle** · Floor · relecture `reduced-motion-ignored` : sous le mouvement réduit, une transition est instantanée ; un fondu d'opacité de 100 ms est le plus que le Floor tolère.
- **Règle** · Floor · relecture `auto-moving-content` : rien ne défile, ne clignote ni ne change seul sans pause possible.

## Échelle ou valeurs

<!-- jetons:debut mouvement -->
| Jeton | Valeur | Emploi | Provenance |
|---|---|---|---|
| `duration.fast` | 100 ms | une réponse sur place : la couleur au survol et à l'appui, un fondu | Katalyx ; conseil #18 |
| `duration.medium` | 180 ms | un glissement court | Katalyx ; conseil #18 |
| `duration.slow` | 280 ms | un glissement sur une grande distance | Katalyx ; conseil #18 |
| `easing.enter` | `cubic-bezier(0.2, 0, 0, 1)` | ce qui arrive ou change de place | Katalyx ; conseil #18 |
| `easing.exit` | `cubic-bezier(0.4, 0, 1, 1)` | ce qui part | Katalyx ; conseil #18 |
<!-- jetons:fin -->

| Geste | Mouvement | Ce qui bouge | Où |
|---|---|---|---|
| Survol, appui | 100 ms | la couleur | tout Support ; dans l'app, l'appui seulement |
| Ouvrir ou fermer un Menu, une Annonce, une Fenêtre | fondu de 100 ms | l'opacité | tous les Outils |
| Changer d'Onglet | glissement de 180 ms | la position de la marque de l'Onglet actif | tous les Outils |
| Ouvrir ou fermer un Panneau modal | glissement de 180 ms | la position | tous les Outils |
| Ouvrir ou fermer le tiroir du menu | glissement de 280 ms | la position | tableau de bord et Webigestion, sur téléphone |
| Charger un écran, une liste, un chiffre, un graphique | aucun | rien | tout Support |

Un Panneau non modal s'ouvre d'un coup : la liste qu'il pousse change de largeur, et une taille ne s'anime pas.

## Accessibilité

**Critères RGAA** (4.1.2) : 13.7 (changements brusques de luminosité), 13.8 (contenus en mouvement), 10.7 (focus visible) ; critère 2.3.3 de WCAG 2.2 pour les animations déclenchées par un geste.

- **Moins de mouvement** : dans les feuilles de style du paquet, les trois durées tombent à 0 sous `prefers-reduced-motion: reduce`. Un Support qui prend les jetons n'a rien d'autre à écrire. Dans l'app, `MediaQuery.disableAnimationsOf(context)` coupe chaque durée (`Duration.zero`).
- **Le sens ne passe jamais par le mouvement** : ce qu'une transition montre se lit aussi sans elle.
- Un chargement qui dure montre des Squelettes immobiles ; seul l'indicateur d'un Bouton tourne, et il s'arrête sous le mouvement réduit.

## À faire / À éviter

- **À faire** · Reflex · relecture `transition-properties` : `transition: background-color var(--ws-duration-fast) var(--ws-easing-enter)` au survol d'un Bouton.
- **À éviter** · Reflex · relecture `transition-properties` : `transition: all`, ou animer une hauteur, une largeur ou une épaisseur.
- **À éviter** · Reflex · relecture `fade-in-on-entry` : des Cartes qui montent en cascade, un chiffre qui compte depuis zéro, un anneau qui se remplit à l'ouverture de l'Accueil.
- **À faire** · Floor · relecture `reduced-motion-ignored` : garder les jetons de durée, qui tombent à 0 quand la personne demande moins de mouvement.
- **À éviter** · Reflex · relecture : une Carte qui se soulève au survol ; si elle se clique, sa couleur ou son indication le dit.

## Jetons

`duration.fast`, `duration.medium`, `duration.slow`, `easing.enter` et `easing.exit` vivent dans `tokens/socle.tokens.json`. Les deux Gammes en tirent `duration-fast`, `duration-medium`, `duration-slow`, `easing-enter` et `easing-exit`.

- **Web** : `--ws-duration-*` et `--ws-easing-*` ; les durées passent à `0s` sous le mouvement réduit.
- **Flutter** : `WsTokens.durationFast`, `durationMedium`, `durationSlow`, `easingEnter` et `easingExit`.
