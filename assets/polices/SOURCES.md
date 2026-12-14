# Sources des polices

Les TTF de ce dossier viennent du dépôt [google/fonts](https://github.com/google/fonts), au commit épinglé `99c71a05dd6b9e1224bd42d3ecef52ad91f72f65` (14/12/2026). Ce sont, octet pour octet, les fichiers du kit de marque `webisport-studio/brand/fonts/`, qui devient un renvoi (ADR 0002, récit 43). Elles sont sous SIL Open Font License 1.1 (fichiers `OFL-*.txt`). Le script `pnpm polices` en tire les sorties de `packages/design/polices/` (woff2, pour le web) et de `packages/webisport_design/fonts/` (TTF, pour Flutter).

| Fichier ici | Fichier d'origine (`ofl/…`) | Axes | SHA-256 |
|---|---|---|---|
| `fjalla-one.ttf` | `fjallaone/FjallaOne-Regular.ttf` | statique, graisse 400 ; `tnum` et `pnum` présents | `ce3b299625abe3c76f8acd235b57b3e07ac6ee2d550e106a4b4e4d60095ae2ba` |
| `dm-sans.ttf` | `dmsans/DMSans[opsz,wght].ttf` | `opsz` 9–40, `wght` 100–1000 ; ni `tnum` ni U+202F | `8cd08d97e89c24d0aa92edd2f0f4c8ee6195eee9b7c9f154865a58b02f0c1c0d` |
| `OFL-fjalla-one.txt` | `fjallaone/OFL.txt` | | `047c204476dacfeddbf93d33ab3d43ba82fb7e66e398fdacfce8e815e9a5c270` |
| `OFL-dm-sans.txt` | `dmsans/OFL.txt` | | `9af36190332437f5ecd09974de43c1f7c77a310a996cdd8ceb25628b458840e1` |

Adresse de téléchargement : `https://raw.githubusercontent.com/google/fonts/99c71a05dd6b9e1224bd42d3ecef52ad91f72f65/ofl/<fichier d'origine>` (les crochets s'écrivent `%5B` et `%5D`).

Les chiffres qui s'alignent passent en Fjalla One avec `tnum` (ADR 0005) : le script garde ses features. DM Sans n'a pas U+202F : les formats de nombre la remplacent par U+00A0 (récit 36). Pour changer de version, remplacer le fichier, mettre à jour ce tableau, puis lancer `pnpm polices` et `pnpm design:tokens`.
