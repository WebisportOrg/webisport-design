// La typographie française (`french-typography`), posée sur un texte écrit en caractères simples. Sans
// module de Node : elle se lit aussi dans le navigateur.

/** Ce qui ne se compose pas : le code et les balises, avec leurs adresses. */
const NOT_TEXT = /(<code\b[\s\S]*?<\/code>|<[^>]+>)/

/**
 * Le texte tel qu'il se montre : les Fiches s'écrivent avec des espaces et des apostrophes simples,
 * le site pose les insécables et l'apostrophe typographique. Prend du HTML ou du texte seul.
 */
export const typeset = (html: string) =>
  html
    .split(NOT_TEXT)
    .map((part, i) =>
      i % 2 === 1
        ? part
        : part
            .replace(/&#39;|'/g, '’')
            .replace(/« /g, '«\u00a0')
            .replace(/ (?=[»;:!?])/g, '\u00a0')
            .replace(/(\d) (?=(?:px|dp|pt|mm|ms|s|€|%)(?![\p{L}\d]))/gu, '$1\u00a0'),
    )
    .join('')
