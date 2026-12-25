// `webisport-design verifier` (ADR 0008, récit 55) : trois choses, et rien d'autre (ni les tests
// du Support, ni ses lints propres, ni capture) :
//   1. le lint des règles Floor et Reflex de la Gamme, passé par le Cliquet ;
//   2. le contrôle des Levées, et du tutoiement de l'Assistant (`assistant.ts`) ;
//   3. l'accord du skill et du paquet.
//
//   verifier                        tout le Support (le script `design:check`)
//   verifier <fichiers…>            ces fichiers seulement
//   verifier --modifies             les fichiers modifiés depuis la base de la branche (hook Stop)
//   verifier --floor <fichier>      les seuls échecs Floor de ce fichier, sans réécrire le Cliquet
//                                   ni contrôler l'accord (hook PostToolUse)
//   verifier --absorber=<r1,r2>     fait entrer l'existant de ces règles dans le Cliquet, dans la PR
//                                   qui active une règle ou monte le paquet
//
// Un compte qui baisse réécrit le Cliquet de `webisport-design.json` : la réécriture fait partie du
// diff. Repris de Katalyx (`garde-fous/verifier.ts`), ast-grep à la place de Biome.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { checkAgreement } from './agreement.ts'
import { checkAssistant, checkDeclaration, withoutAssistant } from './assistant.ts'
import { branchBase, gitIn } from './base.ts'
import { scan } from './engine.ts'
import { addedEntries, applyRatchet, type Ratchet, sortRatchet } from './ratchet.ts'
import { activeRules, readLevels } from './rules.ts'
import {
  CONFIGURATION,
  type Configuration,
  changedFiles,
  fromRoot,
  isJudged,
  readConfiguration,
  supportSources,
  writeConfiguration,
} from './support.ts'
import { checkWaivers, unwaived } from './waivers.ts'

const RULES = 'doc/socle/regles.md et doc/<gamme>/regles.md du skill design-system'

/** La configuration à la base de la branche, pour refuser une entrée du Cliquet écrite à la main. */
function baseConfiguration(
  root: string,
): { configuration: Configuration; ref: string; renames: Map<string, string> } | undefined {
  const base = branchBase(root)
  if (!base) return undefined
  try {
    const raw = JSON.parse(
      gitIn(root)('show', `${base.sha}:${CONFIGURATION}`),
    ) as Partial<Configuration>
    return {
      ref: base.ref,
      renames: renamesSince(root, base.sha),
      configuration: {
        range: raw.range ?? 'outils',
        identity: raw.identity ?? 'webisport',
        assistant: raw.assistant ?? [],
        rules: raw.rules ?? [],
        ratchet: raw.ratchet ?? {},
      },
    }
  } catch {
    // Pas encore de configuration à la base : la branche installe les garde-fous.
    return undefined
  }
}

/** Les fichiers renommés depuis la base (nouveau chemin → ancien), d'après Git. */
function renamesSince(root: string, sha: string): Map<string, string> {
  const renames = new Map<string, string>()
  try {
    const out = gitIn(root)('diff', '--name-status', '-M', '--diff-filter=R', sha)
    for (const line of out.split('\n')) {
      const [, old, renamed] = line.split('\t')
      if (old && renamed) renames.set(renamed, old)
    }
  } catch {
    // Sans Git lisible, aucun renommage n'est reconnu : le Cliquet reste au plus strict.
  }
  return renames
}

function readSources(root: string, files: string[]): Map<string, string> {
  const sources = new Map<string, string>()
  for (const f of files)
    if (existsSync(join(root, f))) sources.set(f, readFileSync(join(root, f), 'utf8'))
  return sources
}

const total = (ratchet: Ratchet) =>
  Object.values(ratchet).reduce((n, r) => n + Object.values(r).reduce((m, c) => m + c, 0), 0)

/** Lance la vérification ; écrit son compte rendu par `write`, et dit si elle passe. */
export function verify(
  root: string,
  args: string[],
  write: (line: string) => void = console.log,
): boolean {
  const configuration = readConfiguration(root)
  if (typeof configuration === 'string') {
    write(`webisport-design verifier : ${configuration}`)
    return false
  }
  const levels = readLevels()
  const rules = activeRules(configuration.range, configuration.identity, levels)
  const absorb = args
    .find((a) => a.startsWith('--absorber='))
    ?.slice('--absorber='.length)
    .split(',')
    .filter(Boolean)
  const floor = args.includes('--floor')
  const modified = args.includes('--modifies')
  const named = args
    .filter((a) => !a.startsWith('--'))
    .map((a) => fromRoot(root, a))
    .filter((f): f is string => f !== undefined && isJudged(f))
  const partial = modified ? changedFiles(root) : named.length > 0 ? named : undefined
  if ((floor || modified) && (partial ?? []).length === 0) {
    write('webisport-design verifier : ok (aucun fichier à juger)')
    return true
  }
  const files = partial ?? supportSources(root)
  const sources = readSources(root, files)
  const waivers = checkWaivers(sources, levels)
  const result = scan(root, files, rules)
  const assistant = checkAssistant(sources, configuration.assistant)
  const diagnostics = withoutAssistant(unwaived(result.diagnostics, waivers.accepted), assistant)

  if (floor) {
    const verdict = applyRatchet(diagnostics, configuration.ratchet, { files })
    const lines = verdict.failures
      .filter((e) => levels.get(e.rule)?.niveau === 'Floor')
      .flatMap((e) => e.diagnostics.map((d) => `${d.file}:${d.line}  ${d.message}`))
      .concat(assistant.refused)
    if (lines.length === 0) return true
    write(
      'webisport-design verifier --floor : règles Floor en échec (aucune Levée ne les autorise) :',
    )
    for (const l of lines.slice(0, 10)) write(`  ${l}`)
    if (lines.length > 10) write(`  … et ${lines.length - 10} autres`)
    write(`Corriger avec un rôle ou une Fiche de la Gamme ; voir ${RULES}.`)
    return false
  }

  let ok = true
  if (JSON.stringify(rules) !== JSON.stringify([...configuration.rules].sort())) {
    ok = false
    write(
      `${CONFIGURATION} ne liste pas les règles de cette version du paquet : relancer « npx webisport-design init --gamme ${configuration.range} --identite ${configuration.identity} », puis absorber les règles nouvelles (--absorber=<règle>).`,
    )
  }
  if (result.others.length > 0) {
    ok = false
    write('ast-grep, hors règles du design system (fichier illisible ou règle en erreur) :')
    for (const o of result.others) write(`  ${o}`)
  }

  const verdict = applyRatchet(diagnostics, configuration.ratchet, { files: partial, absorb })
  for (const e of verdict.failures) {
    ok = false
    const niveau = levels.get(e.rule)?.niveau ?? '?'
    const what =
      e.allowed === 0 ? 'paire nouvelle' : `${e.count} infractions pour ${e.allowed} au Cliquet`
    write(`\n${e.file} — ${e.rule}, ${niveau} (${what}) :`)
    for (const d of e.diagnostics) write(`  ${d.file}:${d.line}  ${d.message}`)
  }
  if (verdict.failures.length > 0)
    write(
      `\nLe Cliquet refuse toute infraction nouvelle, Floor compris : corriger le code (${RULES}). Une règle Reflex se lève par « ast-grep-ignore: <règle> — <raison> » ; une règle Floor ne se lève jamais.`,
    )

  const base = baseConfiguration(root)
  const added = base
    ? addedEntries(
        base.configuration.ratchet,
        verdict.ratchet,
        base.configuration.rules,
        base.renames,
      )
    : []
  if (added.length > 0) {
    ok = false
    write(
      `\nEntrées du Cliquet ajoutées par rapport à ${base?.ref}, refusées (seule une règle que la branche active absorbe son existant) :`,
    )
    for (const a of added) write(`  ${a}`)
  }

  if (waivers.refused.length > 0) {
    ok = false
    write('\nLevées refusées :')
    for (const r of waivers.refused) write(`  ${r}`)
  }

  const informal = [...checkDeclaration(root, configuration.assistant), ...assistant.refused]
  if (informal.length > 0) {
    ok = false
    write('\nTutoiement de l’Assistant, refusé (doc/outils/composants/assistant.md) :')
    for (const r of informal) write(`  ${r}`)
  }

  const disagreements = checkAgreement(root)
  if (disagreements.length > 0) {
    ok = false
    write('\nSkill et paquet en désaccord :')
    for (const d of disagreements) write(`  ${d}`)
  }

  if (JSON.stringify(verdict.ratchet) !== JSON.stringify(sortRatchet(configuration.ratchet))) {
    writeConfiguration(root, { ...configuration, ratchet: verdict.ratchet })
    for (const d of verdict.decreases) write(`Cliquet à la baisse : ${d}`)
    if (absorb) write(`Cliquet : existant absorbé pour ${absorb.join(', ')}`)
  }
  write(
    ok
      ? `webisport-design verifier : ok (${files.length} fichiers, ${diagnostics.length} infractions, ${total(verdict.ratchet)} au Cliquet)`
      : 'webisport-design verifier : ÉCHEC',
  )
  return ok
}
