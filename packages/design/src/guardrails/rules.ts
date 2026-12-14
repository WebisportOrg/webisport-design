// Les règles telles que le paquet les livre (ADR 0008) : `rules/levels.json`, écrit par
// `pnpm design:tokens` depuis les trois `regles.md` (la doc n'est pas dans un Support), et les
// règles ast-grep `rules/<identifiant>.yml`, un document par langage. Une règle de la partie
// `socle` vaut pour tout Support ; une règle d'une Gamme, pour les Supports de cette Gamme. Repris
// de Katalyx (`garde-fous/niveaux.ts`).
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/** La racine du paquet : `src/guardrails` et `dist/guardrails` sont à la même profondeur. */
export const PACKAGE_ROOT = join(import.meta.dirname, '../..')
export const RULES_DIR = join(PACKAGE_ROOT, 'rules')
const LEVELS = join(RULES_DIR, 'levels.json')

export const PACKAGE_VERSION = (
  JSON.parse(readFileSync(join(PACKAGE_ROOT, 'package.json'), 'utf8')) as { version: string }
).version

export const RANGES = ['outils', 'publication'] as const
export type Range = (typeof RANGES)[number]
export const IDENTITIES = ['webisport', 'club'] as const
export type Identity = (typeof IDENTITIES)[number]

/** Les règles qui ne jugent qu'un Support à l'identité d'un Club. */
const CLUB_ONLY = ['emblem-on-club-support']

export interface RuleLevel {
  niveau: string
  verificateurs: string[]
  /** `socle`, `outils` ou `publication`. */
  partie: string
}

export type Levels = Map<string, RuleLevel>

export function readLevels(): Levels {
  return new Map(
    Object.entries(JSON.parse(readFileSync(LEVELS, 'utf8')) as Record<string, RuleLevel>),
  )
}

/** Les identifiants des règles ast-grep livrées : un fichier `<identifiant>.yml` par règle. */
export function shippedRules(dir = RULES_DIR): string[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith('.yml'))
    .map((f) => f.slice(0, -'.yml'.length))
    .sort()
}

/** Les règles qui jugent un Support de cette Gamme et de cette identité, triées. */
export function activeRules(range: Range, identity: Identity, levels = readLevels()): string[] {
  return shippedRules().filter((id) => {
    const partie = levels.get(id)?.partie
    if (partie !== 'socle' && partie !== range) return false
    return identity === 'club' || !CLUB_ONLY.includes(id)
  })
}

/** L'identifiant de la règle d'un diagnostic : `hardcoded-color/dart` → `hardcoded-color`. */
export const ruleOf = (astGrepId: string) => astGrepId.split('/')[0] ?? astGrepId
