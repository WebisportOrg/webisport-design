// `@webisport/design/initials` : la règle des deux lettres, écrite une seule fois (arbitrage de
// Victor, #24 ; #31). Celles d'une personne remplacent sa photo dans un Portrait (Fiche Portrait) ;
// celles d'un Club remplacent son Écusson sur un écran à l'identité Webisport (Fondation Écusson).
// Le paquet Dart `webisport_design` fait de même (`lib/src/initials.dart`), et les deux se vérifient
// sur `initiales/vecteurs.json`. La casse vient de la règle, jamais du style : la première lettre
// est une capitale, la seconde une capitale si elle est l'initiale d'un autre mot, une minuscule
// sinon. Une chaîne vide dit qu'aucune lettre n'est trouvée : le Portrait prend l'icône `person`.
// Sans module de Node : il tourne dans le navigateur comme dans Node.

/** Les particules d'un nom de personne, qui ne comptent pas (« Sonia de Keller » → « SK »). */
const PARTICLES = new Set(['de', 'du', 'des', 'le', 'la', 'van', 'von', 'der', 'di', 'da'])

/** Les articles et « de » d'un nom de Club, qui ne comptent pas (« Racing Club de la Plaine » → « RC »). */
const CLUB_ARTICLES = new Set(['le', 'la', 'les', 'de', 'du', 'des'])

/** Une élision en tête de mot (« d'Alembert », « L'Étoile »), apostrophe droite ou typographique. */
const ELISION = /^[dl]['’]/iu
const LETTER = /\p{L}/u

const upper = (letter: string) => letter.toLocaleUpperCase('fr')
/** Les initiales de deux mots, en capitales. */
const pair = (first: string, second: string) =>
  upper(letters(first)[0] ?? '') + upper(letters(second)[0] ?? '')
const lower = (letter: string) => letter.toLocaleLowerCase('fr')
const letters = (word: string) => [...word].filter((c) => LETTER.test(c))

/**
 * Les mots d'un nom, en forme composée (NFC : un « É » saisi en deux signes reste une lettre),
 * élision ôtée, sans ceux qui n'ont aucune lettre. Un mot de `ignored` n'est ôté que suivi d'un
 * autre : « Paul Le » garde « Le », qui est alors le nom.
 */
function words(name: string, ignored: Set<string>): string[] {
  const all = name.normalize('NFC').trim().split(/\s+/u)
  return all
    .filter((word, i) => i === all.length - 1 || !ignored.has(lower(word)))
    .map((word) => word.replace(ELISION, ''))
    .filter((word) => letters(word).length > 0)
}

/** Les deux premières lettres d'un mot seul (« Nadia » → « Na »), ou sa seule lettre. */
function singleWord(word: string): string {
  const [first = '', second = ''] = letters(word)
  return upper(first) + lower(second)
}

/**
 * Les initiales d'une personne : celle du prénom (le premier d'un prénom composé) et celle du
 * dernier mot du nom ; d'un seul mot, ses deux premières lettres, ou les initiales des deux premières
 * parties d'un prénom composé. « Jean-Marc Aubry » → « JA », « Jean-Marc » → « JM ».
 */
export function personInitials(name: string): string {
  const all = words(name, PARTICLES)
  const [first] = all
  if (!first) return ''
  if (all.length === 1) {
    // Un prénom composé seul donne les initiales de ses deux premières parties (« Jean-Marc » → « JM »).
    const [part, next] = first.split('-').filter((p) => letters(p).length > 0)
    return part && next ? pair(part, next) : singleWord(first)
  }
  return pair(first, all[all.length - 1] ?? '')
}

/**
 * Les initiales d'un Club : celles des deux premiers mots significatifs de son nom court ; d'un
 * seul mot, ses deux premières lettres. « FC Exemple » → « FE », « Exemple » → « Ex ».
 */
export function clubInitials(shortName: string): string {
  const [first, second] = words(shortName, CLUB_ARTICLES)
  if (!first) return ''
  if (!second) return singleWord(first)
  return pair(first, second)
}
