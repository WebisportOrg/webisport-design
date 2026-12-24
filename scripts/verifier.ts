// `pnpm verifier` : tout ce que la CI `verifier` lance, en local (récit 3, ADR 0006). Un ticket est
// fini quand cette commande est verte, et elle seule en décide. Les étapes tournent ensemble ;
// chacune garde sa sortie, montrée d'un bloc à sa fin, puis un bilan donne la durée de chacune. Le
// code de sortie est 1 dès qu'une étape échoue. Repris de Katalyx (`scripts/verifier.ts`).
//
// `pnpm verifier:rapide` (`--rapide`) s'en tient à ce qui répond en quelques secondes : biome, le
// typage, Vitest et le `design:check` du site. Il sert pendant un ticket, et ne remplace pas la
// commande entière, que la CI joue toujours.
//
// Ajouter une étape : une ligne dans STEPS, qui lance un script du package.json. La CI
// (`.github/workflows/verifier.yml`) ne lance que `pnpm verifier` : rien d'autre à toucher, sauf un
// outil système à installer dans le workflow (Flutter, gitleaks, le navigateur de Playwright).
import { spawn } from 'node:child_process'

interface Step {
  name: string
  command: string[]
  /** Au-delà, l'étape est arrêtée et comptée en échec. */
  timeoutMs?: number
  /** `both` : dans les deux commandes. `quick only` : une étape de la complète, écourtée. */
  runs?: 'both' | 'quick only'
}

const STEPS: Step[] = [
  // Biome : format et organisation des imports.
  { name: 'biome', command: ['pnpm', 'lint'], runs: 'both' },
  { name: 'typecheck', command: ['pnpm', 'typecheck'], runs: 'both' },
  // Vitest : la chaîne des jetons, le test de dérive, la règle de dérivation et `deriver`, les
  // formats de nombre, la release, les tests de la doc et la lecture d'une Fiche par le site.
  { name: 'vitest', command: ['pnpm', 'test'], timeoutMs: 10 * 60_000, runs: 'both' },
  // Le paquet Dart : les constantes générées s'analysent, les formats de nombre passent leurs tests.
  { name: 'dart', command: ['pnpm', 'dart'], timeoutMs: 10 * 60_000 },
  // Le site de documentation : `design:check`, la construction, les liens, puis Playwright et axe.
  { name: 'site', command: ['pnpm', 'site:verifier'], timeoutMs: 10 * 60_000 },
  {
    name: 'design:check du site',
    command: ['pnpm', '--filter', 'webisport-design-site', 'design:check'],
    runs: 'quick only',
  },
  // Aucun secret dans l'historique (gitleaks, récit 3).
  { name: 'gitleaks', command: ['pnpm', 'secrets'] },
]

interface Outcome {
  name: string
  ok: boolean
  durationMs: number
  note?: string
}

const seconds = (ms: number) => `${(ms / 1000).toFixed(1).replace('.', ',')} s`

function run(step: Step): Promise<Outcome> {
  const start = performance.now()
  const [bin, ...args] = step.command as [string, ...string[]]
  const child = spawn(bin, args, {
    detached: true,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, FORCE_COLOR: process.env.FORCE_COLOR ?? '1' },
  })
  const output: Buffer[] = []
  child.stdout.on('data', (b: Buffer) => output.push(b))
  child.stderr.on('data', (b: Buffer) => output.push(b))
  let timedOut = false
  const timer =
    step.timeoutMs === undefined
      ? undefined
      : setTimeout(() => {
          timedOut = true
          if (child.pid !== undefined) process.kill(-child.pid, 'SIGKILL')
        }, step.timeoutMs)
  return new Promise((resolve) => {
    const finish = (ok: boolean, note?: string) => {
      clearTimeout(timer)
      const outcome = { name: step.name, ok, durationMs: performance.now() - start, note }
      process.stdout.write(
        `\n━━━ ${step.name} : ${ok ? 'ok' : `ÉCHEC${note ? `, ${note}` : ''}`}, ${seconds(outcome.durationMs)} ━━━\n${Buffer.concat(output).toString()}`,
      )
      resolve(outcome)
    }
    child.on('error', (e) => finish(false, e.message))
    child.on('close', (code) => {
      if (timedOut) finish(false, `délai de ${seconds(step.timeoutMs ?? 0)} dépassé`)
      else finish(code === 0, code === 0 ? undefined : `code ${code}`)
    })
  })
}

const isQuick = process.argv.includes('--rapide')
const steps = STEPS.filter((e) => (isQuick ? e.runs !== undefined : e.runs !== 'quick only'))
const start = performance.now()
process.stdout.write(`verifier : ${steps.map((e) => e.name).join(', ')} lancés ensemble…\n`)
const outcomes = await Promise.all(steps.map(run))
const width = Math.max(5, ...outcomes.map((b) => b.name.length))
process.stdout.write(
  `${[
    '',
    '━━━ bilan de verifier ━━━',
    ...outcomes.map(
      (b) =>
        `${b.ok ? '✓' : '✗'} ${b.name.padEnd(width)}  ${seconds(b.durationMs).padStart(8)}${b.note ? `  (${b.note})` : ''}`,
    ),
    `  ${'total'.padEnd(width)}  ${seconds(performance.now() - start).padStart(8)}`,
  ].join('\n')}\n`,
)
process.exit(outcomes.every((b) => b.ok) ? 0 : 1)
