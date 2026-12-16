// La règle des deux lettres, écrite une seule fois (arbitrage de Victor, #24 ; #31). Celles d'une
// personne remplacent sa photo dans un Portrait (Fiche Portrait) ; celles d'un Club remplacent son
// Écusson sur un écran à l'identité Webisport (Fondation Écusson). Le paquet npm fait de même
// (`packages/design/src/initials/index.ts`), et les deux se vérifient sur
// `packages/design/initiales/vecteurs.json`. La casse vient de la règle, jamais du style. Une chaîne
// vide dit qu'aucune lettre n'est trouvée : le Portrait prend l'icône `person`.

/// Les particules d'un nom de personne, qui ne comptent pas (« Sonia de Keller » → « SK »).
const _particles = {'de', 'du', 'des', 'le', 'la', 'van', 'von', 'der', 'di', 'da'};

/// Les articles et « de » d'un nom de Club, qui ne comptent pas.
const _clubArticles = {'le', 'la', 'les', 'de', 'du', 'des'};

/// Une élision en tête de mot (« d'Alembert », « L'Étoile »), apostrophe droite ou typographique.
final _elision = RegExp('^[dlDL][\'’]');

/// Les lettres accentuées du français (et de quelques noms voisins) saisies en deux signes, une
/// lettre et un accent combinant, comme le font macOS et iOS : Dart n'a pas de normalisation NFC,
/// que le paquet npm applique (`String.normalize`). Cette table suffit aux noms des Supports ; une
/// lettre hors table garde son accent à part, qui n'est pas une lettre et ne compte pas.
const _decomposed = {
  'a\u{300}': 'à',
  'a\u{302}': 'â',
  'a\u{308}': 'ä',
  'e\u{301}': 'é',
  'e\u{300}': 'è',
  'e\u{302}': 'ê',
  'e\u{308}': 'ë',
  'i\u{302}': 'î',
  'i\u{308}': 'ï',
  'o\u{302}': 'ô',
  'o\u{308}': 'ö',
  'u\u{300}': 'ù',
  'u\u{302}': 'û',
  'u\u{308}': 'ü',
  'y\u{308}': 'ÿ',
  'c\u{327}': 'ç',
  'A\u{300}': 'À',
  'A\u{302}': 'Â',
  'A\u{308}': 'Ä',
  'E\u{301}': 'É',
  'E\u{300}': 'È',
  'E\u{302}': 'Ê',
  'E\u{308}': 'Ë',
  'I\u{302}': 'Î',
  'I\u{308}': 'Ï',
  'O\u{302}': 'Ô',
  'O\u{308}': 'Ö',
  'U\u{300}': 'Ù',
  'U\u{302}': 'Û',
  'U\u{308}': 'Ü',
  'Y\u{308}': 'Ÿ',
  'C\u{327}': 'Ç',
  'a\u{301}': 'á',
  'i\u{301}': 'í',
  'o\u{301}': 'ó',
  'u\u{301}': 'ú',
  'n\u{303}': 'ñ',
  'a\u{303}': 'ã',
  'o\u{303}': 'õ',
  'A\u{301}': 'Á',
  'I\u{301}': 'Í',
  'O\u{301}': 'Ó',
  'U\u{301}': 'Ú',
  'N\u{303}': 'Ñ',
  'A\u{303}': 'Ã',
  'O\u{303}': 'Õ',
};
final _combining = RegExp('[a-zA-Z][\u0300-\u036f]');

String _composed(String text) =>
    text.replaceAllMapped(_combining, (m) => _decomposed[m[0]] ?? m[0]!);

final _letter = RegExp(r'\p{L}', unicode: true);
final _spaces = RegExp(r'\s+', unicode: true);

List<String> _letters(String word) =>
    word.runes.map(String.fromCharCode).where(_letter.hasMatch).toList();

/// Les mots d'un nom, élision ôtée, sans ceux qui n'ont aucune lettre. Un mot de `ignored` n'est
/// ôté que suivi d'un autre : « Paul Le » garde « Le », qui est alors le nom.
List<String> _words(String name, Set<String> ignored) {
  final all = _composed(name).trim().split(_spaces);
  return [
        for (var i = 0; i < all.length; i++)
          if (i == all.length - 1 || !ignored.contains(all[i].toLowerCase())) all[i],
      ]
      .map((word) => word.replaceFirst(_elision, ''))
      .where((word) => _letters(word).isNotEmpty)
      .toList();
}

String _singleWord(String word) {
  final letters = _letters(word);
  return letters.first.toUpperCase() + (letters.length > 1 ? letters[1].toLowerCase() : '');
}

String _pair(String first, String second) =>
    _letters(first).first.toUpperCase() + _letters(second).first.toUpperCase();

/// Les initiales d'une personne : celle du prénom (le premier d'un prénom composé) et celle du
/// dernier mot du nom ; d'un seul mot, ses deux premières lettres, ou les initiales des deux
/// premières parties d'un prénom composé. « Jean-Marc Aubry » → « JA », « Jean-Marc » → « JM ».
String personInitials(String name) {
  final words = _words(name, _particles);
  if (words.isEmpty) return '';
  if (words.length == 1) {
    // Un prénom composé seul donne les initiales de ses deux premières parties (« Jean-Marc » → « JM »).
    final parts = words.first.split('-').where((p) => _letters(p).isNotEmpty).toList();
    return parts.length > 1 ? _pair(parts[0], parts[1]) : _singleWord(words.first);
  }
  return _pair(words.first, words.last);
}

/// Les initiales d'un Club : celles des deux premiers mots significatifs de son nom court ; d'un
/// seul mot, ses deux premières lettres. « FC Exemple » → « FE », « Exemple » → « Ex ».
String clubInitials(String shortName) {
  final words = _words(shortName, _clubArticles);
  if (words.isEmpty) return '';
  if (words.length == 1) return _singleWord(words.first);
  return _pair(words[0], words[1]);
}
