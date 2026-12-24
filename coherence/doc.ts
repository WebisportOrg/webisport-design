// La doc du design system lue comme du texte : les tests de cohérence lisent
// `docs/design-system/` à travers ce module, sans rien exécuter. Copié de Katalyx
// (`coherence/doc.ts`, v0.2.1), puis adapté au rangement par Gamme (ADR 0003) : `socle/`,
// `outils/` et `publication/`, chacun avec ses Fiches et son `regles.md`.
import { type Dirent, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, posix } from 'node:path'

/** La racine de la doc, depuis la racine du dépôt. */
export const DOC_ROOT = 'docs/design-system'

// Turbopack ne donne pas `import.meta.dirname` au build du site, qui passe le dépôt à `readDoc`.
export const REPO = import.meta.dirname === undefined ? '' : join(import.meta.dirname, '..')

export interface Doc {
  /** Les fichiers Markdown de la doc, par chemin POSIX relatif à `docs/design-system/`. */
  fichiers: Map<string, string>
  /**
   * Lit un fichier par son chemin POSIX depuis la racine du dépôt : `undefined` s'il n'existe pas,
   * une chaîne vide pour un dossier. Sert au skill, au paquet et aux plugins.
   */
  lire: (repoPath: string) => string | undefined
  /** Les fichiers d'un dossier du dépôt (noms seuls), vide s'il n'existe pas. */
  lister: (repoFolder: string) => string[]
}

/** La doc du dépôt. Un dossier absent donne une doc vide : les tests passent dessus. */
export function readDoc(repo = REPO): Doc {
  const files = new Map<string, string>()
  const walk = (folder: string) => {
    let entries: Dirent[]
    try {
      entries = readdirSync(join(repo, DOC_ROOT, folder), { withFileTypes: true })
    } catch {
      return
    }
    for (const entry of entries) {
      const path = folder ? `${folder}/${entry.name}` : entry.name
      if (entry.isDirectory()) walk(path)
      else if (entry.name.endsWith('.md'))
        files.set(path, readFileSync(join(repo, DOC_ROOT, path), 'utf8'))
    }
  }
  walk('')
  return {
    fichiers: files,
    lire: (repoPath) => {
      const absolute = join(repo, repoPath)
      try {
        return statSync(absolute).isDirectory() ? '' : readFileSync(absolute, 'utf8')
      } catch {
        return undefined
      }
    },
    lister: (repoFolder) => {
      try {
        return readdirSync(join(repo, repoFolder)).sort()
      } catch {
        return []
      }
    },
  }
}

// --- Le rangement par Gamme ----------------------------------------------------------------------

/** Les trois dossiers de la doc : le Socle et les deux Gammes (ADR 0003). */
export const PARTS = ['socle', 'outils', 'publication'] as const
export type Part = (typeof PARTS)[number]
export type Range = Exclude<Part, 'socle'>
export const RANGES: readonly Range[] = ['outils', 'publication']

/** Le nom d'une partie dans une phrase. */
export const PART_NAME: Record<Part, string> = {
  socle: 'le Socle',
  outils: 'la Gamme Outils',
  publication: 'la Gamme Publication',
}

/** La partie d'un fichier de la doc, lue dans son chemin ; `undefined` à la racine de la doc. */
export function partOf(path: string): Part | undefined {
  const first = path.split('/')[0] ?? ''
  return (PARTS as readonly string[]).includes(first) ? (first as Part) : undefined
}

// --- Fiches ---------------------------------------------------------------------------------------

export type SheetType = 'composant' | 'modele' | 'fondation'

export const STATUSES = ['Brouillon', 'Spécifiée', 'Prête', 'Dépréciée'] as const

/** Les statuts qui exigent toutes les rubriques remplies (définition du fini « Spécifiée »). */
export const FINISHED_STATUSES = ['Spécifiée', 'Prête']

const FOUNDATION = [
  'Rôle',
  'Règles',
  'Échelle ou valeurs',
  'Accessibilité',
  'À faire / À éviter',
  'Jetons',
]

const PATTERN = [
  'Problème et usage',
  'Composition',
  'Disposition',
  'Comportement',
  'Accessibilité',
  'Exemple',
  'À faire / À éviter',
]

/**
 * Les rubriques fixes de chaque sorte de Fiche, dans leur ordre, par partie (récit 29). Chaque
 * sorte a sa rubrique Accessibilité : critères RGAA concernés et contrastes mesurés par état. Les
 * Outils décrivent les États et les Plateformes d'un Composant ; la Publication, ses Rendus (vidéo,
 * A4, diapositive, Site public). Le Socle n'a ni Composant ni Modèle. Rubriques proposées par
 * l'usine (ticket #16), d'après Katalyx ; les gabarits du premier lot (#18) peuvent les ajuster.
 */
export const SECTIONS: Record<Part, Partial<Record<SheetType, string[]>>> = {
  socle: { fondation: FOUNDATION },
  outils: {
    fondation: FOUNDATION,
    composant: [
      'Usage',
      'Anatomie',
      'Variantes',
      'États',
      'Comportement',
      'Rédaction',
      'Accessibilité',
      'À faire / À éviter',
      'Jetons consommés',
      'Plateformes',
    ],
    modele: PATTERN,
  },
  publication: {
    fondation: FOUNDATION,
    composant: [
      'Usage',
      'Anatomie',
      'Variantes',
      'Rendus',
      'Comportement',
      'Rédaction',
      'Accessibilité',
      'À faire / À éviter',
      'Jetons consommés',
      'Plateformes',
    ],
    modele: PATTERN,
  },
}

/**
 * La rubrique facultative de toute Fiche, toujours en dernier : ce que l'élément remplace et ce qui
 * disparaît à la migration d'un Support (spec #78, récit 24). Le site la montre repliée.
 */
export const MIGRATION = 'Migration'

/** Les gabarits, et la sorte de Fiche dont ils donnent la forme. */
export const TEMPLATES: Record<string, { partie: Part; type: SheetType }> = {
  'socle/_gabarits/fiche-fondation.md': { partie: 'socle', type: 'fondation' },
  'outils/_gabarits/fiche-composant.md': { partie: 'outils', type: 'composant' },
  'outils/_gabarits/fiche-modele.md': { partie: 'outils', type: 'modele' },
  'publication/_gabarits/fiche-composant.md': { partie: 'publication', type: 'composant' },
  'publication/_gabarits/fiche-modele.md': { partie: 'publication', type: 'modele' },
}

export const FOLDERS: Record<string, SheetType> = {
  fondations: 'fondation',
  composants: 'composant',
  modeles: 'modele',
}

export interface Sheet {
  chemin: string
  partie: Part
  type: SheetType
  contenu: string
}

/**
 * Les Fiches : tout `.md` de `<partie>/fondations/`, `<partie>/composants/` et `<partie>/modeles/`,
 * sauf les sommaires. Une Fiche rangée ailleurs est signalée par le test de la frontière.
 */
export function sheets(doc: Doc): Sheet[] {
  return [...doc.fichiers]
    .flatMap(([path, content]) => {
      const [first, folder, name, ...rest] = path.split('/')
      const part = partOf(path)
      const type = folder ? FOLDERS[folder] : undefined
      if (!part || !first || !type || !name || rest.length > 0 || name === 'README.md') return []
      return [{ chemin: path, partie: part, type, contenu: content }]
    })
    .sort((a, b) => a.chemin.localeCompare(b.chemin))
}

// --- Markdown -------------------------------------------------------------------------------------

/**
 * Le texte tel qu'un lecteur le voit : les blocs de code et les commentaires HTML sont effacés,
 * remplacés par des lignes vides pour garder les numéros de ligne.
 */
export function visibleText(md: string): string {
  const withoutComments = md.replace(/<!--[\s\S]*?-->/g, (block) => block.replace(/[^\n]/g, ''))
  let closing: string | undefined
  return withoutComments
    .split('\n')
    .map((line) => {
      const opening = /^\s*(```|~~~)/.exec(line)?.[1]
      if (closing) {
        if (opening === closing) closing = undefined
        return ''
      }
      if (opening) {
        closing = opening
        return ''
      }
      return line
    })
    .join('\n')
}

export type Fields = Record<string, string | string[]>

export interface FrontMatter {
  champs: Fields
  /** Le reste du fichier, précédé de lignes vides pour garder les numéros de ligne. */
  corps: string
}

/** Le front-matter YAML simple d'une Fiche (`cle: valeur`, listes `[a, b]` ou `- a`). */
export function frontMatter(md: string): FrontMatter | undefined {
  const lines = md.split('\n')
  if (lines[0]?.trim() !== '---') return undefined
  const end = lines.findIndex((line, i) => i > 0 && line.trim() === '---')
  if (end < 0) return undefined
  const fields: Fields = {}
  let last: string | undefined
  for (const line of lines.slice(1, end)) {
    const element = /^\s+-\s+(.*)$/.exec(line)
    if (element && last) {
      const current = fields[last]
      fields[last] = [...(Array.isArray(current) ? current : []), simpleValue(element[1] ?? '')]
      continue
    }
    const pair = /^([A-Za-z_][\w-]*)\s*:\s*(.*)$/.exec(line)
    if (!pair) continue
    const [, key = '', raw = ''] = pair
    last = key
    const value = raw.trim()
    if (value.startsWith('[') && value.endsWith(']'))
      fields[key] = value
        .slice(1, -1)
        .split(',')
        .map(simpleValue)
        .filter((v) => v !== '')
    else fields[key] = value === '' ? [] : simpleValue(value)
  }
  return { champs: fields, corps: `${'\n'.repeat(end + 1)}${lines.slice(end + 1).join('\n')}` }
}

function simpleValue(raw: string): string {
  const v = raw.trim()
  return /^(['"]).*\1$/.test(v) ? v.slice(1, -1) : v
}

/** Un champ du front-matter lu comme une liste (une valeur seule devient une liste d'un élément). */
export function list(fields: Fields, key: string): string[] {
  const value = fields[key]
  if (value === undefined) return []
  return (Array.isArray(value) ? value : [value]).filter((v) => v !== '' && v !== '—')
}

export function text(fields: Fields, key: string): string | undefined {
  const value = fields[key]
  return typeof value === 'string' ? value : undefined
}

export interface SheetSection {
  titre: string
  /** Numéro de ligne (à partir de 1) du titre. */
  ligne: number
  /** Le texte visible de la rubrique, sans son titre. */
  contenu: string
  /** Le premier numéro de ligne du contenu. */
  debut: number
}

/** Les rubriques (titres `## `) d'un texte Markdown, hors blocs de code et commentaires. */
export function sheetSections(md: string): SheetSection[] {
  const result: SheetSection[] = []
  visibleText(md)
    .split('\n')
    .forEach((line, i) => {
      const title = /^## (.+?)\s*#*\s*$/.exec(line)?.[1]
      if (title) result.push({ titre: title, ligne: i + 1, contenu: '', debut: i + 2 })
      else {
        const last = result.at(-1)
        if (last) last.contenu += `${line}\n`
      }
    })
  return result
}

export interface Table {
  entete: string[]
  lignes: { cellules: string[]; ligne: number }[]
  /** Numéro de ligne de l'en-tête. */
  ligne: number
}

/** Les tableaux GFM d'un texte (déjà débarrassé du code et des commentaires si besoin). */
export function tables(md: string, firstLine = 1): Table[] {
  const lines = md.split('\n')
  const result: Table[] = []
  let i = 0
  while (i < lines.length) {
    const header = lines[i] ?? ''
    const separator = lines[i + 1] ?? ''
    if (header.trim().startsWith('|') && /^\s*\|?\s*:?-{3,}/.test(separator)) {
      const table: Table = { entete: cells(header), lignes: [], ligne: i + firstLine }
      i += 2
      while (i < lines.length && (lines[i] ?? '').trim().startsWith('|')) {
        table.lignes.push({ cellules: cells(lines[i] ?? ''), ligne: i + firstLine })
        i++
      }
      result.push(table)
    } else i++
  }
  return result
}

function cells(line: string): string[] {
  let body = line.trim()
  if (body.startsWith('|')) body = body.slice(1)
  if (body.endsWith('|') && !body.endsWith('\\|')) body = body.slice(0, -1)
  return body.split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'))
}

/** Les mots entre accents graves d'une cellule ou d'une ligne : `` `a`, `b` `` → `['a', 'b']`. */
export function codes(rawText: string): string[] {
  return [...rawText.matchAll(/`([^`]+)`/g)].map((m) => m[1] ?? '')
}

export interface NamedLine {
  /** La cellule de chaque colonne attendue, par nom de colonne. */
  cellules: Record<string, string>
  ligne: number
}

export interface NamedTables {
  lignes: NamedLine[]
  /** Les tableaux qui portent au moins deux colonnes attendues sans les porter toutes. */
  illisibles: { ligne: number; absentes: string[] }[]
}

/**
 * Les lignes des tableaux qui portent toutes les colonnes `expectedValues`, lues par nom de colonne :
 * l'ordre des colonnes et les colonnes en plus n'ont pas d'importance.
 */
export function namedTables(md: string, expectedValues: string[], firstLine = 1): NamedTables {
  const result: NamedTables = { lignes: [], illisibles: [] }
  for (const t of tables(md, firstLine)) {
    const present = expectedValues.filter((name) => t.entete.includes(name))
    if (present.length < expectedValues.length) {
      if (present.length >= 2)
        result.illisibles.push({
          ligne: t.ligne,
          absentes: expectedValues.filter((name) => !t.entete.includes(name)),
        })
      continue
    }
    for (const { cellules: cells, ligne: line } of t.lignes)
      result.lignes.push({
        cellules: Object.fromEntries(
          expectedValues.map((name) => [name, cells[t.entete.indexOf(name)] ?? '']),
        ),
        ligne: line,
      })
  }
  return result
}

/** Le nom de fichier d'une Fiche : le nom français en ASCII (« Zone de texte » → `zone-de-texte`). */
export function fileName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** La phrase avec sa majuscule : l'énoncé d'une règle s'écrit en minuscule après ses deux-points. */
export const capitalized = (sentence: string) =>
  sentence.charAt(0).toLocaleUpperCase('fr') + sentence.slice(1)

/** L'ancre qu'un titre reçoit sur GitHub (sans le suffixe des doublons). */
export function anchorOf(title: string): string {
  return title
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '')
    .replace(/ /g, '-')
}

/** Les ancres d'un fichier Markdown : ses titres, comme GitHub les numérote, et ses `id` explicites. */
export function anchorsOf(md: string): Set<string> {
  const anchors = new Set<string>()
  const seen = new Map<string, number>()
  for (const line of visibleText(md).split('\n')) {
    const title = /^#{1,6}\s+(.+?)\s*#*\s*$/.exec(line)?.[1]
    if (!title) continue
    const base = anchorOf(title)
    const n = seen.get(base) ?? 0
    seen.set(base, n + 1)
    anchors.add(n === 0 ? base : `${base}-${n}`)
  }
  for (const [, id = ''] of md.matchAll(/\b(?:id|name)="([^"]+)"/g)) anchors.add(id.toLowerCase())
  return anchors
}

/** Résout un lien relatif depuis un fichier de la doc, en chemin POSIX depuis la racine du dépôt. */
export function resolve(from: string, target: string): string {
  return posix.normalize(posix.join(DOC_ROOT, posix.dirname(from), target))
}

/**
 * Les liens d'un texte Markdown, hors code : liens directs `[t](cible)` et définitions de
 * référence `[f]: cible`, avec leur numéro de ligne.
 */
export function links(md: string): { cible: string; ligne: number }[] {
  return visibleText(md)
    .split('\n')
    .flatMap((line, i) => {
      const definition = /^ {0,3}\[([^\]]+)\]:\s*<?([^\s>]+)>?/.exec(line)
      const withoutCode = line.replace(/`[^`]*`/g, '')
      const targets = definition
        ? [definition[2] ?? '']
        : [
            ...withoutCode.matchAll(
              /\]\(\s*<?([^)\s>]+)>?(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/g,
            ),
          ].map((m) => m[1] ?? '')
      return targets.map((target) => ({ cible: target, ligne: i + 1 }))
    })
}

/** Un lien vers un autre site (`https:`, `mailto:`…), qui ne se vérifie pas ici. */
export const isExternal = (target: string) => /^[a-z][a-z0-9+.-]*:/i.test(target)
