// `pnpm site:habillages` (spec #78, récit 70) : construit le site avec les deux variantes d'habillage
// et le sert ; la bascule est en bas à gauche des pages. Jetable : #85 le retire avec `site/skins/`.
//
// `pnpm site:habillages --captures <dossier>` écrit à la place les captures de chaque variante sur
// ses trois pages, au bureau et au téléphone, dans un dossier hors du dépôt.
import { spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { chromium } from '@playwright/test'
import { SKINNED_PAGES, SKINS } from '../site/skins/variants.ts'
import { serve } from '../site/verification/server.ts'

const REPO = join(import.meta.dirname, '..')
const PORT = Number(process.env.SITE_PORT ?? 4321)
/** Chaque écran, et jusqu'où il descend. La page Couleur descend jusqu'à ses échantillons. */
const SCREENS = [
  ['bureau', { width: 1440, height: 3000, couleur: 5600 }],
  ['telephone', { width: 390, height: 3000, couleur: 7600 }],
] as const

const args = process.argv.slice(2)
const captures = args[0] === '--captures' ? args[1] : undefined
if (args.length > 0 && !captures) {
  console.error('usage : pnpm site:habillages [--captures <dossier>]')
  process.exit(1)
}

const build = spawnSync('pnpm', ['--filter', 'webisport-design-site', 'build'], {
  cwd: REPO,
  stdio: ['ignore', 'ignore', 'inherit'],
  env: { ...process.env, SITE_SKINS: '1' },
})
if (build.status !== 0) process.exit(build.status ?? 1)

const site = await serve(captures ? 0 : PORT)
if (captures) {
  const folder = resolve(captures)
  mkdirSync(folder, { recursive: true })
  const browser = await chromium.launch()
  for (const [screen, { width, height, couleur }] of SCREENS) {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    for (const [skin] of SKINS)
      for (const [id, address] of SKINNED_PAGES) {
        await page.setViewportSize({ width, height: id === 'couleur' ? couleur : height })
        await page.goto(`${site.origin}${address}?habillage=${skin}`)
        await page.addStyleTag({ content: '.skin-switcher { display: none }' })
        await page.evaluate(() => document.fonts.ready)
        const path = join(folder, `${skin}-${id}-${screen}.png`)
        await page.screenshot({ path })
        console.log(path)
      }
    await page.close()
  }
  await browser.close()
  site.close()
} else {
  console.log('Les deux habillages, sur trois pages (Ctrl+C pour arrêter) :')
  for (const [skin, name] of SKINS) console.log(`  ${name} : ${site.origin}/?habillage=${skin}`)
}
