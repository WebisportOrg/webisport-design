# PROTOTYPE jetable : les valeurs des Fondations

Question : [Fixer les valeurs des Fondations et la liste des Composants à reprendre](https://github.com/WebisportOrg/webisport-design/issues/63). Cette branche n'est jamais fusionnée.

**Ouvrir `planche.html` d'un double-clic** ; la barre du haut change le Thème. Neuf sections : l'app sous « Club-house » (deux emplois de l'ombre dure), l'app sous quatre Thèmes, le relief doux, l'air et les titres d'une Carte, la densité d'une Table, le trait oblique, les états vides, les états plus vifs hors des Outils, l'Avis.

- `planche.ts` et `style.css` : la source (`pnpm install`, puis `node --experimental-strip-types planche.ts`).
- `captures/` : une image par section (`sh captures.sh`).

Club, personnes et Écussons sont fictifs. Couleurs des Thèmes : la règle v4 de l'ADR 0015, recopiée de `proto/roles-de-couleur`.
