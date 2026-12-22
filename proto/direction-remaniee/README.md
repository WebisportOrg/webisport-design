# PROTOTYPE jetable : la direction remaniée des Outils

Question : [Prototyper la direction remaniée sur quatre écrans du tableau de bord](https://github.com/WebisportOrg/webisport-design/issues/60). Cette branche n'est jamais fusionnée.

Quatre variantes puis la direction retenue (F), quatre écrans, quatre Thèmes fictifs. **Ouvrir `direction-remaniee.html` d'un double-clic** : tout est dans ce fichier. La barre du bas change de variante (aussi avec ← et →), d'écran et de Thème ; « 7 points » rejoue chaque point à rejuger sous n'importe quelle variante.

| Variante | Parti pris | Réglages de départ |
|---|---|---|
| **F · Direction retenue** (22/12/2026) | D, avec le menu de B et C et le formulaire de C | seconde couleur en touche, Cartes égales, lignes confortables, catégories teintées, Fjalla One partout, coins de 4 et 8 px, Assistant dans le menu |
| **A · Tableau de bord assaini** | l'écran d'aujourd'hui, sans sa dérive | seconde couleur absente, Cartes égales, lignes confortables, catégories teintées, Fjalla One en titres et chiffres, coins de 4 et 8 px, Assistant flottant |
| **D · Tableau de bord en couleurs** (demandée par Victor après A, B et C) | la composition de A, au plus près d'aujourd'hui : six chiffres centrés à filet coloré, barres et anneaux de plusieurs couleurs, Statuts sans icône, personne connectée en tête | ceux de A |
| **B · Tribune** | un chiffre dominant en aplat de chrome, une barre du haut | seconde couleur en touche, une dominante, lignes confortables, catégories neutres, Fjalla One en titres et chiffres, coins plus ronds, Assistant dans la Coquille |
| **C · Programme vivant** | les Signatures : en-tête au chrome, coin de 24 px, bandes, Boîtes à ombre dure | seconde couleur en touche, Boîtes égales, lignes compactes, catégories neutres, Fjalla One partout, coins de 4 et 8 px, Assistant dans la Coquille |

- `captures/` : `<variante>-<écran>-<thème>-<largeur>.webp`, et `resume-*.webp` (A, B, C côte à côte).
- `points/` : chaque point, ses deux valeurs côte à côte, sous la variante B.
- `reference/` : la fiche licencié et le formulaire **actuels**, absents de la planche. Plugin de l'image `webisport-base` 1.49.0 (release `plugin/2026.12.20.1`), pile e2e de `webisport-hosting`, données entièrement fictives.
- `themes.mjs` : les Thèmes, par la vraie règle de dérivation (`pnpm install` d'abord). Les **teintes et les couleurs de graphique sont provisoires**.
- `assembler.mjs` : refait `direction-remaniee.html`.

Données, Club et Écusson inventés. Portraits en initiales. Entraînements et Stages portent une icône d'attente (cône et joueur sont à tracer).
