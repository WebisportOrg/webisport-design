// Les exemples des Composants et des Modèles (spec #78, récits 60 à 64), et leurs balises dans les
// Fiches. Une Fiche appelle un exemple par `<!-- exemple <composant>:<exemple> -->`, posé dans la
// rubrique qu'il illustre : GitHub n'en montre rien, et le site (`site/lib/sheet.ts`) en fait un bloc.
//
// Un exemple est un fragment nommé de `site/examples/<partie>/<composant>.html`, sous la feuille du
// même nom. La recette entière est dans `docs/agents/exemples.md`. Ce module est la seule grammaire :
// le site et sa construction (`site/examples/build.ts`) lisent les fichiers par lui.
import { posix } from 'node:path'
import { type Doc, FINISHED_STATUSES, frontMatter, PARTS, type Part, sheets, text } from './doc.ts'

export const EXAMPLES = 'site/examples'
const RECIPE = 'docs/agents/exemples.md'

// --- La balise d'une Fiche ------------------------------------------------------------------------

const NAME = '[a-z0-9]+(?:-[a-z0-9]+)*'
const TAG = new RegExp(String.raw`^<!--\s*exemple\s+(${NAME}):(${NAME})\s*-->$`)
export const TAG_SHAPE = '<!-- exemple <composant>:<exemple> -->'

export interface Tag {
  component: string
  example: string
}

/** Tout commentaire qui se veut une balise d'exemple, bien formé ou non. */
const tagComments = (md: string) => [...md.matchAll(/<!--\s*exemples?\b[\s\S]*?-->/g)]

/** Les balises bien formées d'un texte, dans leur ordre. */
export const readTags = (md: string): Tag[] =>
  tagComments(md).flatMap(([comment]) => {
    const m = TAG.exec(comment)
    return m ? [{ component: m[1] ?? '', example: m[2] ?? '' }] : []
  })

const FENCED_CODE = /^\s*(```|~~~)[\s\S]*?^\s*\1/gm
/** Le texte sans ses blocs de code, à lignes constantes. */
const withoutCode = (md: string) => md.replace(FENCED_CODE, (b) => b.replace(/[^\n]/g, ''))

// --- Un fichier d'exemples ------------------------------------------------------------------------

/**
 * Ce que l'ouverture d'un exemple règle : sa mise en page (`ligne`, `grille`), son fond (`chrome`,
 * `fond`), l'absence de marge (`bord`), sa largeur (`app`, un téléphone ; `telephone`, la forme web
 * d'un téléphone ; `large`, un écran de bureau ; `largeur <px>`, une largeur précise, comme la forme large d'un Composant), et sa
 * hauteur minimale (`hauteur <px>`), et son texte agrandi (`texte <pour cent>`).
 */
export const OPTIONS = [
  'ligne',
  'grille',
  'chrome',
  'fond',
  'bord',
  'app',
  'telephone',
  'large',
] as const
export type Option = (typeof OPTIONS)[number]

export interface Fragment {
  name: string
  title: string
  options: Option[]
  /** La hauteur minimale de son cadre, en pixels : la place d'une Fenêtre ou d'un Menu ouvert. */
  height?: number
  /** La largeur où il se met en page, en pixels, quand sa forme large ne tient pas dans la colonne. */
  width?: number
  /** Le texte agrandi par le téléphone, en pour cent. */
  text?: number
  /** Le HTML, tel qu'écrit dans le fichier. */
  code: string
}

const OPENING = new RegExp(
  String.raw`^<!--\s*exemple\s+(${NAME})(?:\s+\[([^\]]*)\])?\s+:\s+([\s\S]+?)\s*-->$`,
)

/** Le repère d'un texte de l'Assistant (sa Fiche) : pour `design:check`, ni rendu ni montré. */
const ASSISTANT_MARK =
  /^[^\S\n]*<!-- tutoiement: Assistant -->\n|[^\S\n]*<!-- tutoiement: Assistant -->/gm

/** Les exemples d'un fichier, dans leur ordre, et ses fautes, chacune avec sa ligne. */
export function readFragments(source: string): {
  fragments: Fragment[]
  faults: { line: number; message: string }[]
} {
  const openings = [...source.matchAll(/^<!--\s*exemple\b[\s\S]*?-->/gm)]
  const fragments: Fragment[] = []
  const faults: { line: number; message: string }[] = []
  for (const [i, opening] of openings.entries()) {
    const line = source.slice(0, opening.index).split('\n').length
    const fault = (message: string) => faults.push({ line, message })
    const m = OPENING.exec(opening[0])
    if (!m) {
      fault(
        `ouverture mal formée, attendu <!-- exemple <nom> [options] : <titre> --> : ${opening[0]}`,
      )
      continue
    }
    const [, name = '', written = '', title = ''] = m
    if (fragments.some((f) => f.name === name)) {
      fault(`l’exemple « ${name} » est écrit deux fois`)
      continue
    }
    const fragment: Fragment = {
      name,
      title: title.replace(/\s+/g, ' '),
      options: [],
      code: source
        .slice(opening.index + opening[0].length, openings[i + 1]?.index)
        .replace(ASSISTANT_MARK, '')
        .replace(/^\s*\n|\s+$/g, ''),
    }
    for (const option of written.split(',').map((o) => o.trim())) {
      const [, measure, pixels] = /^(hauteur|largeur|texte) (\d+)$/.exec(option) ?? []
      if (measure === 'hauteur') fragment.height = Number(pixels)
      else if (measure === 'largeur') fragment.width = Number(pixels)
      else if (measure === 'texte') fragment.text = Number(pixels)
      else if ((OPTIONS as readonly string[]).includes(option))
        fragment.options.push(option as Option)
      else if (option)
        fault(
          `option « ${option} » inconnue (${OPTIONS.join(', ')}, largeur <px>, hauteur <px>, texte <pour cent>)`,
        )
    }
    fragments.push(fragment)
  }
  return { fragments, faults }
}

// --- Les feuilles ---------------------------------------------------------------------------------

type Read = (repoPath: string) => string | undefined

/** Le chemin d'un fichier d'exemples : le HTML, la feuille ou le JavaScript d'une Fiche. */
export const exampleFile = (part: Part, component: string, extension: 'html' | 'css' | 'js') =>
  `${EXAMPLES}/${part}/${component}.${extension}`

const IMPORT = /^@import\s+"([^"]+)";[^\S\n]*\n?/gm

/** Une feuille sans ses `@import`, et les chemins qu'elle importe, depuis la racine du dépôt. */
export function readSheetImports(path: string, css: string): { imports: string[]; css: string } {
  const imports = [...css.matchAll(IMPORT)].map(([, target = '']) =>
    posix.join(posix.dirname(path), target),
  )
  return { imports, css: css.replace(IMPORT, '') }
}

/**
 * La feuille d'une Fiche et toutes celles qu'elle importe, chacune une fois, les importées d'abord :
 * un Composant réemploie la feuille d'un autre par `@import`, et un Modèle celles qu'il assemble.
 */
export function sheetChain(path: string, read: Read): { chain: string[]; faults: string[] } {
  const chain: string[] = []
  const faults: string[] = []
  const seen = new Set<string>()
  const visit = (sheet: string, from?: string) => {
    if (seen.has(sheet)) return
    seen.add(sheet)
    const css = read(sheet)
    if (css === undefined) {
      faults.push(
        from
          ? `${from} : importe ${sheet}, qui n’existe pas`
          : `${sheet} : absente, chaque fichier d’exemples a sa feuille`,
      )
      return
    }
    for (const imported of readSheetImports(sheet, css).imports) visit(imported, sheet)
    chain.push(sheet)
  }
  visit(path)
  return { chain, faults }
}

/** La base de tout exemple : ses classes (`ws-icon`, `ws-visually-hidden`) servent partout. */
const BASE = `${EXAMPLES}/base.css`

const classesOf = (html: string) =>
  new Set([...html.matchAll(/\sclass="([^"]*)"/g)].flatMap((m) => (m[1] ?? '').split(/\s+/)))

/** Les classes `ws-*` d'un HTML qu'aucune des feuilles ne style, un modificateur valant sa classe. */
function classesWithoutStyle(html: string, css: string): string[] {
  const styled = new Set([...css.matchAll(/\.(ws-[\w-]+)/g)].map((m) => m[1]))
  return [...classesOf(html)].filter(
    (c) => c.startsWith('ws-') && !c.startsWith(ICON) && !styled.has(c.replace(/--.*$/, '')),
  )
}

/** Une icône est un fichier : celles du site, et les glyphes métier du paquet. */
export const ICON_FOLDERS = ['site/icons', 'packages/design/icones']
const ICON = 'ws-icon'
const iconsOf = (html: string) =>
  [...classesOf(html)].flatMap((c) => (c.startsWith(`${ICON}--`) ? [c.slice(ICON.length + 2)] : []))

// --- Le contrôle ----------------------------------------------------------------------------------

export function checkExamples(doc: Doc): string[] {
  const faults: string[] = []
  const all = sheets(doc)

  const icons = new Set(ICON_FOLDERS.flatMap((folder) => doc.lister(folder)))
  /** Les exemples de chaque fichier, avec ceux qu'une balise cite. */
  const files = new Map<string, { names: string[]; cited: Set<string> }>()
  const fileFaults: string[] = []
  for (const part of PARTS)
    for (const file of doc.lister(`${EXAMPLES}/${part}`).filter((f) => f.endsWith('.html'))) {
      const component = file.slice(0, -'.html'.length)
      const path = exampleFile(part, component, 'html')
      const { fragments, faults: written } = readFragments(doc.lire(path) ?? '')
      files.set(path, { names: fragments.map((f) => f.name), cited: new Set() })
      for (const { line, message } of written) fileFaults.push(`${path}:${line} : ${message}`)
      const { chain, faults: broken } = sheetChain(exampleFile(part, component, 'css'), doc.lire)
      fileFaults.push(...broken)
      if (broken.length > 0) continue
      const css = [BASE, ...chain].map((sheet) => doc.lire(sheet) ?? '').join('\n')
      const html = fragments.map((f) => f.code).join('\n')
      for (const c of classesWithoutStyle(html, css))
        fileFaults.push(
          `${path} : la classe « ${c} » n’a pas de style : importer la feuille de son Composant`,
        )
      for (const icon of iconsOf(html).filter((name) => !icons.has(`${name}.svg`)))
        fileFaults.push(
          `${path} : aucune icône « ${icon} » : la poser dans site/icons/ (site/icons/SOURCES.md)`,
        )
    }

  for (const { chemin: path, partie: part, type, contenu: content } of all) {
    const readable = withoutCode(content)
    const comments = tagComments(readable)
    for (const comment of comments) {
      const here = `${path}:${readable.slice(0, comment.index).split('\n').length}`
      const [tag] = readTags(comment[0])
      if (!tag) {
        faults.push(
          `${here} : balise d’exemple mal formée, attendu ${TAG_SHAPE} en minuscules : ${comment[0]}`,
        )
        continue
      }
      const source = exampleFile(part, tag.component, 'html')
      const file = files.get(source)
      if (!file)
        faults.push(`${here} : aucun exemple pour « ${tag.component} » : ${source} n’existe pas`)
      else if (!file.names.includes(tag.example))
        faults.push(
          `${here} : « ${tag.component} » n’a pas d’exemple « ${tag.example} » (exemples : ${file.names.join(', ')})`,
        )
      else file.cited.add(tag.example)
    }
    const status = text(frontMatter(content)?.champs ?? {}, 'statut') ?? ''
    if (type !== 'fondation' && FINISHED_STATUSES.includes(status) && comments.length === 0)
      faults.push(`${path} : Fiche ${status} sans exemple : lui en donner un (${RECIPE})`)
  }

  for (const [path, { names, cited }] of files)
    for (const name of names.filter((n) => !cited.has(n)))
      fileFaults.push(`${path} : aucune Fiche ne cite l’exemple « ${name} »`)
  return [...faults, ...fileFaults]
}
