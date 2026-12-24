// L'outil à deux couleurs de la page « Thèmes de Club » (couture de test n° 3 de la spec #78, récits 42
// à 44), jugé sur les vecteurs du paquet : il ne peut pas contredire la règle de dérivation. Et rien de
// ce qu'on y saisit ne quitte la page.
import { expect, type Page, test } from '@playwright/test'
import { axeViolations } from './axe.ts'
import { asksPage, THEMES } from './scope.ts'

test.skip(!asksPage('themes-de-club'), 'la vérification ne porte pas sur cette page')

const ADDRESS = '/themes-de-club/'
const tool = (page: Page) => page.getByRole('region', { name: 'Essayer deux couleurs' })
const main = (page: Page) =>
  tool(page).getByRole('textbox', { name: 'Couleur principale', exact: true })
const second = (page: Page) =>
  tool(page).getByRole('textbox', { name: 'Couleur secondaire', exact: true })

const resolved = async (page: Page) =>
  JSON.parse((await tool(page).locator('[data-resolved-theme]').textContent()) ?? 'null')

/** L'aperçu de Composants, une fois chargé. */
async function preview(page: Page, title: RegExp) {
  const frame = tool(page).locator('iframe').and(page.getByTitle(title))
  // Un cadre réduit se remonte à sa vraie largeur : on recommence s'il change sous nos yeux.
  await expect(() => frame.scrollIntoViewIfNeeded({ timeout: 1000 })).toPass()
  const content = frame.contentFrame()
  await expect(content.locator('html')).toHaveAttribute('data-ready', 'true')
  return content
}

test('pour chaque Thème de référence, donne le Thème résolu de ses vecteurs, axe compris', async ({
  page,
}) => {
  await page.goto(ADDRESS)
  for (const { name, input, theme } of THEMES) {
    // Tapées au clavier, dans l'autre ordre : la saisie ne décide d'aucun rôle.
    await main(page).fill(input.color1)
    await second(page).fill(input.color2.toUpperCase())
    await expect.poll(() => resolved(page), name).toEqual(theme)
    await expect(tool(page).getByRole('status')).toContainText(
      theme.warnings.length === 0
        ? 'aucun avertissement'
        : `${theme.warnings.length} avertissement`,
    )
    const warnings = tool(page).getByRole('list', { name: 'Avertissements' })
    await expect(warnings.getByRole('listitem')).toHaveCount(theme.warnings.length)
    for (const { message } of theme.warnings)
      await expect(warnings).toContainText(message.slice(0, message.search(/[:;(]/)).trim())
    expect(await axeViolations(page), `axe sous « ${name} »`).toEqual([])
  }
})

test('montre les rôles, les paires de contraste et des Composants sous le Thème calculé', async ({
  page,
}) => {
  await page.goto(ADDRESS)
  await main(page).fill('#0e7c3a')
  await second(page).fill('#f4f4f4')
  const roles = tool(page).getByRole('list', { name: 'Les rôles du Thème résolu' })
  await expect(
    roles.getByRole('listitem').filter({ has: page.getByText('chrome', { exact: true }) }),
  ).toContainText('#0e7c3a')
  const pairs = tool(page).getByRole('table', { name: 'Les paires de contraste' })
  await expect(pairs.getByRole('row').filter({ hasText: 'on-chrome' })).toContainText(/5,\d\d:1/)
  await expect(pairs.getByRole('row').filter({ hasText: 'Ne tient pas' })).toHaveCount(0)

  const frame = await preview(page, /tableau de bord/)
  const chrome = () =>
    frame.locator('html').evaluate((el) => getComputedStyle(el).getPropertyValue('--ws-chrome'))
  await expect.poll(chrome).toBe('#0e7c3a')
  // Un Écusson fictif aux deux couleurs, et le nom d'un Club : jamais l'Emblème.
  await expect(frame.locator('img[src^="blob:"]').first()).toBeAttached()
  await expect(frame.locator('img[src*="embleme"]')).toHaveCount(0)
  // Plus foncée que le vert, la nouvelle secondaire prend le chrome.
  await second(page).fill('#162657')
  await expect.poll(chrome).toBe('#162657')
})

test('signale une couleur illisible au champ, à sa sortie, et ne montre plus de Thème', async ({
  page,
}) => {
  await page.goto(ADDRESS)
  await main(page).fill('jaune')
  await expect(main(page)).not.toHaveAttribute('aria-invalid', 'true')
  await main(page).press('Tab')
  await expect(main(page)).toHaveAttribute('aria-invalid', 'true')
  await expect(main(page)).toHaveAccessibleDescription(/écrivez-la sous la forme #1a2b3c/)
  await expect(second(page)).not.toHaveAttribute('aria-invalid', 'true')
  await expect(tool(page).locator('[data-resolved-theme]')).toHaveCount(0)
  expect(await axeViolations(page)).toEqual([])
  // Sans dièse, elle se lit quand même (Fiche Champ).
  await main(page).fill('eec21b')
  await expect(main(page)).not.toHaveAttribute('aria-invalid', 'true')
  await expect.poll(async () => (await resolved(page)).color1).toBe('#eec21b')
})

test('n’écrit les couleurs saisies ni dans une adresse, ni dans un stockage, ni dans une requête', async ({
  page,
  context,
}) => {
  const seen: string[] = []
  context.on('request', (r) => seen.push(r.url(), r.postData() ?? ''))
  await page.goto(ADDRESS)
  await main(page).fill('#1f6b52')
  await second(page).fill('#f0b429')
  // Entrée n'envoie rien : il n'y a pas de formulaire à envoyer.
  await second(page).press('Enter')
  await preview(page, /tableau de bord/)
  await preview(page, /Dans l’app/)
  await expect.poll(async () => (await resolved(page)).color1).toBe('#1f6b52')
  for (const frame of page.frames()) {
    seen.push(
      frame.url(),
      await frame.evaluate(async () =>
        JSON.stringify([
          { ...localStorage },
          { ...sessionStorage },
          document.cookie,
          history.state,
          await indexedDB.databases(),
          [...document.querySelectorAll('[src], [href]')].map((el) => [
            el.getAttribute('src'),
            el.getAttribute('href'),
          ]),
        ]),
      ),
    )
  }
  expect(new URL(page.url()).pathname + new URL(page.url()).search).toBe(ADDRESS)
  expect(seen.length).toBeGreaterThan(10)
  expect(seen.filter((text) => /1f6b52|f0b429/i.test(text))).toEqual([])
  // Un rechargement revient à l'état de départ : rien n'a été gardé.
  await page.reload()
  await expect(main(page)).not.toHaveValue('#1f6b52')
})

test('au clavier : du premier champ au Thème de référence, sans piège', async ({ page }) => {
  await page.goto(ADDRESS)
  await main(page).focus()
  await main(page).press('ControlOrMeta+a')
  await page.keyboard.type('#8f1a24')
  await page.keyboard.press('Tab')
  await expect(tool(page).getByLabel('Nuancier de Couleur secondaire')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(second(page)).toBeFocused()
  await page.keyboard.press('Tab')
  const picker = tool(page).getByRole('combobox', { name: 'Partir d’un Thème de référence' })
  await expect(picker).toBeFocused()
  await picker.selectOption('Noir et orange')
  await expect(main(page)).toHaveValue('#17181a')
  await expect(second(page)).toHaveValue('#e8641b')
})
