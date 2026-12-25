// Le Support vu par les garde-fous : sa configuration `webisport-design.json` (sa Gamme, son
// identité, les règles actives écrites par `init`, son Cliquet) et les fichiers que le lint juge.
// Repris de Katalyx (`garde-fous/support.ts`), étendu à Dart et PHP.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { branchBase, gitIn } from './base.ts'
import { type Ratchet, sortRatchet } from './ratchet.ts'
import { IDENTITIES, type Identity, RANGES, type Range } from './rules.ts'

export const CONFIGURATION = 'webisport-design.json'
export const INIT =
  'npx webisport-design init --gamme <outils|publication> [--identite <webisport|club>]'

export interface Configuration {
  /** La Gamme du Support : `outils` ou `publication`. */
  range: Range
  /** L'identité que porte le Support : celle de Webisport, ou celle d'un Club. */
  identity: Identity
  /** Les fichiers de l'Assistant, les seuls où un texte repéré tutoie (`assistant.ts`). */
  assistant: string[]
  /** Les règles lint actives à la version du paquet qu'`init` a vue : une montée les change. */
  rules: string[]
  ratchet: Ratchet
}

/** La configuration d'un Support, ou un message qui dit quoi faire. */
export function readConfiguration(root: string): Configuration | string {
  const path = join(root, CONFIGURATION)
  if (!existsSync(path)) return `${CONFIGURATION} absent : lancer « ${INIT} »`
  let raw: Partial<Configuration>
  try {
    raw = JSON.parse(readFileSync(path, 'utf8')) as Partial<Configuration>
  } catch {
    return `${CONFIGURATION} illisible : ce n’est pas du JSON`
  }
  if (!RANGES.includes(raw.range as Range))
    return `${CONFIGURATION} : « range » vaut ${RANGES.join(' ou ')}`
  if (!IDENTITIES.includes(raw.identity as Identity))
    return `${CONFIGURATION} : « identity » vaut ${IDENTITIES.join(' ou ')}`
  const assistant: unknown = raw.assistant ?? []
  if (!Array.isArray(assistant) || !assistant.every((f) => typeof f === 'string'))
    return `${CONFIGURATION} : « assistant » est une liste de fichiers`
  return {
    range: raw.range as Range,
    identity: raw.identity as Identity,
    assistant,
    rules: raw.rules ?? [],
    ratchet: raw.ratchet ?? {},
  }
}

export function writeConfiguration(root: string, configuration: Configuration): void {
  const { range, identity, assistant, rules, ratchet } = configuration
  // Un Support sans Assistant n'en porte pas la clé.
  const declared = assistant.length > 0 ? { assistant } : {}
  writeFileSync(
    join(root, CONFIGURATION),
    `${JSON.stringify({ range, identity, ...declared, rules, ratchet: sortRatchet(ratchet) }, null, 2)}\n`,
  )
}

/** Les sources que le lint juge : Dart, PHP, CSS, JS et TS, hors tests, sorties et dépendances. */
const SOURCES = /\.(?:dart|php|css|[cm]?[jt]sx?)$/
const OUTSIDE =
  /(?:^|\/)(?:node_modules|vendor|\.dart_tool|\.next|dist|build|out|coverage|\.claude|\.agents|skills|__tests__|e2e)\/|(?:^|\/)assets\/vendor\/webisport-design\/|\.(?:test|spec|stories)\.[cm]?[jt]sx?$|_test\.dart$|\.(?:g|freezed|gr|mocks)\.dart$|\.d\.[cm]?ts$|\.min\.(?:js|css)$/
export const isJudged = (f: string) => SOURCES.test(f) && !OUTSIDE.test(f)

const posix = (path: string) => path.split(sep).join('/')

/** Un chemin depuis la racine du Support, s'il est dedans. */
export function fromRoot(root: string, path: string): string | undefined {
  const rel = posix(relative(root, join(root, path)))
  return rel.startsWith('../') ? undefined : rel
}

/** Toutes les sources du Support : suivies ou nouvelles hors `.gitignore`, ou tout le dossier. */
export function supportSources(root: string): string[] {
  let list: string[]
  try {
    list = gitIn(root)('ls-files', '-co', '--exclude-standard').split('\n')
  } catch {
    list = readdirSync(root, { recursive: true, encoding: 'utf8' }).map(posix)
  }
  return list.filter((f) => f && isJudged(f) && existsSync(join(root, f))).sort()
}

/** Les sources modifiées depuis la base de la branche, commitées ou non, et les nouvelles. */
export function changedFiles(root: string): string[] {
  const git = gitIn(root)
  const base = branchBase(root)
  const lines = (text: string) => text.split('\n').filter(Boolean)
  let changed: string[] = []
  try {
    changed = lines(git('diff', '--name-only', '--diff-filter=d', base?.sha ?? 'HEAD'))
  } catch {
    return []
  }
  const fresh = lines(git('ls-files', '-o', '--exclude-standard'))
  return [...new Set([...changed, ...fresh])].filter(isJudged).sort()
}
