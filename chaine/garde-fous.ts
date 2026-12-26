// Ce que la chaîne écrit pour les garde-fous du paquet (ADR 0008, ticket #20). Dans un Support, la
// doc n'est pas là : la commande `webisport-design` lit donc dans `packages/design/rules/` ce que
// la chaîne en tire, sous le test de dérive.
// - `levels.json` : le niveau, les vérificateurs et la partie (Socle ou Gamme) de chaque règle des
//   trois `regles.md`. Repris de Katalyx (`chaine/niveaux.ts`).
// - `empty-words.yml` : la règle ast-grep des mots creux, écrite depuis le tableau de la Fiche
//   Rédaction, la seule source de la liste (récit 59).
// - `context-vocabulary.yml` : la règle ast-grep des termes « _Avoid_ », écrite depuis
//   `vocabulaire/avoid.json`, lui-même tiré de `webisport-context/GLOSSARY.md` par `pnpm vocabulaire`
//   (récit 60).
// - `gradient-or-glow.yml` : la règle ast-grep des ombres, écrite par `chaine/ombres.ts`.
import { codes, type Doc, namedTables, visibleText } from '../coherence/doc.ts'
import { rulesOf } from '../coherence/regles.ts'
import type { AvoidList } from './vocabulaire.ts'

export const RULES = 'packages/design/rules'
export const LEVELS = `${RULES}/levels.json`
export const EMPTY_WORDS_RULE = `${RULES}/empty-words.yml`
export const CONTEXT_VOCABULARY_RULE = `${RULES}/context-vocabulary.yml`
export const GRADIENT_OR_GLOW_RULE = `${RULES}/gradient-or-glow.yml`
export const WRITING_SHEET = 'socle/fondations/redaction.md'
const EMPTY_WORDS_SECTION = 'Mots creux'

export interface RuleLevel {
  niveau: string
  verificateurs: string[]
  partie: string
}

/** Le contenu de `levels.json`, ou `undefined` sans `regles.md` (un dépôt d'essai). */
export function levelsJson(doc: Doc): string | undefined {
  const rules = rulesOf(doc)
  if (rules.length === 0) return undefined
  const levels: Record<string, RuleLevel> = {}
  for (const r of [...rules].sort((a, b) => (a.identifiant < b.identifiant ? -1 : 1)))
    levels[r.identifiant] = {
      niveau: r.niveau,
      verificateurs: r.verificateurs,
      partie: r.fichier.slice(0, r.fichier.indexOf('/')),
    }
  return `${JSON.stringify(levels, null, 2)}\n`
}

/** Les expressions du tableau « Mots creux » de la Fiche Rédaction, dans leur ordre. */
export function emptyWords(doc: Doc): string[] {
  const isVisible = visibleText(doc.fichiers.get(WRITING_SHEET) ?? '')
  const start = isVisible.search(new RegExp(`^#{2,4} ${EMPTY_WORDS_SECTION}\\s*$`, 'm'))
  if (start < 0) return []
  const next = isVisible.slice(start).split('\n').slice(1).join('\n')
  const end = next.search(/^#{1,4} /m)
  const section = end < 0 ? next : next.slice(0, end)
  return namedTables(section, ['Expression']).lignes.flatMap(({ cellules: cells }) =>
    codes(cells.Expression ?? ''),
  )
}

const HEADER = (source: string) =>
  `# Généré par \`pnpm design:tokens\` depuis ${source} : ne pas modifier à la main.\n`

/** Une chaîne YAML entre apostrophes. */
export const q = (text: string) => `'${text.replaceAll("'", "''")}'`

/** Une expression écrite en clair, pour une expression régulière Rust : mot entier, apostrophe
 * droite ou typographique, espaces quelconques. */
function pattern(expression: string): string {
  return expression
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/['’]/g, "['’]")
    .replace(/\s+/g, '\\s+')
}

/** Où se lit un texte, par langage : les chaînes de Dart, de PHP, de JS et TSX et le texte JSX. */
const TEXTS: Record<string, string> = {
  dart: '  kind: string_literal\n',
  php: '  kind: string_content\n',
  tsx: '  any:\n    - kind: string_fragment\n    - kind: jsx_text\n',
}

/** Un document par langage : le nœud de texte, et les `conditions` qu'il doit remplir. */
function documents(id: string, message: string, conditions: string[]): string[] {
  return Object.entries(TEXTS).map(
    ([language, node]) =>
      `id: ${id}/${language}\nlanguage: ${language}\nseverity: error\nmessage: ${q(message)}\nrule:\n${node}  all:\n${conditions.map((c) => `    - ${c}\n`).join('')}`,
  )
}

/** La règle `empty-words`, ou `undefined` si la Fiche Rédaction n'a pas sa liste. */
export function emptyWordsRule(doc: Doc): string | undefined {
  const words = emptyWords(doc)
  if (words.length === 0) return undefined
  const regex = `(?i)\\b(?:${words.map(pattern).join('|')})\\b`
  return `${HEADER(`la Fiche Rédaction (docs/design-system/${WRITING_SHEET})`)}# empty-words (Floor) : aucune expression de la liste fermée des mots creux (ADR 0009).\n${documents(
    'empty-words',
    'empty-words : mot creux de la liste fermée ; dire ce qui se passe, sans promesse ni remplissage, voir doc/socle/fondations/redaction.md',
    [`regex: ${q(regex)}`],
  ).join('---\n')}`
}

/** La règle `context-vocabulary` : un document par terme et par langage, pour nommer le terme. */
export function contextVocabularyRule(avoid: AvoidList): string {
  const docs = avoid.terms
    .filter((t) => t.lint)
    .flatMap((t) => {
      const letterCase = /\p{Lu}/u.test(t.avoid) ? '' : '(?i)'
      const conditions = [`regex: ${q(`${letterCase}\\b${pattern(t.avoid)}\\b`)}`]
      if (t.except.length > 0)
        conditions.push(`not: { regex: ${q(`(?i)\\b(?:${t.except.map(pattern).join('|')})\\b`)} }`)
      conditions.push(`regex: ${q('\\p{L}\\s+\\p{L}')}`)
      return documents(
        `context-vocabulary/${t.slug}`,
        `context-vocabulary : « ${t.avoid} » est à éviter ; dire « ${t.use} » (webisport-context/GLOSSARY.md), voir doc/socle/fondations/redaction.md`,
        conditions,
      )
    })
  return `${HEADER(`vocabulaire/avoid.json (${avoid.source.repository}@${avoid.source.commit.slice(0, 7)}:${avoid.source.path})`)}# context-vocabulary (Reflex) : un terme « _Avoid_ » de GLOSSARY.md est signalé (ADR 0009 ; récit 60).\n${docs.join('---\n')}`
}
