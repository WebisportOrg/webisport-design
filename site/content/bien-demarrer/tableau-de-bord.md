---
rang: 2
nom: Un écran du tableau de bord
quand: Un Club s'en sert dans son site WordPress, à ses propres couleurs.
resume: Un Outil web au Thème du Club. Vous n'écrivez jamais une couleur du Club : le plugin injecte son Thème résolu, et votre écran suit.
gamme: Outils
direction: Club-house
identite: celle du Club
---

## Épingler le paquet

À la racine du plugin.

```sh
npm install --save-dev --save-exact @webisport/design@{{version}}
```

## Mettre à jour les garde-fous et le skill

L'identité `club` interdit aussi l'Emblème et Néo, qui sont à Webisport.

```sh
npx webisport-design init --gamme outils --identite club
```

## Recopier le paquet dans le plugin

Le plugin se déploie sans npm : il embarque une copie du paquet, dans `assets/vendor/webisport-design/`. Commitez-la avec la montée de version.

```sh
npx webisport-design sync
```

## Écrire l'écran avec les variables des Outils

Chaque valeur passe par une variable `--ws-*`. Les rôles du Thème (`chrome`, `colored-text`, `theme-tint`…) prennent la couleur du Club d'eux-mêmes.

```css
.ws-card {
  padding: var(--ws-space-24);
  background: var(--ws-surface);
  border-radius: var(--ws-radius-card);
  box-shadow: var(--ws-shadow-soft);
}

.ws-card a {
  color: var(--ws-colored-text);
}
```

## Regarder l'écran sous un Club difficile

Un Thème jaune, un Thème presque blanc, un Thème rouge : [les Thèmes de référence](/themes-de-club/#les-cas-difficiles) disent ce que chacun éprouve. Sur la page d'un Composant, le sélecteur les applique à tous ses exemples.

## Vérifier

La seconde commande refuse une copie du paquet modifiée ou d'une autre version. Une fois tout vert, [faites relire](/bien-demarrer/agent/#faire-relire) avant d'ouvrir la PR.

```sh
npm run design:check
npx webisport-design sync --verifier
```

## Ensuite

- [Thèmes de Club](/themes-de-club/), ce que votre écran reçoit
- [Couleur](/socle/couleur/), le Club et les sujets
- [Accueil](/outils/accueil/), le Modèle du tableau de bord
- [Écusson](/socle/ecusson/), où et comment le poser
