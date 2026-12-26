// L'encre d'une Étiquette à la couleur du Club (#99) : les mêmes cas que le paquet npm, lus dans
// `packages/design/etiquette/vecteurs.json`.
import 'dart:convert';
import 'dart:io';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:webisport_design/webisport_design.dart';

Color _hex(String hex) => Color(0xFF000000 | int.parse(hex.substring(1), radix: 16));

void main() {
  final vectors =
      jsonDecode(File('../design/etiquette/vecteurs.json').readAsStringSync())
          as Map<String, dynamic>;

  for (final v in (vectors['tagInk'] as List).cast<Map<String, dynamic>>()) {
    test('${v['color']} → ${v['ink']} : ${v['why']}', () {
      expect(tagInk(_hex(v['color'] as String)), _hex(v['ink'] as String));
    });
  }
}
