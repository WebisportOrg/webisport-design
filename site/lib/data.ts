// Les données du site, lues une fois au build dans le dépôt du même commit (récit 60) : les Fiches de
// `docs/design-system/`, leur inventaire, les règles, le Glossaire et la source des jetons. Le build
// se lance depuis `site/` : le dépôt est son parent. Seules les Nouveautés viennent d'ailleurs, des
// Releases de GitHub (`releases.ts`). Repris de Katalyx (`site/lib/donnees.ts`).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { isPrimitive, readSource, type Token, tokensOf as tokenNames } from '../../chaine/lire.ts'
import { cssValue } from '../../chaine/sorties.ts'
import { readDoc, sheets } from '../../coherence/doc.ts'
import { type Fragment, readSheetImports, type Tag } from '../../coherence/exemples.ts'
import type { ResolvedTheme } from '../../packages/design/src/theme/index.ts'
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
  withoutHistory,
} from './sheet.ts'
import { readTasks } from './tasks.ts'
import { roleOf, WEBISPORT } from './theme.ts'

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

// --- Les jetons ----------------------------------------------------------------------------------

const source = await readSource(join(REPO, 'tokens'))
/** Les jetons d'une partie sous l'identité Webisport ; le Socle ne nomme que des primitifs. */
export const tokensOf = (part: Part) =>
  source.appliquer({ gamme: part === 'socle' ? 'outils' : part, club: WEBISPORT })
export function token(name: string, part: Part = 'outils'): Token {
  const found = tokensOf(part).get(name)
  if (!found) throw new Error(`${name} : jeton absent de la source`)
  return found
}
/** La valeur CSS d'un jeton. */
export const valueOf = (name: string, part: Part = 'outils') => cssValue(token(name, part))
/** Une mesure en pixels, comme les Fiches l'écrivent. */
export function pixelsOf(name: string, part: Part = 'outils'): number {
  const t = token(name, part)
  if (t.type !== 'dimension') throw new Error(`${name} : ce n’est pas une mesure`)
  return t.valeur.value
}

/** Les rôles du Thème résolu, tels que la source les décrit. */
export const THEME_ROLES = tokenNames(source.fichiers.get('club-webisport.tokens.json')).map(
  (role) => {
    const { description = '', ext } = token(role)
    const written = (text: string) => typeset(withoutHistory(text))
    return { role, description: written(description), usage: written(ext.usage ?? '') }
  },
)
const isThemeRole = (name: string) => THEME_ROLES.some((r) => r.role === name)

// --- Les jetons consommés (récit 34) --------------------------------------------------------------

/** Les rôles du Thème résolu n'ont pas de primitive : la Fiche Couleur les explique. */
const THEME_ADDRESS = '/socle/couleur/#le-thème-de-club'
/** Trois arrondis n'ont pas encore de Fondation (#86) : la Fiche Bouton en dit l'emploi pour tous. */
const RADIUS_ADDRESS = '/outils/bouton/#conventions-communes-des-contrôles'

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
export function foundationOf(part: Part, name: string): string | undefined {
  if (part === 'socle') return undefined
  if (isThemeRole(name)) return THEME_ADDRESS
  const primitive = tokensOf(part).get(name)?.alias ?? ''
  return (
    PRIMITIVE_ADDRESSES.get(primitive) ??
    (primitive.startsWith('dimension.radius-') ? RADIUS_ADDRESS : undefined)
  )
}

// --- Les exemples (récits 27 à 40) ----------------------------------------------------------------

/** Un Thème de référence : ses deux couleurs, le cas qu'il éprouve et son Thème résolu. */
export interface ReferenceTheme {
  id: string
  name: string
  case: string
  input: { color1: string; color2: string }
  theme: ResolvedTheme
}

const { themes: vectors, pairs } = JSON.parse(
  readRepo('packages/design/derivation/vecteurs.json'),
) as {
  themes: Omit<ReferenceTheme, 'case'>[]
  pairs: { foreground: string; background: string; min: number }[]
}
const { themes: references } = JSON.parse(readRepo('tokens/themes-de-reference.json')) as {
  themes: Record<string, { case: string }>
}

/** L'identité Webisport puis chaque Thème de référence, pris aux vecteurs du paquet. */
export const THEMES: ReferenceTheme[] = vectors.map(({ id, name, input, theme }) => ({
  id,
  name,
  input,
  theme,
  case: typeset(references[id]?.case ?? ''),
}))
/** Ce que le sélecteur en demande. */
export const THEME_CHOICES = THEMES.map(({ id, name, case: hardCase }) => ({
  id,
  name,
  case: hardCase,
}))
export function referenceTheme(id: string): ReferenceTheme {
  const theme = THEMES.find((t) => t.id === id)
  if (!theme) throw new Error(`${id} : aucun Thème de référence`)
  return theme
}

/** Les paires que tout Thème résolu tient, par leurs rôles ; un fond du Socle a son nom et sa valeur. */
export const THEME_PAIRS = pairs.map(({ foreground, background, min }) => {
  const fixed = background.startsWith('#')
  const role = fixed
    ? [...tokensOf('outils').values()].find(
        (t) => !isPrimitive(t.nom) && t.type === 'color' && cssValue(t) === background,
      )?.nom
    : roleOf(background)
  if (!role) throw new Error(`${background} : aucun rôle des Outils n’a cette couleur`)
  return {
    foreground: roleOf(foreground),
    background: role,
    ...(fixed ? { fixed: background } : {}),
    min,
  }
})

/** « Bien démarrer », ses commandes à la version du site. */
export const TASKS = readTasks(REPO, referenceTheme('jaune-bleu-nuit').input)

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
