# webisport_design

Le design system Webisport pour Flutter, tiré par git au tag `vX.Y.Z` (ADR 0007) : les constantes générées (`WsTokens`, `WsWebisportTheme`, `WsMuseumDecor`), les formats de nombre et les polices Fjalla One et DM Sans embarquées. Aucun widget. Le `ThemeData` construit depuis un Thème résolu arrive au ticket #17.

Les fichiers `lib/src/*.g.dart` et `fonts/` sont générés par `pnpm design:tokens` et `pnpm polices` dans le dépôt : ne rien y modifier à la main.
