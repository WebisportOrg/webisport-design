// `webisport-design init --gamme <outils|publication> [--identite <webisport|club>]` (ADR 0008,
// récit 54) : tout ce qu'un Support reçoit des garde-fous, sans rien recopier à la main.
// Idempotent : on le relance à chaque montée du paquet, et il ne touche qu'à ses quatre entrées.
//   - le script `"design:check": "webisport-design verifier"` du `package.json`. Un Support sans
//     `package.json` (une app Flutter, le plugin PHP) en reçoit un minimal, qui épingle le paquet ;
//   - les hooks PostToolUse et Stop dans `.claude/settings.json`, fusionnés avec ceux du Support ;
//   - `webisport-design.json` : la Gamme, l'identité, les règles actives de cette version, et le
//     Cliquet, gardé tel quel ;
//   - le skill `design-system`, copié du paquet dans `.claude/skills/design-system/`, à sa version
//     (ADR 0007, récit 49).
// À une montée, il dit aussi ce qui a changé dans les règles (#67) : il compare les `regles.md` du
// skill déjà installé, d'une version antérieure, à ceux du paquet, avant de remplacer le skill.
// Repris de Katalyx (`garde-fous/init.ts`).
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { parseArgs } from 'node:util'
import { SKILL } from './agreement.ts'
import {
  activeRules,
  IDENTITIES,
  type Identity,
  PACKAGE_ROOT,
  PACKAGE_VERSION,
  RANGES,
  type Range,
} from './rules.ts'
import { CONFIGURATION, readConfiguration, writeConfiguration } from './support.ts'

export const SCRIPT = 'webisport-design verifier'
export const USAGE_INIT =
  'webisport-design init --gamme <outils|publication> [--identite <webisport|club>]'
const SETTINGS = '.claude/settings.json'
const SKILL_TARGET = `.claude/skills/${SKILL}`
/** Le binaire du paquet installé : un hook ne passe pas par npx, il doit répondre vite. */
const BIN = 'node "$CLAUDE_PROJECT_DIR/node_modules/@webisport/design/dist/cli/bin.js"'
/** Ce qui reconnaît un hook écrit par `init`, pour le remplacer sans le dupliquer. */
const MARK = '@webisport/design/dist/cli/bin.js'

/**
 * Le skill que le paquet livre : `skill/design-system/` dans le paquet publié (copié au `prepack`),
 * `skills/design-system/` du dépôt dans le workspace.
 */
export function skillSource(): string {
  const packed = join(PACKAGE_ROOT, 'skill', SKILL)
  return existsSync(packed) ? packed : join(PACKAGE_ROOT, '../../skills', SKILL)
}

interface Hook {
  type: string
  command: string
  timeout?: number
}
interface HookGroup {
  matcher?: string
  hooks: Hook[]
}
type Settings = { hooks?: Record<string, HookGroup[]> } & Record<string, unknown>

const OUR_HOOKS: Record<string, HookGroup> = {
  PostToolUse: {
    matcher: 'Edit|Write|MultiEdit',
    hooks: [{ type: 'command', command: `${BIN} hook post-tool-use`, timeout: 60 }],
  },
  Stop: { hooks: [{ type: 'command', command: `${BIN} hook stop`, timeout: 300 }] },
}

/** Le retrait d'un JSON tel qu'écrit, pour le réécrire sans bruit dans le diff. */
const indent = (text: string) => /^\{\n([ \t]+)"/.exec(text)?.[1] ?? '  '

function writeJson(path: string, value: unknown, before?: string): void {
  const text = `${JSON.stringify(value, null, before ? indent(before) : 2)}\n`
  if (text === before) return
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, text)
}

function script(root: string): void {
  const path = join(root, 'package.json')
  if (!existsSync(path)) {
    writeJson(path, {
      private: true,
      scripts: { 'design:check': SCRIPT },
      devDependencies: { '@webisport/design': PACKAGE_VERSION },
    })
    return
  }
  const before = readFileSync(path, 'utf8')
  const pkg = JSON.parse(before) as { scripts?: Record<string, string> }
  pkg.scripts = { ...pkg.scripts, 'design:check': SCRIPT }
  writeJson(path, pkg, before)
}

function hooks(root: string): void {
  const path = join(root, SETTINGS)
  const before = existsSync(path) ? readFileSync(path, 'utf8') : undefined
  const settings = (before ? JSON.parse(before) : {}) as Settings
  const all = { ...settings.hooks }
  for (const [event, ours] of Object.entries(OUR_HOOKS)) {
    // Les groupes du Support restent ; les nôtres sont retirés puis remis à jour.
    const others = (all[event] ?? [])
      .map((g) => ({ ...g, hooks: g.hooks.filter((h) => !h.command.includes(MARK)) }))
      .filter((g) => g.hooks.length > 0)
    all[event] = [...others, ours]
  }
  writeJson(path, { ...settings, hooks: all }, before)
}

interface InstalledRule {
  level: string
  checkers: string
  statement: string
}

/** Une ligne d'un `regles.md` : identifiant, niveau, vérificateurs, énoncé, source. */
const RULE_LINE = /^\| `([a-z0-9-]+)` \| (\S+) \| ([^|]+) \| (.+) \| [^|]* \|$/gm

/** Les règles du Socle et d'une Gamme, lues dans la doc d'un skill. */
function rulesOfSkill(skillFolder: string, range: Range): Map<string, InstalledRule> {
  const rules = new Map<string, InstalledRule>()
  for (const part of ['socle', range]) {
    const path = join(skillFolder, 'doc', part, 'regles.md')
    if (!existsSync(path)) continue
    for (const [, id = '', level = '', checkers = '', statement = ''] of readFileSync(
      path,
      'utf8',
    ).matchAll(RULE_LINE))
      rules.set(id, { level, checkers, statement })
  }
  return rules
}

/** Une règle retirée garde sa ligne, « Retirée » en tête de son énoncé (Fiche Règles). */
const isRetired = (rule: InstalledRule) => /^\W*Retirée(?!\p{L})/u.test(rule.statement)

/** Ce qui change entre deux jeux de règles, une ligne par règle, triées par identifiant. */
function ruleChanges(
  before: Map<string, InstalledRule>,
  after: Map<string, InstalledRule>,
): string[] {
  const ids = [...new Set([...before.keys(), ...after.keys()])].sort()
  return ids.flatMap((id) => {
    const old = before.get(id)
    const now = after.get(id)
    if (!now || isRetired(now)) return old && !isRetired(old) ? [`${id} : retirée`] : []
    if (!old) return [`${id} : nouvelle, ${now.level}, ${now.checkers}`]
    const parts = [
      old.level === now.level ? '' : `${old.level} → ${now.level}`,
      old.checkers === now.checkers ? '' : `${old.checkers} → ${now.checkers}`,
      old.statement === now.statement ? '' : 'énoncé changé',
    ].filter((part) => part !== '')
    if (parts.length === 0) return []
    return [`${id} : ${parts.join(', ')}${old.level === now.level ? `, ${now.level}` : ''}`]
  })
}

/** Remplace la copie du skill par celle du paquet : un fichier retiré du skill disparaît. */
function skill(root: string): void {
  const target = join(root, SKILL_TARGET)
  rmSync(target, { recursive: true, force: true })
  mkdirSync(dirname(target), { recursive: true })
  cpSync(skillSource(), target, { recursive: true })
}

export function init(
  root: string,
  args: string[],
  write: (line: string) => void = console.log,
): boolean {
  let values: { gamme?: string; identite?: string }
  try {
    values = parseArgs({
      args,
      options: { gamme: { type: 'string' }, identite: { type: 'string' } },
    }).values
  } catch {
    values = {}
  }
  const range = values.gamme as Range | undefined
  const existing = existsSync(join(root, CONFIGURATION)) ? readConfiguration(root) : undefined
  const kept = existing && typeof existing !== 'string' ? existing : undefined
  const identity = (values.identite ?? kept?.identity ?? 'webisport') as Identity
  if (!range || !RANGES.includes(range) || !IDENTITIES.includes(identity)) {
    write(`usage : ${USAGE_INIT}`)
    return false
  }
  const installed = rulesOfSkill(join(root, SKILL_TARGET), range)
  const changes =
    installed.size === 0 ? [] : ruleChanges(installed, rulesOfSkill(skillSource(), range))
  script(root)
  hooks(root)
  skill(root)
  const rules = activeRules(range, identity)
  writeConfiguration(root, {
    range,
    identity,
    assistant: kept?.assistant ?? [],
    rules,
    ratchet: kept?.ratchet ?? {},
  })
  write(
    `webisport-design init : Gamme ${range}, identité ${identity}, ${rules.length} règles actives ; script design:check, hooks de ${SETTINGS}, skill ${SKILL_TARGET} et ${CONFIGURATION} à jour. Lancer « npm run design:check », et absorber l’existant d’une règle nouvelle par « npx webisport-design verifier --absorber=<règle> ».`,
  )
  if (changes.length > 0)
    write(
      `Règles changées depuis le skill installé (une règle Reflex admet une Levée, une règle Floor jamais) :\n${changes.map((c) => `  ${c}`).join('\n')}`,
    )
  return true
}
