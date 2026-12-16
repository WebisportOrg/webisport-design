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
const lower = (letter: string) => letter.toLocaleLowerCase('fr')
const letters = (word: string) => [...word].filter((c) => LETTER.test(c))

/** Les mots d'un nom, élision ôtée, sans ceux de `ignored` ni ceux qui n'ont aucune lettre. */
function words(name: string, ignored: Set<string>): string[] {
  return name
    .trim()
    .split(/\s+/u)
    .filter((word) => !ignored.has(lower(word)))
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
 * dernier mot du nom ; d'un seul mot, ses deux premières lettres. « Jean-Marc Aubry » → « JA ».
 */
export function personInitials(name: string): string {
  const all = words(name, PARTICLES)
  const first = all[0]
  if (!first) return ''
  const last = all.length > 1 ? all[all.length - 1] : undefined
  if (!last) return singleWord(first)
  return upper(letters(first)[0] ?? '') + upper(letters(last)[0] ?? '')
}

/**
 * Les initiales d'un Club : celles des deux premiers mots significatifs de son nom court ; d'un
 * seul mot, ses deux premières lettres. « FC Exemple » → « FE », « Exemple » → « Ex ».
 */
export function clubInitials(shortName: string): string {
  const [first, second] = words(shortName, CLUB_ARTICLES)
  if (!first) return ''
  if (!second) return singleWord(first)
  return upper(letters(first)[0] ?? '') + upper(letters(second)[0] ?? '')
}
