// `pnpm site:verifier` (spec #78, récits 60, 65 et 66) : l'étape du site dans `pnpm verifier`. Le site
// est un Support des Outils : `design:check` le juge pendant qu'il se construit, puis les liens et
// Playwright avec axe jugent ensemble le site construit.
//
//   pnpm site:verifier                                          tout le site
//   pnpm site:verifier bouton socle/elevation                   ces Fiches seulement
//   pnpm site:verifier bouton --themes webisport,jaune-bleu-nuit  et leurs exemples sous ces Thèmes
//   pnpm site:verifier themes-de-club bien-demarrer             ces pages écrites à la main
//
// Une Fiche se nomme par son fichier, avec sa partie quand il y en a deux ; une page écrite à la main,
// par son adresse (`principes`, `themes-de-club`, `bien-demarrer`, `contribuer`). Un Thème, par son `id` des
// vecteurs (`packages/design/derivation/vecteurs.json`). La construction, `design:check` et les liens
// portent toujours sur tout le site : ils durent quelques secondes. Le site se sert sur un port libre.
import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { ALL_SHEETS, ALL_THEMES, isHandwritten, isNamed } from '../site/verification/scope.ts'
import { serve } from '../site/verification/server.ts'

const REPO = join(import.meta.dirname, '..')

function stop(message: string): never {
  console.error(`site:verifier : ${message}`)
  process.exit(1)
}

const { positionals: sheets, values } = parseArgs({
  allowPositionals: true,
  options: { themes: { type: 'string', default: '' } },
})
const themes = values.themes.split(',').filter(Boolean)
for (const name of sheets.filter((name) => !isHandwritten(name))) {
  const matches = ALL_SHEETS.filter((e) => isNamed(e, name))
  if (matches.length === 0) stop(`aucune Fiche ni page « ${name} »`)
  if (matches.length > 1)
    stop(`« ${name} » nomme ${matches.map((e) => `${e.part}/${e.slug}`).join(' et ')} : précisez`)
}
for (const id of themes.filter((id) => !ALL_THEMES.some((t) => t.id === id)))
  stop(`aucun Thème « ${id} » (${ALL_THEMES.map((t) => t.id).join(', ')})`)

/** Lance une commande et montre sa sortie d'un bloc à sa fin, pour que deux ne se mêlent pas. */
function run(name: string, command: string[], env: Record<string, string> = {}): Promise<boolean> {
  const start = performance.now()
  const [bin = '', ...args] = command
  const child = spawn(bin, args, { cwd: REPO, env: { ...process.env, ...env } })
  const output: Buffer[] = []
  child.stdout.on('data', (b: Buffer) => output.push(b))
  child.stderr.on('data', (b: Buffer) => output.push(b))
  return new Promise((resolve) => {
    child.on('error', (e) => output.push(Buffer.from(e.message)))
    child.on('close', (code) => {
      const seconds = ((performance.now() - start) / 1000).toFixed(1).replace('.', ',')
      console.log(`── site, ${name} : ${code === 0 ? 'ok' : 'ÉCHEC'}, ${seconds} s`)
      if (code !== 0 || name === 'navigateur') console.log(Buffer.concat(output).toString())
      resolve(code === 0)
    })
  })
}

const SITE = ['pnpm', '--filter', 'webisport-design-site']
const checked = run('design:check', [...SITE, 'design:check'])
if (!(await run('construction', [...SITE, 'build']))) {
  await checked
  process.exit(1)
}
const site = await serve()
const results = await Promise.all([
  checked,
  run('liens', ['node', 'site/verification/links.ts']),
  run(
    'navigateur',
    [
      'node',
      'node_modules/@playwright/test/cli.js',
      'test',
      '--config',
      'site/verification/playwright.config.ts',
    ],
    { SITE_ORIGIN: site.origin, SITE_SHEETS: sheets.join(','), SITE_THEMES: themes.join(',') },
  ),
])
site.close()
process.exit(results.every(Boolean) ? 0 : 1)
