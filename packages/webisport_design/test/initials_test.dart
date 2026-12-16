// La règle des deux lettres (#24, #31) : les mêmes cas que le paquet npm, lus dans
// `packages/design/initiales/vecteurs.json`.
import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:webisport_design/webisport_design.dart';

void main() {
  final vectors =
      jsonDecode(File('../design/initiales/vecteurs.json').readAsStringSync())
          as Map<String, dynamic>;

  group('les deux lettres d’une personne (Fiche Portrait)', () {
    for (final v in (vectors['person'] as List).cast<Map<String, dynamic>>()) {
      test('« ${v['name']} » → « ${v['initials']} »', () {
        expect(personInitials(v['name'] as String), v['initials']);
      });
    }
  });

  group('les deux lettres d’un Club (Fondation Écusson)', () {
    for (final v in (vectors['club'] as List).cast<Map<String, dynamic>>()) {
      test('« ${v['name']} » → « ${v['initials']} »', () {
        expect(clubInitials(v['name'] as String), v['initials']);
      });
    }
  });
}
