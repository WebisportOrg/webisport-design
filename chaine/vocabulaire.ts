// La liste des termes « _Avoid_ » (récit 60, ADR 0009) : le vocabulaire partagé de Webisport vit
// dans `webisport-context/GLOSSARY.md`, un autre dépôt, privé. La liste n'est jamais recopiée à la
// main : `pnpm vocabulaire` la tire de ce fichier, au commit qu'il a en tête, et l'écrit dans
// `vocabulaire/avoid.json` avec sa provenance (dépôt, commit, empreinte SHA-256 du fichier lu).
// `pnpm design:tokens` en écrit la règle ast-grep `context-vocabulary`, sous le test de dérive.
//
// Ce qui est tiré de chaque ligne `_Avoid_:` :
// - le terme à éviter, et le terme à dire à la place : le nom français de la section quand il est
//   entre parenthèses (« Guardian (Parent) » → « Parent »), sinon son nom ;
// - sa précision entre parenthèses. Une précision qui borne le terme à un contexte (« for … »,
//   « when … », « while … », « alone ») ne se juge pas par un outil : le terme est gardé dans la
//   liste, mais pas dans la règle (`lint: false`) ; il reste à la relecture ;
// - les expressions du vocabulaire qui contiennent le terme (« tableau » dans « tableau de bord ») :
//   un texte qui les emploie n'est pas signalé pour ce terme.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'

export const AVOID_LIST = 'vocabulaire/avoid.json'
export const CONTEXT_REPOSITORY = 'WebisportOrg/webisport-context'
export const CONTEXT_PATH = 'GLOSSARY.md'

/** Des expressions du design system que le vocabulaire partagé ne nomme pas en titre. */
const DESIGN_SYSTEM_PHRASES = [
  'tableau de bord',
  'Site public',
  // Un document légal du site d'un Club, qui n'est pas une Portée (#31).
  'politique de confidentialité',
  'politiques de confidentialité',
]

export interface AvoidTerm {
  /** Le terme à éviter, tel qu'écrit dans GLOSSARY.md. */
  avoid: string
  /** Le terme du vocabulaire à dire à la place. */
  use: string
  /** La précision entre parenthèses, s'il y en a une. */
  qualifier?: string
  /** Faux si la précision borne le terme à un contexte : il n'entre pas dans la règle. */
  lint: boolean
  /** Un identifiant ASCII, unique dans la liste, pour la règle ast-grep. */
  slug: string
  /** Les expressions du vocabulaire qui contiennent le terme, et ne sont pas signalées. */
  except: string[]
}

export interface AvoidSource {
  repository: string
  path: string
  commit: string
  sha256: string
}

export interface AvoidList {
  source: AvoidSource
  terms: AvoidTerm[]
}

export const sha256 = (text: string) => createHash('sha256').update(text).digest('hex')

/** Les éléments d'une liste séparée par des virgules, hors des parenthèses. */
function elements(list: string): string[] {
  const output: string[] = []
  let depth = 0
  let current = ''
  for (const c of list) {
    if (c === '(') depth++
    if (c === ')') depth--
    if (c === ',' && depth === 0) {
      output.push(current)
      current = ''
    } else current += c
  }
  output.push(current)
  return output.map((e) => e.trim()).filter(Boolean)
}

const slugOf = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const wholeWord = (term: string, expression: string) =>
  new RegExp(
    `(?:^|[^\\p{L}\\p{N}])${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:[^\\p{L}\\p{N}]|$)`,
    'iu',
  ).test(expression)

/** La liste tirée du texte de GLOSSARY.md, avec sa provenance. */
export function extractAvoid(context: string, commit: string): AvoidList {
  const titles: string[] = []
  const lines: { avoid: string; use: string; qualifier?: string }[] = []
  let use = ''
  for (const line of context.split('\n')) {
    const title = /^###\s+(.+?)\s*$/.exec(line)?.[1]
    if (title) {
      const [, name = title, french] = /^(.*?)\s*\(([^)]*)\)$/.exec(title) ?? []
      titles.push(name, ...(french ? [french] : []))
      use = french ?? name
      continue
    }
    const list = /^_Avoid_\s*:\s*(.+)$/.exec(line)?.[1]
    if (!list) continue
    for (const element of elements(list)) {
      const [, term = element, qualifier] = /^(.*?)\s*\(([^)]*)\)$/.exec(element) ?? []
      lines.push({ avoid: term.trim(), use, ...(qualifier ? { qualifier } : {}) })
    }
  }
  const protectedOnes = [...new Set([...titles, ...DESIGN_SYSTEM_PHRASES])]
  const seenOnes = new Set<string>()
  const slugs = new Set<string>()
  const terms: AvoidTerm[] = []
  for (const l of lines) {
    if (seenOnes.has(l.avoid.toLowerCase())) continue
    seenOnes.add(l.avoid.toLowerCase())
    let slug = slugOf(l.avoid)
    for (let i = 2; slugs.has(slug); i++) slug = `${slugOf(l.avoid)}-${i}`
    slugs.add(slug)
    terms.push({
      ...l,
      lint: !/^(?:for|when|while|alone)\b/i.test(l.qualifier ?? ''),
      slug,
      except: protectedOnes.filter(
        (p) => p.toLowerCase() !== l.avoid.toLowerCase() && wholeWord(l.avoid, p),
      ),
    })
  }
  return {
    source: {
      repository: CONTEXT_REPOSITORY,
      path: CONTEXT_PATH,
      commit,
      sha256: sha256(context),
    },
    terms,
  }
}

export const avoidJson = (list: AvoidList) =>
  `${JSON.stringify(
    {
      $comment:
        'Généré par `pnpm vocabulaire` depuis webisport-context/GLOSSARY.md (récit 60) : ne pas modifier à la main.',
      ...list,
    },
    null,
    2,
  )}\n`

/** Le dépôt `webisport-context` voisin, là où l'espace de travail le range. */
export const CONTEXT_CHECKOUT = '../webisport-context'

/** GLOSSARY.md tel que commité dans `folder` à `ref`, et le commit lu ; `undefined` sans dépôt. */
export function readContext(
  folder: string,
  ref = 'HEAD',
): { texte: string; commit: string } | undefined {
  const git = (...args: string[]) =>
    execFileSync('git', ['-C', folder, ...args], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      maxBuffer: 64 * 1024 * 1024,
    })
  try {
    const commit = git('rev-parse', `${ref}^{commit}`).trim()
    return { texte: git('show', `${commit}:${CONTEXT_PATH}`), commit }
  } catch {
    return undefined
  }
}
