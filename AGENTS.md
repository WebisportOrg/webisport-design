# webisport-design

Le design system de Webisport : l'identité commune, le Thème de chaque Club et leur application aux Supports de Webisport (applications Flutter des Clubs et apps sportives, tableau de bord et sites WordPress des Clubs, site public, contenus de `webisport-studio`). Le design system de Katalyx (`../../Katalyx/katalyx-design/`) sert de référence de méthode ; le Système de design de l'État (DSFR) et Material Design servent de références de rigueur.
Vocabulaire dans `GLOSSARY.md`.

Le vocabulaire partagé de Webisport vit dans `../webisport-context/CONTEXT.md` ; le kit de marque actuel (logos, polices) dans `../webisport-studio/brand/`.

## Conventions

### Langue

Docs, tickets et ADR en français.

### Commits

Messages de commit au format [gitmoji](https://gitmoji.dev) : un emoji Unicode en tête, puis un résumé court (ex. `✨ Ajoute les jetons de couleur`). Utiliser l'emoji Unicode, pas le shortcode.

## Agent skills

### Issue tracker

Issues et specs dans les GitHub Issues de `WebisportOrg/webisport-design` (via le CLI `gh`). See `docs/agents/issue-tracker.md`.

### Triage labels

Les cinq labels canoniques par défaut (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context : un `GLOSSARY.md` et `docs/adr/` à la racine. See `docs/agents/domain.md`.
