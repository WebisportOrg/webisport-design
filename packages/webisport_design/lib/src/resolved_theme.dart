// Le Thème résolu d'un Club (ADR 0004 et 0006), tel que la règle de dérivation l'écrit en JSON :
// dans `parametres-club`, exposé par `/v2/club/infos`, ou figé au build comme Thème de mise en
// service par `webisport-design deriver`. Le paquet le lit, il ne dérive rien : toute couleur
// vient de la règle, la seule, en TypeScript.
import 'dart:ui' show Color;

import 'tokens.g.dart';

/// Les rôles de marque d'un Support : ceux d'un Club, ou ceux de l'identité Webisport.
class WsResolvedTheme {
  const WsResolvedTheme({
    required this.version,
    required this.chrome,
    required this.onChrome,
    required this.accent,
    required this.onAccent,
    required this.coloredText,
    required this.chromeIsFallback,
    required this.accentNearWhite,
  });

  /// L'identité Webisport, passée par la même règle (récit 27).
  static const WsResolvedTheme webisport = WsResolvedTheme(
    version: 3,
    chrome: WsWebisportTheme.chrome,
    onChrome: WsWebisportTheme.onChrome,
    accent: WsWebisportTheme.accent,
    onAccent: WsWebisportTheme.onAccent,
    coloredText: WsWebisportTheme.coloredText,
    chromeIsFallback: false,
    accentNearWhite: false,
  );

  /// Lit le JSON d'un Thème résolu. Lève une [FormatException] si un rôle manque ou n'est pas un
  /// `#rrggbb` : l'Application de Club garde alors son Thème de mise en service.
  factory WsResolvedTheme.fromJson(Map<String, Object?> json) {
    Color color(String role) {
      final value = json[role];
      if (value is! String || !RegExp(r'^#[0-9a-fA-F]{6}$').hasMatch(value)) {
        throw FormatException('Thème résolu : $role absent ou hors #rrggbb', value);
      }
      return Color(0xFF000000 | int.parse(value.substring(1), radix: 16));
    }

    bool flag(String name) {
      final value = json[name];
      if (value is! bool) throw FormatException('Thème résolu : $name absent', value);
      return value;
    }

    final version = json['version'];
    if (version is! int) throw FormatException('Thème résolu : version absente', version);
    return WsResolvedTheme(
      version: version,
      chrome: color('chrome'),
      onChrome: color('onChrome'),
      accent: color('accent'),
      onAccent: color('onAccent'),
      coloredText: color('coloredText'),
      chromeIsFallback: flag('chromeIsFallback'),
      accentNearWhite: flag('accentNearWhite'),
    );
  }

  /// La version de la règle qui l'a calculé.
  final int version;

  /// Le chrome, en aplat exact (Signature 3).
  final Color chrome;

  /// L'encre sur le chrome.
  final Color onChrome;

  /// L'accent, en aplat exact, rare.
  final Color accent;

  /// L'encre sur l'accent.
  final Color onAccent;

  /// Le texte coloré, dérivé du chrome et tenu à l'AA sur les fonds clairs et les lavis des Avis.
  final Color coloredText;

  /// Le chrome a pris le neutre foncé du Socle.
  final bool chromeIsFallback;

  /// L'accent est quasi blanc.
  final bool accentNearWhite;
}
