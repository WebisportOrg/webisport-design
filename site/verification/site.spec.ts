// Le site construit (couture de test n° 3 de la spec #78) : ce qu'une personne trouve en l'ouvrant.
// Les liens sont jugés à part (`links.ts`), les exemples dans `examples.spec.ts`, l'outil à deux couleurs
// dans `themes.spec.ts`. Limitée à des pages, la vérification n'ouvre qu'elles.
import { expect, type Page, test } from '@playwright/test'
import designPackage from '../../packages/design/package.json' with { type: 'json' }
import { axeViolations } from './axe.ts'
import {
  ALL_ENTRIES,
  asksPage,
  HANDWRITTEN,
  type HandwrittenPage,
  IS_FULL,
  SHEETS,
} from './scope.ts'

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
      // Le nom du Composant sur chaque plateforme, jamais ses props ni un « Oui » (récit 33).
      const names = await page
        .getByRole('main')
        .locator('dl')
        .first()
        .locator('code')
        .allTextContents()
      expect(names.filter((name) => !/^(\.ws-[\w-]+|<?[A-Z]\w*>?)$/.test(name))).toEqual([])
      if (sheet.kind === 'composant')
        await expect(page.getByRole('main').locator('dl').first()).not.toContainText('Oui')
      const tree = page.getByRole('navigation', { name: 'Toutes les Fiches' })
      await expect(tree.locator('[aria-current="page"]')).toHaveText(sheet.name)
      await expect(tree.locator('[aria-current="page"]')).toBeInViewport({ ratio: 1 })
      const toc = page.getByRole('navigation', { name: 'Sur cette page' })
      const sections = await page.getByRole('main').getByRole('heading', { level: 2 }).count()
      await expect(toc.getByRole('listitem')).toHaveCount(sections)
      expect(await axeViolations(page)).toEqual([])
    })
})

test.describe('les pages écrites à la main', () => {
  for (const [name, addresses] of Object.entries(HANDWRITTEN) as [HandwrittenPage, string[]][])
    for (const address of addresses)
      test(`${address} : ses rubriques, sa place dans la navigation, et rien pour axe`, async ({
        page,
      }) => {
        test.skip(!asksPage(name), 'la vérification ne porte pas sur cette page')
        await page.goto(address)
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
        const toc = page.getByRole('navigation', { name: 'Sur cette page' })
        const sections = page.getByRole('main').getByRole('heading', { level: 2 })
        await expect(toc.getByRole('listitem')).toHaveCount(await sections.count())
        expect(await axeViolations(page)).toEqual([])
        await page.setViewportSize({ width: 390, height: 844 })
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
          'la page défile de côté',
        ).toBeLessThanOrEqual(390)
      })

  test('« Bien démarrer » mène à chaque tâche, dont la commande se copie à la version du site', async ({
    page,
    context,
  }) => {
    test.skip(!asksPage('bien-demarrer'), 'la vérification ne porte pas sur cette page')
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.goto('/')
    await page.getByRole('banner').getByRole('link', { name: 'Bien démarrer' }).click()
    const tasks = page.getByRole('region', { name: /^Quelle est votre tâche/ })
    await expect(tasks.getByRole('link')).toHaveCount(5)
    await tasks.getByRole('link', { name: 'Un écran du tableau de bord' }).click()
    // Le Bouton n'agit qu'une fois la page chargée : un clic sur un lien ne l'attend pas.
    await page.waitForURL('**/tableau-de-bord/')
    const pin = page.getByRole('region', { name: 'Épingler le paquet' })
    await pin.getByRole('button', { name: /^Copier/ }).click()
    await expect(pin.getByRole('status')).toHaveText('Code copié')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      `npm install --save-dev --save-exact @webisport/design@${version}`,
    )
  })

  test('Néo ne guide que dans « Bien démarrer », et jamais en tête', async ({ page }) => {
    test.skip(!asksPage('bien-demarrer'), 'la vérification ne porte pas sur cette page')
    const guide = page.getByRole('img', { name: 'Néo, le guide de Webisport' })
    await page.goto('/bien-demarrer/')
    await expect(guide).toBeVisible()
    expect((await guide.boundingBox())?.width).toBeGreaterThanOrEqual(96)
    const [title, first] = await Promise.all([
      page.getByRole('heading', { level: 1 }).boundingBox(),
      page.getByRole('heading', { level: 2 }).first().boundingBox(),
    ])
    expect((await guide.boundingBox())?.y).toBeGreaterThan((title?.y ?? 0) + (first?.y ?? 0))
    for (const address of [
      '/',
      '/themes-de-club/',
      '/contribuer/',
      '/bien-demarrer/webigestion/',
    ]) {
      await page.goto(address)
      await expect(page.locator('img[src*="neo"]'), address).toHaveCount(0)
    }
  })
})

test.describe('les visuels des Fondations', () => {
  const on = (address: string) =>
    test.skip(
      !SHEETS.some((e) => e.address === address),
      'la vérification ne porte pas sur cette Fiche',
    )

  test('une couleur se peint à la valeur écrite, et chaque paire se rend avec son verdict', async ({
    page,
  }) => {
    on('/socle/couleur/')
    await page.goto('/socle/couleur/')
    const main = page.getByRole('main')
    const swatch = main
      .getByRole('listitem')
      .filter({ has: page.getByText('color.webisport.night') })
    await expect(swatch).toContainText('#0a286e')
    await expect(swatch.locator('[aria-hidden]').first()).toHaveCSS(
      'background-color',
      'rgb(10, 40, 110)',
    )
    const pairs = main.getByRole('group', { name: 'Tableau, Accessibilité' })
    const row = pairs.getByRole('row').filter({ hasText: 'color.neutral.300' })
    await expect(row).toContainText('1,76:1')
    await expect(row.getByText('Non', { exact: true })).toBeVisible()
  })

  test('une taille de texte et un écart se montrent à leur mesure', async ({ page }) => {
    on('/socle/typographie/')
    await page.goto('/socle/typographie/')
    const size = page.getByRole('listitem').filter({ hasText: 'dimension.font-size-display-30' })
    await expect(size.getByText('A.S. Port-Lavande reçoit')).toHaveCSS('font-size', '30px')
    await page.goto('/socle/espacement/')
    const space = page.getByRole('listitem').filter({ hasText: 'dimension.space-24' })
    const gap = space.locator('[aria-hidden] > span').nth(1)
    expect((await gap.boundingBox())?.width).toBe(24)
  })

  test('les quatre arrondis se voient là où leur emploi est écrit', async ({ page }) => {
    on('/socle/espacement/')
    await page.goto('/socle/espacement/')
    const radii = page.getByRole('list', { name: 'Les arrondis' }).getByRole('listitem')
    await expect(radii).toHaveCount(4)
    await expect(
      radii.filter({ hasText: 'radius-card' }).locator('[aria-hidden] > span'),
    ).toHaveCSS('border-top-left-radius', '8px')
  })

  test('les Signatures suivent le Thème choisi', async ({ page }) => {
    on('/socle/signatures/')
    await page.goto('/socle/signatures/')
    const winner = page.getByText('3', { exact: true })
    await expect(winner).toHaveCSS('background-color', 'rgb(0, 74, 173)')
    await page.getByRole('combobox', { name: 'Thème des exemples' }).selectOption('Vert et blanc')
    await expect(winner).toHaveCSS('background-color', 'rgb(14, 124, 58)')
  })

  test.describe('le mouvement', () => {
    const player = (page: Page) => page.getByRole('listitem').filter({ hasText: 'duration.slow' })
    const x = async (page: Page) =>
      (await player(page).locator('[data-there]').boundingBox())?.x ?? 0

    test('ne se joue qu’à la demande, au clavier aussi', async ({ browser, baseURL }) => {
      on('/socle/mouvement/')
      const context = await browser.newContext({ reducedMotion: 'no-preference', baseURL })
      const page = await context.newPage()
      await page.goto('/socle/mouvement/')
      await expect(page.getByRole('status').filter({ hasText: 'Rien ne bouge' })).toBeVisible()
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
      const before = await x(page)
      const button = player(page).getByRole('button', { name: /^Jouer/ })
      await button.focus()
      await page.keyboard.press('Enter')
      const durations = await page.evaluate(() =>
        document
          .getAnimations()
          .filter((a) => a instanceof CSSTransition && a.transitionProperty === 'translate')
          .map((a) => a.effect?.getTiming().duration),
      )
      expect(durations).toEqual([280])
      await expect.poll(() => x(page)).toBeGreaterThan(before + 100)
      await context.close()
    })

    test('est instantané sous le mouvement réduit, et la page le dit', async ({ page }) => {
      on('/socle/mouvement/')
      await page.goto('/socle/mouvement/')
      await expect(page.getByText('Votre système demande moins de mouvement')).toBeVisible()
      const before = await x(page)
      await player(page)
        .getByRole('button', { name: /^Jouer/ })
        .click()
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
      expect(await x(page)).toBeGreaterThan(before + 100)
    })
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
    await expect(row('radius-control').getByRole('link')).toHaveAttribute(
      'href',
      '/socle/espacement/#les-arrondis',
    )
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

  test('la recherche se ferme par Échap depuis un résultat, et dès qu’on la quitte', async ({
    page,
  }) => {
    await page.goto('/')
    const field = page.getByRole('searchbox', { name: 'Rechercher dans le design system' })
    const results = page.getByRole('search').getByRole('listitem')
    await search(page, 'bouton')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Escape')
    await expect(results).toHaveCount(0)
    await expect(field).toBeFocused()

    const links = (await search(page, 'bouton')).getByRole('link')
    await links.last().focus()
    await page.keyboard.press('Tab')
    await expect(results).toHaveCount(0)
    // Quittée, elle garde sa recherche : y revenir la rouvre.
    await field.focus()
    await expect(results.first()).toBeVisible()
    await page.getByRole('heading', { level: 1 }).click()
    await expect(results).toHaveCount(0)
  })

  test('l’arbre s’ouvre sur l’entrée de la page', async ({ page }) => {
    await page.goto('/outils/titre-de-section/')
    const tree = page.getByRole('navigation', { name: 'Toutes les Fiches' })
    await expect(tree.locator('[aria-current="page"]')).toBeInViewport()
    expect(await page.evaluate(() => scrollY)).toBe(0)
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

    test('Échap ferme le menu et rend le focus à son bouton', async ({ page }) => {
      await page.goto('/socle/couleur/')
      const button = page
        .getByRole('banner')
        .locator('summary')
        .filter({ hasText: /^Menu$/ })
      const tree = page.getByRole('navigation', { name: 'Toutes les Fiches' })
      await button.press('Enter')
      await tree.getByRole('link', { name: 'Écusson' }).focus()
      await page.keyboard.press('Escape')
      await expect(tree).toBeHidden()
      await expect(button).toBeFocused()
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
