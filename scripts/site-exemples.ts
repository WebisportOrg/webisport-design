// `pnpm site:exemples` : les exemples d'une Fiche, tous sur une planche, pour les relire face à elle
// pendant qu'on les écrit (`docs/agents/exemples.md`). Construit les seuls cadres, sans le site, en
// quelques secondes. Rien ne s'y compare : c'est l'œil qui juge.
//
//   pnpm site:exemples bouton champ                        sous l'identité Webisport
//   pnpm site:exemples bouton --themes jaune-bleu-nuit     sous un Thème de référence, par son `id`
//   pnpm site:exemples bouton --telephone                  à largeur de téléphone
//
// Les planches vont dans `--dossier`, ou dans un dossier temporaire ; la commande donne leur chemin.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { chromium } from '@playwright/test'
import { exampleFile, type Option, readFragments } from '../coherence/exemples.ts'
import { frameAddress } from '../site/lib/examples.ts'
import { ALL_SHEETS, ALL_THEMES, isNamed } from '../site/verification/scope.ts'
import { serve } from '../site/verification/server.ts'

const REPO = join(import.meta.dirname, '..')
/** La largeur de la colonne de lecture du site, et celle d'un exemple au téléphone. */
const WIDTHS = { desktop: 860, phone: 358 }

function stop(message: string): never {
  console.error(`site:exemples : ${message}`)
  process.exit(1)
}

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    themes: { type: 'string', default: 'webisport' },
    telephone: { type: 'boolean', default: false },
    dossier: { type: 'string' },
  },
})
if (positionals.length === 0) stop('nommer au moins une Fiche')
const themes = values.themes.split(',')
for (const id of themes.filter((id) => !ALL_THEMES.some((t) => t.id === id)))
  stop(`aucun Thème « ${id} » (${ALL_THEMES.map((t) => t.id).join(', ')})`)
const sheets = positionals.map((name) => {
  const sheet = ALL_SHEETS.find((e) => isNamed(e, name)) ?? stop(`aucune Fiche « ${name} »`)
  const file = join(REPO, exampleFile(sheet.part, sheet.slug, 'html'))
  if (!existsSync(file)) stop(`${file} n’existe pas encore`)
  return { ...sheet, fragments: readFragments(readFileSync(file, 'utf8')).fragments }
})

const built = spawnSync(process.execPath, [join(REPO, 'site/examples/build.ts')], {
  stdio: ['ignore', 'ignore', 'inherit'],
})
if (built.status !== 0) process.exit(built.status ?? 1)

const folder = values.dossier
  ? resolve(values.dossier)
  : mkdtempSync(join(tmpdir(), 'webisport-exemples-'))
mkdirSync(folder, { recursive: true })
const widthOf = (options: Option[]) => {
  if (options.includes('app') || options.includes('telephone')) return 390
  return options.includes('large') && !values.telephone ? 1280 : width - 18
}
const width = values.telephone ? WIDTHS.phone : WIDTHS.desktop
const { origin, close } = await serve(0, join(REPO, 'site/public'))
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width, height: 400 }, reducedMotion: 'reduce' })
page.on('pageerror', (e) => console.error(`erreur : ${e.message}`))
page.on('response', (r) => r.status() >= 400 && console.error(`${r.status()} : ${r.url()}`))
for (const { part, slug, fragments } of sheets)
  for (const theme of themes) {
    await page.goto(`${origin}/exemples/base.css`)
    await page.setContent(
      fragments
        .map(
          ({ name, title, options }) =>
            `<p style="font: 12px sans-serif">${name} : ${title}</p>
             <iframe src="${origin}${frameAddress(part, slug, name)}?theme=${theme}" style="display: block; border: 1px dashed; width: ${widthOf(options)}px"></iframe>`,
        )
        .join(''),
    )
    await page.waitForLoadState('networkidle')
    for (const element of await page.locator('iframe').elementHandles()) {
      const frame = await element.contentFrame()
      const height = await frame?.evaluate(() =>
        Math.max(
          Number(document.querySelector<HTMLElement>('.example')?.dataset.height ?? 0),
          document.body.scrollHeight,
        ),
      )
      await element.evaluate(
        (e, h) => (e as HTMLElement).style.setProperty('height', `${h}px`),
        height,
      )
    }
    const path = join(folder, `${slug}-${theme}${values.telephone ? '-telephone' : ''}.png`)
    await page.screenshot({ path, fullPage: true })
    console.log(path)
  }
await browser.close()
close()
