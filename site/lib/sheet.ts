// Le module de lecture de Fiche (spec #78, ADR 0017) : une Fiche de `docs/design-system/` entre, un
// modèle de page sort. Les pages du site ne lisent jamais le Markdown elles-mêmes ; elles mettent en
// page les blocs typés que ce module leur donne. Il donne aussi l'inventaire de toutes les Fiches
// (l'arbre, l'index), les règles d'une partie et le Glossaire.
//
// Ce qu'il fait au texte, et rien d'autre : il lit l'en-tête, découpe les rubriques (`##`) en blocs,
// extrait les règles en données, lit les tableaux de jetons avec leur famille, fait un bloc de chaque
// balise d'exemple, isole « Migration », masque l'histoire des arbitrages et réécrit les liens. Le site ajoute la mise en scène, jamais un
// second texte. Repris de Katalyx (`site/lib/fiche.ts`), identifiants en anglais.
//
// Ce qui est masqué :
// - une parenthèse qui ne contient que des renvois (ADR, issue, arbitrage) ; dès qu'elle porte une
//   information, elle reste entière ;
// - les colonnes « Provenance » et « Source » ;
// - les sous-titres « Tranché » et « Pistes écartées », jusqu'au titre suivant ;
// - ce qu'une Fiche met entre `<!-- provenance:debut -->` et `<!-- provenance:fin -->`, pour une
//   phrase qui raconte d'où vient une valeur. Une balise en début de ligne est seule sur sa ligne.
//
// Ajouter une sorte de bloc : un membre de plus dans `Block`, reconnu dans `split`, puis rendu par
// `site/components/blocks.tsx`.
import { posix } from 'node:path'
import { Marked, type Token, type Tokens } from 'marked'
import {
  anchorOf,
  capitalized,
  DOC_ROOT,
  type Doc,
  FOLDERS,
  fileName,
  frontMatter,
  list,
  MIGRATION,
  PARTS,
  type Part,
  partOf,
  RANGES,
  type SheetType,
  sheets,
  text,
} from '../../coherence/doc.ts'
import { readTags, type Tag } from '../../coherence/exemples.ts'
import { readInventory } from '../../coherence/inventaires.ts'
import { RULES_HEADER } from '../../coherence/regles.ts'
import designPackage from '../../packages/design/package.json' with { type: 'json' }

export { PARTS, type Part }
export type Kind = SheetType
export type Level = 'Floor' | 'Reflex' | 'Finish'

/** La version du paquet : celle que le site documente (récit 14). */
export const VERSION: string = designPackage.version
/** Une `0.x` est une préversion : le site le dit, et n'est pas indexé (récits 14 et 68). */
export const IS_PREVIEW = VERSION.startsWith('0.')
export const REPOSITORY = 'https://github.com/WebisportOrg/webisport-design'
/** La racine des fichiers du dépôt sur GitHub, au tag de la version documentée. */
export const GITHUB = `${REPOSITORY}/blob/v${VERSION}/`

export const KINDS: readonly Kind[] = ['fondation', 'composant', 'modele']
export const UPCOMING = 'À venir'

export interface Rule {
  kind: 'Règle' | 'À faire' | 'À éviter'
  level: Level
  checkers: string
  identifier?: string
  /** L'énoncé, en HTML, commençant par une majuscule. */
  html: string
}

export interface Table {
  /** Les cellules en HTML. */
  headers: string[]
  rows: string[][]
  /** Les cellules en texte, sans accents graves : les valeurs des jetons. */
  raw: string[][]
}

export type Block =
  | { type: 'html'; html: string }
  | { type: 'subtitle'; title: string; anchor: string }
  | { type: 'rules'; rules: Rule[] }
  | { type: 'tokens'; family: string; table: Table }
  | { type: 'table'; table: Table }
  | { type: 'code'; language: string; code: string }
  /** Un exemple de `site/examples/`, là où sa balise le pose (récit 28). */
  | ({ type: 'example' } & Tag)

export interface Section {
  /** `01`, `02`… dans l'ordre de la Fiche. */
  number: string
  title: string
  /** L'ancre que GitHub donne au titre : un lien `fiche.md#ancre` mène au même endroit. */
  anchor: string
  blocks: Block[]
}

export interface SheetPage {
  part: Part
  kind: Kind
  slug: string
  /** Son adresse dans le site. */
  address: string
  /** La Fiche source sur GitHub. */
  source: string
  name: string
  status: string
  /** Le résumé, en HTML. */
  summary: string
  identifiers: string[]
  platforms: string[]
  /** Les rôles du Thème de Club que la Fiche emploie. */
  theme: string[]
  /** Le nom de la remplaçante d'une Fiche Dépréciée (champ `remplacant` de l'en-tête). */
  replacement?: string
  /** Le nom du Composant sur chaque plateforme, lu dans la rubrique « Plateformes » (récit 33). */
  platformNames: { platform: string; name: string }[]
  sections: Section[]
  /** L'exemple de sa première balise : l'aperçu en tête de la page (récit 27). */
  preview?: Tag
  /** Ce que la Fiche remplace, hors des rubriques numérotées. */
  migration?: Omit<Section, 'number'>
  /** Les règles Floor de la Fiche : « Ce qui ne se négocie pas » (récit 20). */
  floor: { do: Rule[]; avoid: Rule[] }
}

export interface RulesPage {
  part: Part
  address: string
  source: string
  title: string
  introduction: Block[]
  sections: Section[]
}

export interface Entry {
  part: Part
  kind: Kind
  slug: string
  name: string
  /** Le statut de la Fiche, ou « À venir » pour une P1 ou une P2 de l'inventaire sans Fiche. */
  status: string
  /** Le résumé, en HTML. */
  summary: string
  /** L'adresse de sa page ; aucune pour un élément à venir. */
  address?: string
  /** La priorité d'un élément à venir. */
  priority?: string
}

export interface Context {
  /** La racine des fichiers du dépôt sur GitHub. */
  github: string
}

// --- Adresses -------------------------------------------------------------------------------------

export const addressOf = (part: Part, slug: string) => `/${part}/${slug}/`
/** Les règles entières d'une partie. `/socle/regles/` est la page de la Fiche « Règles ». */
export const rulesAddress = (part: Part) => addressOf(part, 'toutes-les-regles')

const SHEET =
  /^docs\/design-system\/(socle|outils|publication)\/(?:fondations|composants|modeles)\/([^/]+)\.md$/
const RULES = /^docs\/design-system\/(socle|outils|publication)\/regles\.md$/
/** Un fichier de ce dépôt cité par son adresse sur GitHub, sur une branche. */
const ON_BRANCH = `${REPOSITORY}/blob/main/`

/** Un lien de la doc : une Fiche ou des règles vers leur page, le reste vers GitHub, au tag. */
function rewrite(href: string, from: string, github: string): string {
  const onBranch = href.startsWith(ON_BRANCH)
  if (!onBranch && /^([a-z][a-z+.-]*:|#)/i.test(href)) return href
  const i = href.indexOf('#')
  const [path, hash] = i < 0 ? [href, ''] : [href.slice(0, i), href.slice(i)]
  const target = onBranch
    ? path.slice(ON_BRANCH.length)
    : posix.normalize(posix.join(posix.dirname(from), path))
  const sheet = SHEET.exec(target)
  if (sheet) return `${addressOf(sheet[1] as Part, sheet[2] ?? '')}${hash}`
  const rules = RULES.exec(target)
  if (rules) return `${rulesAddress(rules[1] as Part)}${hash}`
  return `${github}${target}${hash}`
}

// --- Ce qui est masqué ----------------------------------------------------------------------------

/** Les sous-titres d'une rubrique qui racontent un arbitrage : masqués jusqu'au titre suivant. */
const HISTORY = /^(Tranché|Pistes (écartées|tranchées)|Ce qui a été écarté)$/
const HIDDEN_COLUMNS = new Set(['Provenance', 'Source'])
const PROVENANCE = /<!--\s*provenance:debut\s*-->[\s\S]*?<!--\s*provenance:fin\s*-->/g

/** Une issue : `#24`, `plugin-webisport#160`, `[#45](https://…)`. */
const ISSUE = String.raw`(?:[\w-]*#\d+|\[[\w-]*#\d+\]\([^)\s]+\))`
const ADR = String.raw`ADR \d{4}(?:(?:, | et )\d{4})*(?: de Webigestion)?`
/** Un renvoi seul. Tout autre mot dans la parenthèse est une information : elle reste entière. */
const REFERENCE = [
  ADR,
  String.raw`amendement(?: de l['’]${ADR})?`,
  ISSUE,
  String.raw`(?:arbitrage|tranchée?s?|décision) (?:de|par|du) (?:Victor|propriétaire du produit)`,
  String.raw`arbitrage de l['’]issue ${ISSUE}`,
  String.raw`(?:conseil|spec|ticket) ${ISSUE}`,
  String.raw`récits? \d+(?:(?:, | et )\d+)*`,
  'ticket des tracés',
  String.raw`(?:relev(?:é|ée|és|ées) (?:sur|dans) le )?prototype de Webigestion`,
  String.raw`relev(?:é|ée|és|ées) par la QA de ${ISSUE}`,
  String.raw`capture [A-Z]\d+`,
  // Une ligne d'un prototype de direction : `O:l.226-235`.
  String.raw`[OP]:l\.\d+(?:-\d+)?`,
  'identique en P',
].join('|')
const REFERENCES_ONLY = String.raw`\s*\((?:${REFERENCE})(?:\s*[,;]\s*(?:${REFERENCE}))*\)`
/** Le code d'abord, pour le rendre tel quel. */
const CODE_OR_REFERENCES = new RegExp(
  String.raw`(\`\`\`[\s\S]*?\`\`\`|\`[^\`\n]*\`)|${REFERENCES_ONLY}`,
  'g',
)

const withoutHistory = (md: string) =>
  md
    .replace(PROVENANCE, '')
    .replace(CODE_OR_REFERENCES, (_, code: string | undefined) => code ?? '')

// --- La typographie française (`french-typography`) ------------------------------------------------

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

// --- La lecture -----------------------------------------------------------------------------------

const RULE =
  /^\*\*(Règle|À faire|À éviter)\*\* · (Floor|Reflex|Finish) · ([^:`]+?)(?: `([^`]+)`)? : ([\s\S]*)$/

/** `from` : le chemin du fichier lu, depuis la racine du dépôt. */
function parser(from: string, github: string) {
  const md = new Marked({
    gfm: true,
    walkTokens(t) {
      if (t.type === 'link') t.href = rewrite(t.href, from, github)
    },
  })
  const inline = (s: string) => typeset(md.parseInline(withoutHistory(s)) as string)
  const block = (tokens: Token[]) => typeset(md.parser(tokens))
  return { md, inline, block }
}

/** Une cellule en texte : sans accents graves, un lien réduit à son libellé. */
const plainText = (md: string) => md.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[`*]/g, '')

function readTable(t: Tokens.Table, inline: (s: string) => string): Table {
  const kept = t.header.flatMap((c, i) => (HIDDEN_COLUMNS.has(c.text) ? [] : [i]))
  return {
    headers: kept.map((i) => inline(t.header[i]?.text ?? '')),
    rows: t.rows.map((r) => kept.map((i) => inline(r[i]?.text ?? ''))),
    raw: t.rows.map((r) => kept.map((i) => plainText(r[i]?.text ?? ''))),
  }
}

/** Un tableau de `regles.md`, si c'en est un : chaque ligne est une règle. */
function readRulesTable(t: Tokens.Table, inline: (s: string) => string): Rule[] | undefined {
  const headers = t.header.map((c) => c.text)
  if (!RULES_HEADER.every((h) => headers.includes(h))) return undefined
  return t.rows.map((r) => {
    const cell = (h: string) => r[headers.indexOf(h)]?.text ?? ''
    return {
      kind: 'Règle',
      level: cell('Niveau') as Level,
      checkers: cell('Vérificateur'),
      identifier: plainText(cell('Identifiant')),
      html: inline(cell('Énoncé')),
    }
  })
}

/** Une liste, découpée en suites de puces ordinaires et de règles, dans l'ordre. */
function splitList(
  items: Tokens.List,
  { inline, block }: Pick<ReturnType<typeof parser>, 'inline' | 'block'>,
): Block[] {
  type Run = { rules: Rule[] } | { items: Tokens.ListItem[]; start: number }
  const runs: Run[] = []
  const first = typeof items.start === 'number' ? items.start : 1
  items.items.forEach((item, i) => {
    const m = RULE.exec(item.text)
    const last = runs.at(-1)
    if (m) {
      const rule: Rule = {
        kind: m[1] as Rule['kind'],
        level: m[2] as Level,
        checkers: (m[3] ?? '').trim(),
        ...(m[4] ? { identifier: m[4] } : {}),
        html: inline(capitalized((m[5] ?? '').trim())),
      }
      if (last && 'rules' in last) last.rules.push(rule)
      else runs.push({ rules: [rule] })
    } else if (last && 'items' in last) last.items.push(item)
    else runs.push({ items: [item], start: first + i })
  })
  return runs.map((r) =>
    'rules' in r
      ? { type: 'rules', rules: r.rules }
      : { type: 'html', html: block([{ ...items, start: r.start, items: r.items }]) },
  )
}

interface Document {
  title?: string
  /** Ce qui précède la première rubrique. */
  introduction: Block[]
  sections: Section[]
}

/** Les rubriques d'un texte de la doc, et leurs blocs. */
function split(body: string, from: string, github: string): Document {
  const { md, inline, block } = parser(from, github)
  const tokens: Token[] = md.lexer(withoutHistory(body))
  md.walkTokens(tokens, (t) => {
    if (t.type === 'link') (t as Tokens.Link).href = rewrite((t as Tokens.Link).href, from, github)
  })

  const result: Document = { introduction: [], sections: [] }
  const seen = new Map<string, number>()
  const uniqueAnchor = (title: string) => {
    const base = anchorOf(title)
    const n = seen.get(base) ?? 0
    seen.set(base, n + 1)
    return n === 0 ? base : `${base}-${n}`
  }
  let blocks = result.introduction
  let family: string | undefined
  let hidden = false

  for (const t of tokens) {
    if (t.type === 'heading') {
      const written = plainText((t as Tokens.Heading).text).trim()
      const anchor = uniqueAnchor(written)
      const title = typeset(written)
      if (t.depth === 1) result.title = title
      else if (t.depth === 2) {
        blocks = []
        const number = String(result.sections.length + 1).padStart(2, '0')
        result.sections.push({ number, title, anchor, blocks })
        hidden = false
      } else {
        hidden = HISTORY.test(written)
        if (!hidden) blocks.push({ type: 'subtitle', title, anchor })
      }
      continue
    }
    if (hidden || t.type === 'space') continue
    if (t.type === 'html') {
      const start = /jetons:debut\s+([\w-]+)/.exec(t.raw)
      if (start) family = start[1]
      else if (/jetons:fin/.test(t.raw)) family = undefined
      blocks.push(...readTags(t.raw).map((tag): Block => ({ type: 'example', ...tag })))
      continue
    }
    if (t.type === 'table') {
      const rules = readRulesTable(t as Tokens.Table, inline)
      if (rules) {
        blocks.push({ type: 'rules', rules })
        continue
      }
      const table = readTable(t as Tokens.Table, inline)
      blocks.push(family ? { type: 'tokens', family, table } : { type: 'table', table })
      continue
    }
    if (t.type === 'code') {
      const code = t as Tokens.Code
      blocks.push({ type: 'code', language: code.lang ?? '', code: code.text })
      continue
    }
    if (t.type === 'list') {
      blocks.push(...splitList(t as Tokens.List, { inline, block }))
      continue
    }
    blocks.push({ type: 'html', html: block([t]) })
  }
  return result
}

/** Les noms du tableau « Plateformes » : le premier mot en code de chaque cellule « Nom ». */
function readPlatformNames(sections: Section[]): SheetPage['platformNames'] {
  return sections
    .flatMap((s) => s.blocks)
    .flatMap((b) => {
      if (b.type !== 'table') return []
      const [platform, name] = ['Plateforme', 'Nom'].map((h) => b.table.headers.indexOf(h))
      if (platform === undefined || name === undefined || platform < 0 || name < 0) return []
      return b.table.rows.flatMap((row, i) => {
        const first = /<code>([^<]+)<\/code>/.exec(row[name] ?? '')?.[1]
        const decoded = first?.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
        return decoded ? [{ platform: b.table.raw[i]?.[platform] ?? '', name: decoded }] : []
      })
    })
}

/** Le modèle de page d'une Fiche, depuis son chemin dans `docs/design-system/` et son Markdown. */
export function readSheet(
  path: string,
  source: string,
  { github = GITHUB }: Partial<Context> = {},
): SheetPage {
  const [, folder = '', file = ''] = path.split('/')
  const part = partOf(path)
  const kind = FOLDERS[folder]
  if (!part || !kind) throw new Error(`${path} : ce n’est pas une Fiche`)
  const slug = file.replace(/\.md$/, '')
  const from = `${DOC_ROOT}/${path}`
  const header = frontMatter(source)
  const fields = header?.champs ?? {}
  const { inline } = parser(from, github)
  const all = split(header?.corps ?? source, from, github).sections
  const sections = all.filter((s) => s.title !== MIGRATION)
  const migration = all.find((s) => s.title === MIGRATION)
  const floor = sections
    .flatMap((s) => s.blocks.flatMap((b) => (b.type === 'rules' ? b.rules : [])))
    .filter((r) => r.level === 'Floor')
  const replacement = text(fields, 'remplacant')
  const preview = sections.flatMap((s) => s.blocks).find((b) => b.type === 'example')
  return {
    part,
    kind,
    slug,
    address: addressOf(part, slug),
    source: `${github}${from}`,
    name: typeset(text(fields, 'nom') ?? slug),
    status: text(fields, 'statut') ?? '',
    summary: inline(text(fields, 'resume') ?? ''),
    identifiers: list(fields, 'identifiant'),
    platforms: list(fields, 'plateformes'),
    theme: list(fields, 'theme'),
    ...(replacement ? { replacement: typeset(replacement) } : {}),
    platformNames: readPlatformNames(sections),
    sections,
    ...(preview ? { preview: { component: preview.component, example: preview.example } } : {}),
    ...(migration
      ? {
          migration: {
            title: migration.title,
            anchor: migration.anchor,
            blocks: migration.blocks,
          },
        }
      : {}),
    floor: {
      do: floor.filter((r) => r.kind !== 'À éviter'),
      avoid: floor.filter((r) => r.kind === 'À éviter'),
    },
  }
}

/** Les règles d'une partie, depuis son `regles.md` (récit 22). */
export function readRules(
  path: string,
  source: string,
  { github = GITHUB }: Partial<Context> = {},
): RulesPage {
  const part = partOf(path)
  if (!part) throw new Error(`${path} : ce n’est pas un fichier de règles`)
  const from = `${DOC_ROOT}/${path}`
  const { title = '', introduction, sections } = split(source, from, github)
  return {
    part,
    address: rulesAddress(part),
    source: `${github}${from}`,
    title,
    introduction,
    sections,
  }
}

// --- L'inventaire ---------------------------------------------------------------------------------

const LAYERS: Record<string, Kind> = { Composant: 'composant', Modèle: 'modele' }

const byName = (a: Entry, b: Entry) => a.name.localeCompare(b.name, 'fr')

/**
 * Toutes les Fiches, rangées par partie puis par sorte et par nom, chaque groupe suivi des P1 et P2
 * de l'inventaire qui n'ont pas de Fiche, « À venir » (récit 11). De l'inventaire, le site ne prend
 * que le nom, la sorte et la priorité.
 */
export function inventory(doc: Doc): Entry[] {
  const written: Entry[] = sheets(doc).map((s) => {
    const { part, kind, slug, name, status, summary, address } = readSheet(s.chemin, s.contenu)
    return { part, kind, slug, name, status, summary, address }
  })
  const upcoming: Entry[] = RANGES.flatMap((part) =>
    readInventory(doc, part).entrees.flatMap((e) => {
      const kind = LAYERS[e.couche]
      if (!kind || !['P1', 'P2'].includes(e.priorite)) return []
      if (written.some((w) => w.part === part && w.kind === kind && w.name === typeset(e.nom)))
        return []
      return [
        {
          part,
          kind,
          slug: fileName(e.nom),
          name: typeset(e.nom),
          status: UPCOMING,
          summary: '',
          priority: e.priorite,
        },
      ]
    }),
  )
  return PARTS.flatMap((part) =>
    KINDS.flatMap((kind) =>
      [written, upcoming].flatMap((group) =>
        group.filter((e) => e.part === part && e.kind === kind).sort(byName),
      ),
    ),
  )
}

// --- Le Glossaire ---------------------------------------------------------------------------------

export interface Term {
  section: string
  name: string
  anchor: string
  /** La définition, en HTML. */
  definition: string
  /** La définition en texte seul : le survol du niveau d'une règle. */
  plain: string
  /** Les mots à éviter, en texte. */
  avoid?: string
}

/** Les termes du `GLOSSARY.md` du dépôt, dans leur ordre, avec leur section (récit 16). */
export function readGlossary(source: string, { github = GITHUB }: Partial<Context> = {}): Term[] {
  const { inline } = parser('GLOSSARY.md', github)
  const terms: Term[] = []
  let section = ''
  let current: { name: string; avoid?: string; lines: string[] } | undefined
  const close = () => {
    if (!current) return
    const { name, avoid, lines } = current
    const definition = withoutHistory(capitalized(lines.join(' ').trim()))
    terms.push({
      section,
      name: typeset(name),
      anchor: anchorOf(name),
      definition: inline(definition),
      plain: typeset(plainText(definition)),
      ...(avoid ? { avoid: typeset(plainText(avoid)) } : {}),
    })
    current = undefined
  }
  for (const line of source.split('\n')) {
    const title = /^## (.+)$/.exec(line)
    const term = /^\*\*([^*]+)\*\* ?:\s*(.*)$/.exec(line)
    const avoid = /^_Avoid_:\s*(.*)$/.exec(line)
    if (title) {
      close()
      section = title[1]?.trim() ?? ''
    } else if (term) {
      close()
      current = { name: term[1] ?? '', lines: term[2] ? [term[2]] : [] }
    } else if (avoid && current) current.avoid = avoid[1]?.trim()
    else if (line.trim() === '') close()
    else current?.lines.push(line.trim())
  }
  close()
  return terms
}
