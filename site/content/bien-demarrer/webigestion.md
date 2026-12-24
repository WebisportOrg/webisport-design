---
rang: 1
nom: Un écran de Webigestion
quand: L'équipe Webisport s'en sert pour gérer son activité, dans un navigateur.
resume: Un Outil web à l'identité Webisport. Le paquet donne les couleurs, les polices et les mesures ; chaque Composant s'écrit en React d'après sa Fiche.
gamme: Outils
direction: Club-house
identite: Webisport
---

## Épingler le paquet

À la racine du dépôt. La version est exacte, et la même partout dans le monorepo.

```sh
pnpm --recursive update @webisport/design@{{version}}
```

## Mettre à jour les garde-fous et le skill

La commande écrit le script `design:check`, les règles actives et le skill de cette version. Elle se relance à chaque montée, et dit ce qui a changé dans les règles.

```sh
pnpm exec webisport-design init --gamme outils --identite webisport
```

## Importer la feuille des Outils

Une seule ligne, dans la feuille globale du client. Elle apporte Tailwind et ses classes de rôle : `bg-surface`, `text-colored-text`, `p-24`.

```css
@import "@webisport/design/tailwind.css";
```

## Écrire l'écran d'après les Fiches

Partez du [Modèle](/outils/#modele) le plus proche, puis de la Fiche de chaque [Composant](/outils/#composant) : son exemple donne un balisage juste. Le paquet ne livre aucun Composant React. Voici une Carte :

```tsx
<section className="rounded-card bg-surface p-24 shadow-soft max-sm:p-16">
  <h2 className="font-display text-title-3 leading-title-3 uppercase">Prochaine action</h2>
  <p className="pt-12 text-body-dense leading-body-dense">Rappeler le Club lundi.</p>
</section>
```

## Vérifier

La commande bloque sur une règle Floor ou Reflex : une couleur en dur ou un espacement hors de l'échelle ne passe pas. Une fois verte, [faites relire](/bien-demarrer/agent/#faire-relire) avant d'ouvrir la PR.

```sh
pnpm design:check
```

## Ensuite

- [Enveloppe](/outils/enveloppe/), le cadre de tout écran
- [Liste et sa fiche](/outils/liste-et-sa-fiche/), l'écran le plus courant
- [Hiérarchie](/socle/hierarchie/), ce qui vient en tête
- [Rédaction](/socle/redaction/), les mots de l'interface
