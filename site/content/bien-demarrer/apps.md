---
rang: 3
nom: Un écran des apps
quand: Un joueur, une famille ou un bénévole l'ouvre sur son téléphone.
resume: Un écran Flutter, au Thème du Club dans une Application de Club. Le paquet Dart donne le ThemeData, les constantes et les polices, et aucun widget.
gamme: Outils
direction: Club-house
identite: celle du Club, ou Webisport dans une app sportive
---

## Tirer le paquet Dart

Dans le `pubspec.yaml`, par git, au tag de la version. Puis lancez `flutter pub get`.

```yaml
dependencies:
  webisport_design:
    git:
      url: https://github.com/WebisportOrg/webisport-design.git
      ref: v{{version}}
      path: packages/webisport_design
```

## Installer les garde-fous et le skill

Ils viennent du paquet npm, et lisent le Dart. Dans une app sportive à l'identité Webisport, prenez `--identite webisport`.

```sh
npm install --save-dev --save-exact @webisport/design@{{version}}
npx webisport-design init --gamme outils --identite club
```

## Donner son Thème à l'app

`json` est le Thème résolu du Club, lu en cache. L'app ne calcule aucune couleur.

```dart
import 'package:webisport_design/webisport_design.dart';

final theme = WsResolvedTheme.fromJson(json);
MaterialApp(theme: wsThemeData(theme));
```

## Figer le Thème de mise en service

C'est celui que l'app emploie avant d'avoir lu le Thème résolu en ligne. La même règle le calcule depuis les deux couleurs du Club ; ici, celles d'un Thème de référence.

```sh
npx webisport-design deriver --couleur-1 '{{couleur-1}}' --couleur-2 '{{couleur-2}}' --sortie theme-de-mise-en-service.json
```

## Écrire l'écran d'après les Fiches

La rubrique « Plateformes » d'une Fiche nomme le widget des apps et ses mesures propres. Un rôle du Club se lit dans `WsBrand`, une valeur fixe dans `WsTokens`.

```dart
final brand = Theme.of(context).extension<WsBrand>()!;
return Container(
  padding: const EdgeInsets.all(WsTokens.space16),
  decoration: BoxDecoration(
    color: WsTokens.surface,
    borderRadius: BorderRadius.circular(WsTokens.radiusCard),
    boxShadow: WsTokens.shadowSoft,
  ),
  child: Text('Convocation envoyée', style: TextStyle(color: brand.coloredText)),
);
```

## Prendre ses icônes

Material Symbols Rounded vient du paquet pub `material_symbols_icons`, à une version épinglée. Les glyphes métier (maillot, terrain, convocation…) viennent de `webisport_design`, en SVG, avec `flutter_svg`.

```dart
const Icon(Symbols.notifications_rounded, weight: 400);
SvgPicture.asset(
  WsGlyphs.convocation,
  width: 24,
  height: 24,
  excludeFromSemantics: true, // le bouton ou le libellé la nomme
  colorFilter: ColorFilter.mode(brand.onChrome, BlendMode.srcIn),
);
```

## Vérifier

Une cible fait au moins 48 × 48 dp, et l'écran tient quand le texte double. Une fois tout vert, [faites relire](/bien-demarrer/agent/#faire-relire) avant d'ouvrir la PR.

```sh
flutter analyze
npm run design:check
```

## Ensuite

- [Enveloppe](/outils/enveloppe/), l'en-tête, la navigation basse, le Menu et le grand écran
- [Sélecteur de jours](/outils/selecteur-de-jours/) et [Décompte des présences](/outils/decompte-des-presences/), les deux pièces propres à l'app
- [Signatures](/socle/signatures/), le coin, les bandes et l'ombre dure
- [Accessibilité](/socle/accessibilite/), les cibles et l'agrandissement
- [Thèmes de Club](/themes-de-club/), ce que l'app reçoit
