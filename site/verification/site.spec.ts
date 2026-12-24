// Le site construit (couture de test n° 3 de la spec #78) : ce qu'une personne trouve en l'ouvrant.
// Les liens sont jugés à part (`links.ts`). Limitée à des Fiches, la vérification n'ouvre que leurs
// pages ; les exemples (#81) auront leur propre fichier, `examples.spec.ts`.
import { expect, type Page, test } from '@playwright/test'
import designPackage from '../../packages/design/package.json' with { type: 'json' }
import { axeViolations } from './axe.ts'
import { ALL_ENTRIES, IS_FULL, SHEETS } from './scope.ts'

const { version } = designPackage

const search = async (page: Page, query: string) => {
  await page.getByRole('searchbox', { name: 'Rechercher dans le design system' }).fill(query)
  const region = page.getByRole('search')
  await expect(region.getByRole('listitem').first()).toBeVisible()
  return region
}

test.describe('chaque Fiche a sa page', () => {
  for (const sheet of SHEETS)
    test(`${sheet.address} : son nom, sa source, ses rubriques, et rien pour axe`, async ({
      page,
    }) => {
      await page.goto(sheet.address)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(sheet.name)
      await expect(page).toHaveTitle(`${sheet.name} – Design system Webisport`)
      await expect(page.getByRole('link', { name: 'La Fiche sur GitHub' })).toHaveAttribute(
        'href',
        new RegExp(
          `^https://github\\.com/WebisportOrg/webisport-design/blob/v${version.replaceAll('.', '\\.')}/docs/design-system/${sheet.part}/\\w+/${sheet.slug}\\.md$`,
        ),
      )
      const tree = page.getByRole('navigation', { name: 'Toutes les Fiches' })
      await expect(tree.locator('[aria-current="page"]')).toHaveText(sheet.name)
      const toc = page.getByRole('navigation', { name: 'Sur cette page' })
      const sections = await page.getByRole('main').getByRole('heading', { level: 2 }).count()
      await expect(toc.getByRole('listitem')).toHaveCount(sections)
      expect(await axeViolations(page)).toEqual([])
    })
})

test.describe('le site entier', () => {
  test.skip(!IS_FULL, 'la vérification est limitée à des Fiches')

  for (const address of [
    '/',
    '/socle/',
    '/outils/',
    '/publication/',
    '/socle/toutes-les-regles/',
    '/outils/toutes-les-regles/',
    '/publication/toutes-les-regles/',
    '/glossaire/',
    '/nouveautes/',
    '/une-page-qui-n-existe-pas/',
  ])
    test(`axe ne trouve rien sur ${address}`, async ({ page }) => {
      await page.goto(address)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      expect(await axeViolations(page)).toEqual([])
    })

  test('une entrée à venir se montre sans lien ni page', async ({ page }) => {
    const upcoming = ALL_ENTRIES.filter((e) => !e.address)
    expect(upcoming.length).toBeGreaterThan(0)
    await page.goto('/publication/')
    const main = page.getByRole('main')
    for (const e of upcoming.filter((e) => e.part === 'publication')) {
      await expect(main.getByRole('listitem').filter({ hasText: e.name }).first()).toContainText(
        'À venir',
      )
      await expect(main.getByRole('link', { name: e.name, exact: true })).toHaveCount(0)
      const response = await page.request.get(`/${e.part}/${e.slug}/`)
      expect(response.status(), e.name).toBe(404)
    }
  })

  test('une page Bouton lisible : Floor en tête, règles à leur place, détail replié', async ({
    page,
  }) => {
    await page.goto('/outils/bouton/')
    const titles = page.getByRole('main').getByRole('heading', { level: 2 })
    await expect(titles.first()).toHaveText('Ce qui ne se négocie pas')
    const floor = page.getByRole('region', { name: 'Ce qui ne se négocie pas' })
    await expect(floor.getByRole('heading', { level: 3 })).toHaveText(['À faire', 'À éviter'])
    const identity = page.getByRole('main').locator('dl').first()
    for (const name of ['WSButton', '.ws-button', '<Button>'])
      await expect(identity).toContainText(name)

    const rule = page
      .getByRole('region', { name: 'Rédaction' })
      .getByRole('listitem')
      .filter({ hasText: 'nom un verbe et son objet' })
    await expect(rule.getByText('Floor', { exact: true })).toHaveAttribute('title', /bloquent/)
    const identifier = rule.getByRole('link', { name: 'icon-button-without-name' })
    await expect(identifier).toBeHidden()
    await rule.getByText('Niveau et vérification').click()
    await expect(identifier).toHaveAttribute(
      'href',
      '/socle/toutes-les-regles/#icon-button-without-name',
    )
    await expect(rule.getByRole('link', { name: 'Les niveaux de règle' })).toBeVisible()
  })

  test('chaque jeton consommé mène à sa Fondation, et une couleur se voit', async ({ page }) => {
    await page.goto('/outils/bouton/')
    const table = page.getByRole('group', { name: 'Tableau, Jetons consommés' })
    const row = (token: string) =>
      table.getByRole('row').filter({ has: page.getByText(token, { exact: true }) })
    await expect(row('surface').getByRole('link')).toHaveAttribute(
      'href',
      /^\/socle\/couleur\/#les-neutres$/,
    )
    await expect(row('chrome').getByRole('link')).toHaveAttribute('href', /^\/socle\/couleur\/#/)
    await expect(row('space-8').getByRole('link')).toHaveAttribute('href', /^\/socle\/espacement\//)
    const sample = row('chrome').locator('[data-kind="color"]')
    // La couleur peinte est celle qui est écrite à côté.
    await expect(row('chrome')).toContainText('#004aad')
    await expect(sample).toHaveCSS('background-color', 'rgb(0, 74, 173)')
  })

  test('la version, la préversion et l’indexation suivent la version du paquet', async ({
    page,
  }) => {
    const isPreview = version.startsWith('0.')
    await page.goto('/')
    const link = page.getByRole('banner').getByRole('link', { name: `v${version}` })
    await expect(link).toHaveText(isPreview ? `v${version}, préversion` : `v${version}`)
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(
      isPreview ? 1 : 0,
    )
    await link.click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Nouveautés')
  })

  test('la recherche trouve « bouton », « contraste », « Écusson » et une règle par son identifiant', async ({
    page,
  }) => {
    const outside: string[] = []
    page.on('request', (r) => {
      if (new URL(r.url()).hostname !== '127.0.0.1') outside.push(r.url())
    })
    await page.goto('/')
    await expect(
      (await search(page, 'bouton')).getByRole('link', { name: 'Bouton', exact: true }),
    ).toHaveAttribute('href', '/outils/bouton/')
    const contrast = await search(page, 'contraste')
    await expect(contrast.getByRole('link').first()).toBeVisible()
    await expect(page.getByRole('status')).toHaveText(/^\d+ pages trouvées\.$/)
    await expect(
      (await search(page, 'Écusson')).getByRole('link', { name: 'Écusson', exact: true }),
    ).toHaveAttribute('href', '/socle/ecusson/')
    await expect(
      (await search(page, 'icon-button-without-name')).getByRole('link', {
        name: 'Règles du Socle',
      }),
    ).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('search').getByRole('listitem')).toHaveCount(0)
    expect(outside).toEqual([])
  })

  test('au clavier : un lien mène au contenu, et l’arbre s’ouvre', async ({ page }) => {
    await page.goto('/socle/couleur/')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Aller au contenu' })
    await expect(skip).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#contenu$/)
    const tree = page.getByRole('navigation', { name: 'Toutes les Fiches' })
    const models = tree.getByRole('link', { name: 'Enveloppe', exact: true })
    await expect(models).toBeHidden()
    await tree.locator('summary', { hasText: 'Modèles' }).first().press('Enter')
    await expect(models).toBeVisible()
  })

  test('sans JavaScript, une Fiche se lit et l’arbre mène aux autres', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false })
    const page = await context.newPage()
    await page.goto('/outils/bouton/')
    await expect(page.getByRole('heading', { level: 2, name: 'Usage' })).toBeVisible()
    await page
      .getByRole('navigation', { name: 'Toutes les Fiches' })
      .getByRole('link', { name: 'Champ', exact: true })
      .click()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Champ')
    await context.close()
  })

  test.describe('au téléphone', () => {
    test.use({ viewport: { width: 390, height: 844 } })

    test('l’arbre passe dans un menu, « Sur cette page » disparaît, rien ne déborde', async ({
      page,
    }) => {
      await page.goto('/socle/couleur/')
      await expect(page.getByRole('navigation', { name: 'Sur cette page' })).toBeHidden()
      const tree = page.getByRole('navigation', { name: 'Toutes les Fiches' })
      await expect(tree).toBeHidden()
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        'la page défile de côté',
      ).toBeLessThanOrEqual(390)
      await page
        .getByRole('banner')
        .locator('summary')
        .filter({ hasText: /^Menu$/ })
        .click()
      await expect(tree.getByRole('link', { name: 'Écusson' })).toBeVisible()
      expect(await axeViolations(page)).toEqual([])
    })

    test('les résultats de la recherche tiennent dans l’écran', async ({ page }) => {
      await page.goto('/socle/couleur/')
      const region = await search(page, 'contraste')
      const box = await region.getByRole('listitem').first().boundingBox()
      expect(box?.x).toBeGreaterThanOrEqual(0)
      expect((box?.x ?? 0) + (box?.width ?? 999)).toBeLessThanOrEqual(390)
    })
  })
})
