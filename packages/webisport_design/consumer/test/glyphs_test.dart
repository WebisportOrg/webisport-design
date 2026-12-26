// Les glyphes métier du paquet, vus d'une app qui le tire (#99) : chaque chemin de `WsGlyphs` se charge.
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:webisport_design/webisport_design.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('un glyphe se charge, au contour et en plein', () async {
    for (final path in [WsGlyphs.maillot, WsGlyphs.maillotFilled, WsGlyphs.convocation]) {
      expect(await rootBundle.loadString(path), contains('viewBox="0 0 24 24"'), reason: path);
    }
  });

  test('chaque tracé livré arrive dans l’app', () async {
    final manifest = await AssetManifest.loadFromAssetBundle(rootBundle);
    final files = Directory('../icones').listSync().map((f) => f.uri.pathSegments.last);
    expect(files, hasLength(16));
    for (final file in files) {
      expect(manifest.listAssets(), contains('packages/webisport_design/icones/$file'));
    }
  });
}
