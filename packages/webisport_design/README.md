# webisport_design

Le design system Webisport pour Flutter, tiré par git au tag `vX.Y.Z` (ADR 0007) : les constantes générées (`WsTokens`, `WsWebisportTheme`, `WsMuseumDecor`), le `ThemeData` construit depuis un Thème résolu, les formats de nombre les glyphes métier et les polices Fjalla One et DM Sans embarquées. Aucun widget.

```dart
// Le Thème résolu lu en cache, ou à défaut le Thème de mise en service figé au build.
final theme = WsResolvedTheme.fromJson(json); // FormatException si un rôle d'origine manque
MaterialApp(theme: wsThemeData(theme));
// Une app à l'identité Webisport : wsThemeData(WsResolvedTheme.webisport).
```

Un Thème enregistré avant la version 4 de la règle n'a ni teintes, ni trait, ni séries (`themeTint`, `themeTintStrong`, `themeMark`, `themeSeries2`, `themeSeries3`) : la lecture les remplace par leur repli, le fond d'écran pour les teintes et le chrome pour le reste, et le Club garde ses couleurs (ADR 0015). Un rôle d'origine absent, ou tout rôle présent mais illisible, est refusé.

`wsThemeData` donne un `ColorScheme` explicite (`primary` = texte coloré, `primaryContainer` = chrome, `secondary` = accent, le reste fixe dans le Socle), une `ThemeExtension` `WsBrand` (chrome, accent et leurs encres, texte coloré, teintes, trait oblique et séries du Thème, états, Boîtes de chiffres), l'échelle typographique des Outils en Fjalla One et DM Sans, et les rayons du Socle. Le paquet ne dérive aucune couleur : la règle n'existe qu'en TypeScript, dans `@webisport/design` (ADR 0006).

Le relief doux est `WsTokens.shadowSoft`, une liste de deux `BoxShadow` à donner telle quelle à `BoxDecoration.boxShadow` ; l'ombre dure reste un seul `BoxShadow`, `WsTokens.shadowHard`, et celle du Bouton « Présent » `WsTokens.shadowHardSuccess`.

`inkOn(color)` rend l'encre d'une Étiquette dont le Club a choisi la couleur (secteur d'un partenaire, catégorie du wiki) : le blanc, l'encre foncée ou le noir pur, la première qui tient 4,5:1 (Fiche Étiquette). Sans couleur, l'Étiquette est neutre et ne l'appelle pas. Elle sert aussi sur les sept fonds qu'un auteur donne à sa publication, `WsTokens.postWhite`, `postRed`, `postBlack`, `postGreen`, `postPurple`, `postYellow` et `postBlue` (Fondation Couleur) : l'app traduit le nom enregistré par l'API (« Vert ») en l'une d'elles.

**Les liens d'un partenaire** ont leurs couleurs fixes, pour le logo et le mot : `WsTokens.partnerLinkCall`, `partnerLinkEmail`, `partnerLinkDirections`, `partnerLinkFacebook`, `partnerLinkInstagram`, `partnerLinkLinkedin`, `partnerLinkYoutube`, `partnerLinkTiktok`, `partnerLinkX` et `partnerLinkOther`. Elles se posent sur `WsTokens.surface`, et ne servent qu'à la fiche d'un partenaire (Fondation Couleur). Le site du partenaire prend `WsBrand.coloredText`, un réseau sans couleur `WsTokens.textMuted`.

**Les polices** s'emploient par `WsTokens.fontDisplay` et `WsTokens.fontText`, qui portent déjà le préfixe `packages/webisport_design/` sous lequel Flutter les enregistre dans une app : ne pas ajouter `package:` au `TextStyle`, ni écrire « DM Sans » à la main, qui donnerait la police du téléphone sans erreur.

**Les glyphes métier** (maillot, terrain, convocation, classement, résultats, score, cône, joueur) sont des SVG, au contour et en plein pour l'état actif ; `WsGlyphs` en donne les chemins. Les autres icônes sont Material Symbols Rounded, que l'app tire de `material_symbols_icons`.

```dart
SvgPicture.asset(
  WsGlyphs.convocation, // ou WsGlyphs.convocationFilled, pour l'onglet actif
  width: 24,
  height: 24,
  excludeFromSemantics: true, // le bouton ou le libellé la nomme
  colorFilter: ColorFilter.mode(brand.onChrome, BlendMode.srcIn),
);
```

Les fichiers `lib/src/*.g.dart`, `icones/` et `fonts/` sont générés par `pnpm design:tokens` et `pnpm polices` dans le dépôt : ne rien y modifier à la main. `consumer/` est une app d'essai : ses tests vérifient ce que reçoit une app qui tire le paquet. `resolved_theme.dart` et `theme_data.dart` sont écrits à la main ; `WsResolvedTheme.webisport` porte la version de la règle à la main, à aligner sur `RULE_VERSION` si elle change (un test le vérifie).
