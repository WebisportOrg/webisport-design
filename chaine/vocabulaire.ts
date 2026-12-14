// La liste des termes « _Avoid_ » (récit 60, ADR 0009) : le vocabulaire partagé de Webisport vit
// dans `webisport-context/CONTEXT.md`, un autre dépôt, privé. La liste n'est jamais recopiée à la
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
export const CONTEXT_PATH = 'CONTEXT.md'

/** Des expressions du design system que le vocabulaire partagé ne nomme pas en titre. */
const EXPRESSIONS_DU_DESIGN_SYSTEM = ['tableau de bord', 'Site public']

export interface AvoidTerm {
  /** Le terme à éviter, tel qu'écrit dans CONTEXT.md. */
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

export const sha256 = (texte: string) => createHash('sha256').update(texte).digest('hex')

/** Les éléments d'une liste séparée par des virgules, hors des parenthèses. */
function elements(liste: string): string[] {
  const sortie: string[] = []
  let profondeur = 0
  let courant = ''
  for (const c of liste) {
    if (c === '(') profondeur++
    if (c === ')') profondeur--
    if (c === ',' && profondeur === 0) {
      sortie.push(courant)
      courant = ''
    } else courant += c
  }
  sortie.push(courant)
  return sortie.map((e) => e.trim()).filter(Boolean)
}

const slugDe = (texte: string) =>
  texte
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const motEntier = (terme: string, expression: string) =>
  new RegExp(
    `(?:^|[^\\p{L}\\p{N}])${terme.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:[^\\p{L}\\p{N}]|$)`,
    'iu',
  ).test(expression)

/** La liste tirée du texte de CONTEXT.md, avec sa provenance. */
export function extractAvoid(contexte: string, commit: string): AvoidList {
  const titres: string[] = []
  const lignes: { avoid: string; use: string; qualifier?: string }[] = []
  let use = ''
  for (const ligne of contexte.split('\n')) {
    const titre = /^###\s+(.+?)\s*$/.exec(ligne)?.[1]
    if (titre) {
      const [, nom = titre, francais] = /^(.*?)\s*\(([^)]*)\)$/.exec(titre) ?? []
      titres.push(nom, ...(francais ? [francais] : []))
      use = francais ?? nom
      continue
    }
    const liste = /^_Avoid_\s*:\s*(.+)$/.exec(ligne)?.[1]
    if (!liste) continue
    for (const element of elements(liste)) {
      const [, terme = element, qualifier] = /^(.*?)\s*\(([^)]*)\)$/.exec(element) ?? []
      lignes.push({ avoid: terme.trim(), use, ...(qualifier ? { qualifier } : {}) })
    }
  }
  const protegees = [...new Set([...titres, ...EXPRESSIONS_DU_DESIGN_SYSTEM])]
  const vus = new Set<string>()
  const slugs = new Set<string>()
  const terms: AvoidTerm[] = []
  for (const l of lignes) {
    if (vus.has(l.avoid.toLowerCase())) continue
    vus.add(l.avoid.toLowerCase())
    let slug = slugDe(l.avoid)
    for (let i = 2; slugs.has(slug); i++) slug = `${slugDe(l.avoid)}-${i}`
    slugs.add(slug)
    terms.push({
      ...l,
      lint: !/^(?:for|when|while|alone)\b/i.test(l.qualifier ?? ''),
      slug,
      except: protegees.filter(
        (p) => p.toLowerCase() !== l.avoid.toLowerCase() && motEntier(l.avoid, p),
      ),
    })
  }
  return {
    source: {
      repository: CONTEXT_REPOSITORY,
      path: CONTEXT_PATH,
      commit,
      sha256: sha256(contexte),
    },
    terms,
  }
}

export const avoidJson = (liste: AvoidList) =>
  `${JSON.stringify(
    {
      $comment:
        'Généré par `pnpm vocabulaire` depuis webisport-context/CONTEXT.md (récit 60) : ne pas modifier à la main.',
      ...liste,
    },
    null,
    2,
  )}\n`

/** Le dépôt `webisport-context` voisin, là où l'espace de travail le range. */
export const CONTEXT_CHECKOUT = '../webisport-context'

/** CONTEXT.md tel que commité dans `dossier` à `ref`, et le commit lu ; `undefined` sans dépôt. */
export function readContext(
  dossier: string,
  ref = 'HEAD',
): { texte: string; commit: string } | undefined {
  const git = (...args: string[]) =>
    execFileSync('git', ['-C', dossier, ...args], {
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
