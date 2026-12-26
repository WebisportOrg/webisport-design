// Les polices du paquet, vues d'une app qui le tire (#99) : chaque police que le Thème demande est au
// manifeste que Flutter construit pour l'app. Un nom absent ne lève rien, l'app prend celle du téléphone.
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:webisport_design/webisport_design.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  late Set<String> families;
  setUpAll(() async {
    final manifest = jsonDecode(await rootBundle.loadString('FontManifest.json')) as List;
    families = {for (final f in manifest.cast<Map<String, dynamic>>()) f['family'] as String};
  });

  test('WsTokens nomme les deux polices comme l’app les reçoit', () {
    expect(families, containsAll([WsTokens.fontDisplay, WsTokens.fontText]));
  });

  test('chaque style du Thème demande une police que l’app a', () {
    final theme = wsThemeData(WsResolvedTheme.webisport);
    final text = theme.textTheme;
    final brand = theme.extension<WsBrand>()!;
    final styles = <String, TextStyle?>{
      'displayLarge': text.displayLarge,
      'displayMedium': text.displayMedium,
      'displaySmall': text.displaySmall,
      'headlineLarge': text.headlineLarge,
      'headlineMedium': text.headlineMedium,
      'headlineSmall': text.headlineSmall,
      'titleLarge': text.titleLarge,
      'titleMedium': text.titleMedium,
      'titleSmall': text.titleSmall,
      'labelLarge': text.labelLarge,
      'labelMedium': text.labelMedium,
      'labelSmall': text.labelSmall,
      'bodyLarge': text.bodyLarge,
      'bodyMedium': text.bodyMedium,
      'bodySmall': text.bodySmall,
      'primaryTextTheme': theme.primaryTextTheme.bodyMedium,
      'barre': theme.appBarTheme.titleTextStyle,
      'Boîte de chiffres': brand.numberBoxTextStyle,
    };
    for (final MapEntry(key: name, value: style) in styles.entries) {
      expect(families, contains(style?.fontFamily), reason: name);
    }
  });
}
