// Ce que la chaîne écrit pour les garde-fous du paquet (ADR 0008, ticket #20). Dans un Support, la
// doc n'est pas là : la commande `webisport-design` lit donc dans `packages/design/rules/` ce que
// la chaîne en tire, sous le test de dérive.
// - `levels.json` : le niveau, les vérificateurs et la partie (Socle ou Gamme) de chaque règle des
//   trois `regles.md`. Repris de Katalyx (`chaine/niveaux.ts`).
// - `empty-words.yml` : la règle ast-grep des mots creux, écrite depuis le tableau de la Fiche
//   Rédaction, la seule source de la liste (récit 59).
// - `context-vocabulary.yml` : la règle ast-grep des termes « _Avoid_ », écrite depuis
//   `vocabulaire/avoid.json`, lui-même tiré de `webisport-context/CONTEXT.md` par `pnpm vocabulaire`
//   (récit 60).
import { codes, type Doc, tableauxNommes, texteVisible } from '../coherence/doc.ts'
import { reglesDe } from '../coherence/regles.ts'
import type { AvoidList } from './vocabulaire.ts'

export const RULES = 'packages/design/rules'
export const LEVELS = `${RULES}/levels.json`
export const EMPTY_WORDS_RULE = `${RULES}/empty-words.yml`
export const CONTEXT_VOCABULARY_RULE = `${RULES}/context-vocabulary.yml`
export const FICHE_REDACTION = 'socle/fondations/redaction.md'
const SECTION_MOTS_CREUX = 'Mots creux'

export interface RuleLevel {
  niveau: string
  verificateurs: string[]
  partie: string
}

/** Le contenu de `levels.json`, ou `undefined` sans `regles.md` (un dépôt d'essai). */
export function levelsJson(doc: Doc): string | undefined {
  const regles = reglesDe(doc)
  if (regles.length === 0) return undefined
  const niveaux: Record<string, RuleLevel> = {}
  for (const r of [...regles].sort((a, b) => (a.identifiant < b.identifiant ? -1 : 1)))
    niveaux[r.identifiant] = {
      niveau: r.niveau,
      verificateurs: r.verificateurs,
      partie: r.fichier.slice(0, r.fichier.indexOf('/')),
    }
  return `${JSON.stringify(niveaux, null, 2)}\n`
}

/** Les expressions du tableau « Mots creux » de la Fiche Rédaction, dans leur ordre. */
export function emptyWords(doc: Doc): string[] {
  const visible = texteVisible(doc.fichiers.get(FICHE_REDACTION) ?? '')
  const debut = visible.search(new RegExp(`^#{2,4} ${SECTION_MOTS_CREUX}\\s*$`, 'm'))
  if (debut < 0) return []
  const suite = visible.slice(debut).split('\n').slice(1).join('\n')
  const fin = suite.search(/^#{1,4} /m)
  const section = fin < 0 ? suite : suite.slice(0, fin)
  return tableauxNommes(section, ['Expression']).lignes.flatMap(({ cellules }) =>
    codes(cellules.Expression ?? ''),
  )
}

const ENTETE = (source: string) =>
  `# Généré par \`pnpm design:tokens\` depuis ${source} : ne pas modifier à la main.\n`

/** Une chaîne YAML entre apostrophes. */
const q = (texte: string) => `'${texte.replaceAll("'", "''")}'`

/** Une expression écrite en clair, pour une expression régulière Rust : mot entier, apostrophe
 * droite ou typographique, espaces quelconques. */
function motif(expression: string): string {
  return expression
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/['’]/g, "['’]")
    .replace(/\s+/g, '\\s+')
}

/** Où se lit un texte, par langage : les chaînes de Dart, de PHP, de JS et TSX et le texte JSX. */
const TEXTES: Record<string, string> = {
  dart: '  kind: string_literal\n',
  php: '  kind: string_content\n',
  tsx: '  any:\n    - kind: string_fragment\n    - kind: jsx_text\n',
}

/** Un document par langage : le nœud de texte, et les `conditions` qu'il doit remplir. */
function documents(id: string, message: string, conditions: string[]): string[] {
  return Object.entries(TEXTES).map(
    ([langage, noeud]) =>
      `id: ${id}/${langage}\nlanguage: ${langage}\nseverity: error\nmessage: ${q(message)}\nrule:\n${noeud}  all:\n${conditions.map((c) => `    - ${c}\n`).join('')}`,
  )
}

/** La règle `empty-words`, ou `undefined` si la Fiche Rédaction n'a pas sa liste. */
export function emptyWordsRule(doc: Doc): string | undefined {
  const mots = emptyWords(doc)
  if (mots.length === 0) return undefined
  const regex = `(?i)\\b(?:${mots.map(motif).join('|')})\\b`
  return `${ENTETE(`la Fiche Rédaction (docs/design-system/${FICHE_REDACTION})`)}# empty-words (Floor) : aucune expression de la liste fermée des mots creux (ADR 0009).\n${documents(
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
      const casse = /\p{Lu}/u.test(t.avoid) ? '' : '(?i)'
      const conditions = [`regex: ${q(`${casse}\\b${motif(t.avoid)}\\b`)}`]
      if (t.except.length > 0)
        conditions.push(`not: { regex: ${q(`(?i)\\b(?:${t.except.map(motif).join('|')})\\b`)} }`)
      conditions.push(`regex: ${q('\\p{L}\\s+\\p{L}')}`)
      return documents(
        `context-vocabulary/${t.slug}`,
        `context-vocabulary : « ${t.avoid} » est à éviter ; dire « ${t.use} » (webisport-context/CONTEXT.md), voir doc/socle/fondations/redaction.md`,
        conditions,
      )
    })
  return `${ENTETE(`vocabulaire/avoid.json (${avoid.source.repository}@${avoid.source.commit.slice(0, 7)}:${avoid.source.path})`)}# context-vocabulary (Reflex) : un terme « _Avoid_ » de CONTEXT.md est signalé (ADR 0009 ; récit 60).\n${docs.join('---\n')}`
}
