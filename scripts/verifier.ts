// `pnpm verifier` : tout ce que la CI `verifier` lance, en local (récit 3, ADR 0006). Un ticket est
// fini quand cette commande est verte, et elle seule en décide. Les étapes tournent ensemble ;
// chacune garde sa sortie, montrée d'un bloc à sa fin, puis un bilan donne la durée de chacune. Le
// code de sortie est 1 dès qu'une étape échoue. Repris de Katalyx (`scripts/verifier.ts`).
//
// `pnpm verifier:rapide` (`--rapide`) s'en tient à ce qui répond en quelques secondes : biome, le
// typage, Vitest et le `design:check` du site. Il sert pendant un ticket, et ne remplace pas la
// commande entière, que la CI joue toujours.
//
// Ajouter une étape : une ligne dans ÉTAPES, qui lance un script du package.json. La CI
// (`.github/workflows/verifier.yml`) ne lance que `pnpm verifier` : rien d'autre à toucher, sauf un
// outil système à installer dans le workflow (Flutter, gitleaks, le navigateur de Playwright).
import { spawn } from 'node:child_process'

interface Etape {
  nom: string
  commande: string[]
  /** Au-delà, l'étape est arrêtée et comptée en échec. */
  delaiMs?: number
  /** `rapide` : dans les deux commandes. `rapide seulement` : une étape de la complète, écourtée. */
  passage?: 'rapide' | 'rapide seulement'
}

const ETAPES: Etape[] = [
  // Biome : format et organisation des imports.
  { nom: 'biome', commande: ['pnpm', 'lint'], passage: 'rapide' },
  { nom: 'typecheck', commande: ['pnpm', 'typecheck'], passage: 'rapide' },
  // Vitest : la chaîne des jetons, le test de dérive, la règle de dérivation et `deriver`, les
  // formats de nombre, la release, les tests de la doc et la lecture d'une Fiche par le site.
  { nom: 'vitest', commande: ['pnpm', 'test'], delaiMs: 10 * 60_000, passage: 'rapide' },
  // Le paquet Dart : les constantes générées s'analysent, les formats de nombre passent leurs tests.
  { nom: 'dart', commande: ['pnpm', 'dart'], delaiMs: 10 * 60_000 },
  // Le site de documentation : `design:check`, la construction, les liens, puis Playwright et axe.
  { nom: 'site', commande: ['pnpm', 'site:verifier'], delaiMs: 10 * 60_000 },
  {
    nom: 'design:check du site',
    commande: ['pnpm', '--filter', 'webisport-design-site', 'design:check'],
    passage: 'rapide seulement',
  },
  // Aucun secret dans l'historique (gitleaks, récit 3).
  { nom: 'gitleaks', commande: ['pnpm', 'secrets'] },
]

interface Bilan {
  nom: string
  ok: boolean
  dureeMs: number
  note?: string
}

const secondes = (ms: number) => `${(ms / 1000).toFixed(1).replace('.', ',')} s`

function lancer(etape: Etape): Promise<Bilan> {
  const debut = performance.now()
  const [bin, ...args] = etape.commande as [string, ...string[]]
  const enfant = spawn(bin, args, {
    detached: true,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, FORCE_COLOR: process.env.FORCE_COLOR ?? '1' },
  })
  const sortie: Buffer[] = []
  enfant.stdout.on('data', (b: Buffer) => sortie.push(b))
  enfant.stderr.on('data', (b: Buffer) => sortie.push(b))
  let horsDelai = false
  const minuteur =
    etape.delaiMs === undefined
      ? undefined
      : setTimeout(() => {
          horsDelai = true
          if (enfant.pid !== undefined) process.kill(-enfant.pid, 'SIGKILL')
        }, etape.delaiMs)
  return new Promise((resolve) => {
    const fin = (ok: boolean, note?: string) => {
      clearTimeout(minuteur)
      const bilan = { nom: etape.nom, ok, dureeMs: performance.now() - debut, note }
      process.stdout.write(
        `\n━━━ ${etape.nom} : ${ok ? 'ok' : `ÉCHEC${note ? `, ${note}` : ''}`}, ${secondes(bilan.dureeMs)} ━━━\n${Buffer.concat(sortie).toString()}`,
      )
      resolve(bilan)
    }
    enfant.on('error', (e) => fin(false, e.message))
    enfant.on('close', (code) => {
      if (horsDelai) fin(false, `délai de ${secondes(etape.delaiMs ?? 0)} dépassé`)
      else fin(code === 0, code === 0 ? undefined : `code ${code}`)
    })
  })
}

const rapide = process.argv.includes('--rapide')
const etapes = ETAPES.filter((e) =>
  rapide ? e.passage !== undefined : e.passage !== 'rapide seulement',
)
const debut = performance.now()
process.stdout.write(`verifier : ${etapes.map((e) => e.nom).join(', ')} lancés ensemble…\n`)
const bilans = await Promise.all(etapes.map(lancer))
const largeur = Math.max(5, ...bilans.map((b) => b.nom.length))
process.stdout.write(
  `${[
    '',
    '━━━ bilan de verifier ━━━',
    ...bilans.map(
      (b) =>
        `${b.ok ? '✓' : '✗'} ${b.nom.padEnd(largeur)}  ${secondes(b.dureeMs).padStart(8)}${b.note ? `  (${b.note})` : ''}`,
    ),
    `  ${'total'.padEnd(largeur)}  ${secondes(performance.now() - debut).padStart(8)}`,
  ].join('\n')}\n`,
)
process.exit(bilans.every((b) => b.ok) ? 0 : 1)
