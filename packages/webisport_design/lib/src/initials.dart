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
final _letter = RegExp(r'\p{L}', unicode: true);
final _spaces = RegExp(r'\s+', unicode: true);

List<String> _letters(String word) =>
    word.runes.map(String.fromCharCode).where(_letter.hasMatch).toList();

List<String> _words(String name, Set<String> ignored) => name
    .trim()
    .split(_spaces)
    .where((word) => !ignored.contains(word.toLowerCase()))
    .map((word) => word.replaceFirst(_elision, ''))
    .where((word) => _letters(word).isNotEmpty)
    .toList();

String _singleWord(String word) {
  final letters = _letters(word);
  return letters.first.toUpperCase() + (letters.length > 1 ? letters[1].toLowerCase() : '');
}

String _pair(String first, String second) =>
    _letters(first).first.toUpperCase() + _letters(second).first.toUpperCase();

/// Les initiales d'une personne : celle du prénom (le premier d'un prénom composé) et celle du
/// dernier mot du nom ; d'un seul mot, ses deux premières lettres. « Jean-Marc Aubry » → « JA ».
String personInitials(String name) {
  final words = _words(name, _particles);
  if (words.isEmpty) return '';
  if (words.length == 1) return _singleWord(words.first);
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
