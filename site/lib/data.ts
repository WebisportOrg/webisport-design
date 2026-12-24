// Les données du site, lues une fois au build dans le dépôt du même commit (récit 60) : les Fiches de
// `docs/design-system/`, leur inventaire, les règles, le Glossaire et la source des jetons. Le build
// se lance depuis `site/` : le dépôt est son parent. Seules les Nouveautés viennent d'ailleurs, des
// Releases de GitHub (`releases.ts`). Repris de Katalyx (`site/lib/donnees.ts`).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { readDoc, sheets } from '../../coherence/doc.ts'
import { type Fragment, readSheetImports, type Tag } from '../../coherence/exemples.ts'
import { type ExampleSheet, readExamples } from './examples.ts'
import { loadReleases, type Releases } from './releases.ts'
import {
  type Entry,
  GITHUB,
  inventory,
  PARTS,
  type Part,
  type RulesPage,
  readGlossary,
  readRules,
  readSheet,
  type SheetPage,
  type Term,
  typeset,
  VERSION,
} from './sheet.ts'

const REPO = join(process.cwd(), '..')
const doc = readDoc(REPO)
const readRepo = (path: string) => readFileSync(join(REPO, path), 'utf8')

export const ENTRIES: Entry[] = inventory(doc)
const PAGES = new Map<string, SheetPage>(
  sheets(doc).map((s) => {
    const page = readSheet(s.chemin, s.contenu)
    return [page.address, page]
  }),
)
export const TERMS: Term[] = readGlossary(readRepo('GLOSSARY.md'))
export const RULES = Object.fromEntries(
  PARTS.map((part) => {
    const path = `${part}/regles.md`
    return [part, readRules(path, doc.fichiers.get(path) ?? '')]
  }),
) as Record<Part, RulesPage>

/** Le workflow `publier` exige les Nouveautés ; ailleurs, un build hors ligne se replie. */
export const RELEASES: Releases = await loadReleases({
  version: VERSION,
  token: process.env.GITHUB_TOKEN,
  required: process.env.SITE_RELEASES_REQUIRED === '1',
})

export const allPages = () => [...PAGES.values()]
export const pageOf = (part: string, slug: string) => PAGES.get(`/${part}/${slug}/`)
export const term = (name: string) => TERMS.find((t) => t.name === name)
export const entryNamed = (part: Part, name: string) =>
  ENTRIES.find((e) => e.part === part && e.name === name)

/** L'adresse d'une règle dans la page des règles qui la définit. */
const RULE_ADDRESSES = new Map(
  Object.values(RULES).flatMap((page) =>
    page.sections.flatMap((s) =>
      s.blocks.flatMap((b) =>
        b.type === 'rules'
          ? b.rules.flatMap((r) =>
              r.identifier
                ? [[r.identifier, `${page.address}#${r.identifier}`] as [string, string]]
                : [],
            )
          : [],
      ),
    ),
  ),
)
export const ruleAddress = (identifier: string) => RULE_ADDRESSES.get(identifier)

// --- Les jetons consommés (récit 34) --------------------------------------------------------------

interface TokenGroup {
  [name: string]: TokenGroup | unknown
}

/** Les jetons d'un fichier de la source, avec leur valeur brute (`{color.neutral.0}`). */
function readTokens(file: string): Map<string, unknown> {
  const found = new Map<string, unknown>()
  const walk = (group: TokenGroup, prefix: string) => {
    for (const [name, value] of Object.entries(group)) {
      if (name.startsWith('$') || typeof value !== 'object' || value === null) continue
      if ('$value' in value) found.set(`${prefix}${name}`, value.$value)
      else walk(value as TokenGroup, `${prefix}${name}.`)
    }
  }
  walk(JSON.parse(readRepo(`tokens/${file}.tokens.json`)) as TokenGroup, '')
  return found
}

const ROLES: Partial<Record<Part, Map<string, unknown>>> = {
  outils: readTokens('outils'),
  publication: readTokens('publication'),
}
/** Les rôles du Thème résolu : ils n'ont pas de primitive, la Fiche Couleur les explique. */
const THEME_ROLES = readTokens('club-webisport')
const THEME_ADDRESS = '/socle/couleur/#le-thème-de-club'

/** L'endroit où une Fondation du Socle donne chaque primitive : sa page et son sous-titre. */
const PRIMITIVE_ADDRESSES = new Map(
  allPages()
    .filter((p) => p.part === 'socle')
    .flatMap((p) =>
      p.sections.flatMap((s) => {
        let anchor = s.anchor
        return s.blocks.flatMap((b): [string, string][] => {
          if (b.type === 'subtitle') anchor = b.anchor
          // Un tableau de contrastes emploie un jeton, il ne le définit pas.
          if (b.type !== 'tokens' || !b.table.headers.includes('Valeur')) return []
          return b.table.raw.map((row) => [row[0] ?? '', `${p.address}#${anchor}`])
        })
      }),
    )
    .reverse(),
)

/** La Fondation d'un jeton qu'une Fiche de Gamme consomme. */
export function foundationOf(part: Part, token: string): string | undefined {
  if (THEME_ROLES.has(token)) return part === 'socle' ? undefined : THEME_ADDRESS
  const primitive = /^\{(.+)\}$/.exec(String(ROLES[part]?.get(token) ?? ''))?.[1]
  return primitive ? PRIMITIVE_ADDRESSES.get(primitive) : undefined
}

// --- Les exemples (récits 27 à 40) ----------------------------------------------------------------

/** L'identité Webisport puis chaque Thème de référence, avec le cas qu'il éprouve. */
export const THEMES = Object.entries(
  (
    JSON.parse(readRepo('tokens/themes-de-reference.json')) as {
      themes: Record<string, { name: string; case: string }>
    }
  ).themes,
).map(([id, { name, case: hardCase }]) => ({ id, name, case: typeset(hardCase) }))

const exampleSheets = new Map<string, ExampleSheet>()

export interface Example extends Fragment {
  /** Sa feuille, telle qu'écrite dans `site/examples/`. */
  css: string
  /** Les autres feuilles qu'elle réemploie, par leur nom : une Fiche, ou un fichier sans la sienne. */
  reused: { name: string; address: string }[]
  /** Le comportement que le natif ne donne pas, s'il y en a. */
  js?: string
}

/** L'exemple qu'une balise cite, prêt à montrer. */
export function exampleOf(part: Part, { component, example }: Tag): Example {
  const key = `${part}/${component}`
  const sheet = exampleSheets.get(key) ?? readExamples(part, component, doc.lire)
  exampleSheets.set(key, sheet)
  const fragment = sheet.fragments.find((f) => f.name === example)
  if (!fragment) throw new Error(`${key} : l’exemple « ${example} » n’existe pas`)
  const path = `site/examples/${key}.css`
  const css = doc.lire(path) ?? ''
  const js = doc.lire(path.replace(/css$/, 'js'))
  return {
    ...fragment,
    title: typeset(fragment.title),
    css: css.trim(),
    reused: readSheetImports(path, css).imports.map((file) => {
      const slug = file.replace(/^.*\/|\.css$/g, '')
      const page = pageOf(part, slug)
      return page
        ? { name: page.name, address: page.address }
        : { name: `${slug}.css`, address: `${GITHUB}${file}` }
    }),
    ...(js ? { js: js.trim() } : {}),
  }
}
