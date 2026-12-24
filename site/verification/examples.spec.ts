// Les exemples du site construit (couture de test n° 3 de la spec #78) : chacun se charge sans erreur,
// tient dans sa largeur et passe axe sous l'identité Webisport et sous chaque Thème de référence ; la
// page les monte à leur place, avec leur code, et son sélecteur les change tous.
//
// Un exemple est un test, qui charge son cadre une fois et y change de Thème comme la page le fait :
// une cinquantaine de Fiches et tous les Thèmes tiennent ainsi dans quelques minutes de CI.
import { expect, type Locator, type Page, test } from '@playwright/test'
import { axeViolations } from './axe.ts'
import { EXAMPLES, SHEETS, THEMES } from './scope.ts'

const covers = (slug: string) => SHEETS.some((e) => e.slug === slug)

/** Les erreurs d'une page : script, console, fichier absent. */
function errorsOf(page: Page): string[] {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(`${r.url()} : ${r.status()}`)
  })
  return errors
}

test.describe('chaque exemple se charge, tient dans son cadre et passe axe sous chaque Thème', () => {
  for (const { address, options } of EXAMPLES)
    test(address, async ({ page }) => {
      const errors = errorsOf(page)
      await page.goto(address)
      const root = page.locator('html')
      await expect(root).toHaveAttribute('data-ready', 'true')

      // La largeur où la page le montre au bureau, puis celle d'un petit téléphone.
      const isPhone = options.includes('app') || options.includes('telephone')
      const shown = isPhone ? 390 : options.includes('large') ? 1280 : 860
      for (const width of [shown, 340]) {
        await page.setViewportSize({ width, height: 600 })
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        )
        expect(overflow, `l’exemple déborde à ${width} px`).toBeLessThanOrEqual(0)
      }
      await page.setViewportSize({ width: shown, height: 600 })

      // Le HTML ne change qu'avec l'identité qu'il montre : axe le juge en entier une fois pour chacun,
      // puis, sous les autres Thèmes, par les règles qui lisent une couleur.
      const judged = new Set<string>()
      for (const { id } of THEMES) {
        // Le message que la page envoie, écouté ici après le cadre : il l'a donc déjà appliqué.
        const { applied, blocks, html } = await page.evaluate(async (theme) => {
          const received = new Promise((r) => addEventListener('message', r, { once: true }))
          postMessage({ theme }, location.origin)
          await received
          const example = document.querySelector('.example')
          return {
            applied: document.documentElement.dataset.theme,
            blocks: example?.childElementCount,
            html: example?.innerHTML.replace(/ecusson-[\w-]+/g, 'ecusson') ?? '',
          }
        }, id)
        expect(applied).toBe(id)
        expect(blocks, `l’exemple est vide sous « ${id} »`).toBeGreaterThan(0)
        const scope = judged.has(html) ? 'colors' : 'example'
        judged.add(html)
        expect(await axeViolations(page, scope), `axe sous « ${id} »`).toEqual([])
      }
      expect(errors).toEqual([])
    })
})

/** Le cadre d'un exemple, dans la page de sa Fiche, une fois chargé. */
async function frameOf(example: Locator) {
  await example.scrollIntoViewIfNeeded()
  const frame = example.locator('iframe').contentFrame()
  await expect(frame.locator('html')).toHaveAttribute('data-ready', 'true')
  return frame
}

test.describe('les exemples dans la page d’une Fiche', () => {
  test.skip(!covers('bouton'), 'la vérification ne porte pas sur le Bouton')

  const variants = (page: Page) =>
    page.getByRole('region', { name: 'Variantes' }).locator('[data-example="bouton:variantes"]')

  test('un aperçu en tête, puis chaque exemple dans sa rubrique, interactif', async ({ page }) => {
    await page.goto('/outils/bouton/')
    const preview = await frameOf(page.getByRole('region', { name: 'Aperçu' }))
    await expect(preview.getByRole('button')).toHaveText([
      'Ajouter un Club',
      'Modifier l’action',
      'Effacer les filtres',
      'Supprimer le Club',
    ])
    const loading = await frameOf(
      page
        .getByRole('region', { name: 'Comportement' })
        .locator('[data-example="bouton:chargement"]'),
    )
    const button = loading.getByRole('button', { name: 'Enregistrer l’action' })
    await button.click()
    await expect(button).toHaveAttribute('aria-busy', 'true')
    await expect(loading.getByRole('status')).toHaveText('Enregistrement de l’action')
  })

  test('le code montré est celui qui est rendu, se copie, et sa feuille est repliée', async ({
    page,
    context,
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.goto('/outils/bouton/')
    const example = variants(page)
    const code = example.locator('pre').first()
    const shown = (await code.textContent()) ?? ''
    expect(shown).toMatch(/^<button type="button" class="ws-button">/)
    const frame = await frameOf(example)
    const [written, rendered] = await frame.locator('.example').evaluate((el, html) => {
      const template = document.createElement('template')
      template.innerHTML = html
      return [template.innerHTML.trim(), el.innerHTML.trim()]
    }, shown)
    expect(rendered).toBe(written)

    await example.getByRole('button', { name: /^Copier/ }).click()
    await expect(example.getByRole('status')).toHaveText('HTML copié')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(shown)

    const css = example.getByText('.ws-button--secondary {')
    await expect(css).toBeHidden()
    await example.getByText('Le CSS de cet exemple').click()
    await expect(css).toBeVisible()
    await expect(example).toContainText('Le paquet ne livre pas ce code : la Fiche fait foi')
  })

  test('le cadre prend la hauteur de son exemple, et une forme de l’app celle d’un téléphone', async ({
    page,
  }) => {
    await page.goto('/outils/bouton/')
    const example = page.locator('[data-example="bouton:etats"]')
    await frameOf(example)
    await expect
      .poll(() =>
        example.locator('iframe').evaluate((el) => {
          const { documentElement: root } = (el as HTMLIFrameElement).contentDocument as Document
          return [root.scrollHeight - root.clientHeight, root.clientHeight > 300]
        }),
      )
      .toEqual([0, true])
    const app = page.locator('[data-example="bouton:app"]')
    await expect(app).toContainText('pas le widget Flutter')
    expect((await app.locator('iframe').boundingBox())?.width).toBe(390)
  })

  test('sans JavaScript, chaque exemple se voit, à l’identité Webisport', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false })
    const page = await context.newPage()
    await page.goto('/outils/bouton/')
    const frame = variants(page).locator('iframe').contentFrame()
    await expect(frame.getByRole('button', { name: 'Ajouter un Club' })).toHaveCSS(
      'background-color',
      'rgb(0, 74, 173)',
    )
    await context.close()
  })
})

test.describe('un écran entier dans la page de sa Fiche', () => {
  test.skip(!covers('enveloppe'), 'la vérification ne porte pas sur l’Enveloppe')

  test('se réduit à la colonne, s’ouvre à sa taille, et sa forme de téléphone en a la largeur', async ({
    page,
  }) => {
    await page.goto('/outils/enveloppe/')
    const desktop = page.locator('[data-example="enveloppe:web"]')
    const frame = await frameOf(desktop)
    expect(await frame.locator('html').evaluate((el) => el.clientWidth)).toBe(1280)
    expect((await desktop.locator('iframe').boundingBox())?.width).toBeLessThan(900)
    await expect(desktop.getByRole('link', { name: /^Ouvrir à sa taille/ })).toHaveAttribute(
      'href',
      '/exemples/outils/enveloppe/web/',
    )

    const phone = page.locator('[data-example="enveloppe:telephone"]')
    expect((await phone.locator('iframe').boundingBox())?.width).toBe(390)
    await expect(phone).not.toContainText('Flutter')
  })

  test('s’arrête à la fin de son contenu, même ouvert avant que la page ne soit active', async ({
    page,
  }) => {
    test.skip(!covers('accueil'), 'la vérification ne porte pas sur l’Accueil')
    // Le cadre charge d'abord à la largeur de la colonne, où l'écran est bien plus haut.
    await page.route('**/_next/static/chunks/*.js', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 400))
      await route.continue()
    })
    await page.goto('/outils/accueil/')
    const main = page
      .locator('[data-example]')
      .first()
      .locator('iframe')
      .contentFrame()
      .locator('main')
    await page.locator('[data-example]').first().scrollIntoViewIfNeeded()
    await expect
      .poll(() =>
        main.evaluate((el) => {
          const end = el.lastElementChild?.getBoundingClientRect().bottom ?? 0
          return Math.round(document.documentElement.scrollHeight - end)
        }),
      )
      .toBeLessThan(100)
  })

  test('nomme le Support dans son chrome : Webigestion, ou le Club', async ({ page }) => {
    await page.goto('/outils/enveloppe/')
    const frame = await frameOf(page.locator('[data-example="enveloppe:web"]'))
    const brand = frame.getByRole('banner').getByRole('link', { name: /accueil$/ })
    await expect(brand).toHaveText('Webigestion')
    await page
      .getByRole('combobox', { name: 'Thème des exemples' })
      .selectOption('Jaune et bleu nuit')
    await expect(brand).toHaveText('A.S. Port-Lavande')
  })
})

test.describe('le sélecteur de Thème', () => {
  test.skip(!covers('compteur') || !covers('bouton'), 'la vérification ne porte pas sur eux')

  test('change tous les exemples de la page, dit son cas, et reste d’une page à l’autre', async ({
    page,
  }) => {
    const chrome = (frame: Awaited<ReturnType<typeof frameOf>>) =>
      frame.locator('html').evaluate((el) => getComputedStyle(el).getPropertyValue('--ws-chrome'))
    await page.goto('/outils/bouton/')
    const picker = page.getByRole('combobox', { name: 'Thème des exemples' })
    await expect(picker).toHaveValue('webisport')
    await expect(picker.getByRole('option')).toHaveCount(11)
    const first = await frameOf(page.getByRole('region', { name: 'Aperçu' }))
    expect(await chrome(first)).toBe('#004aad')

    await picker.selectOption('Jaune et bleu nuit')
    await expect(picker).toHaveAccessibleDescription(/^La Couleur principale est la plus claire/)
    await expect(first.locator('html')).toHaveAttribute('data-theme', 'jaune-bleu-nuit')
    for (const example of await page.locator('[data-example]').all())
      expect(await chrome(await frameOf(example))).toBe('#162657')

    await page.goto('/outils/compteur/')
    await expect(picker).toHaveValue('jaune-bleu-nuit')
    expect(await chrome(await frameOf(page.locator('[data-example="compteur:places"]')))).toBe(
      '#162657',
    )
  })

  test('met l’Écusson fictif d’un Club à la place de l’Emblème, code compris', async ({ page }) => {
    await page.goto('/outils/compteur/')
    const example = page.locator('[data-example="compteur:app"]')
    const frame = await frameOf(example)
    const image = frame.locator('img')
    const code = example.locator('pre').first()
    await expect(image).toHaveAttribute('src', /\/embleme\.svg$/)
    await expect(code).toContainText('images/embleme.svg')

    const picker = page.getByRole('combobox', { name: 'Thème des exemples' })
    await picker.selectOption('Vert et blanc')
    await expect(image).toHaveAttribute('src', /\/ecusson-vert-blanc\.svg$/)
    await expect(frame.getByText('A.S. Port-Lavande')).toBeVisible()
    await expect(code).toContainText('images/ecusson.svg')
    await expect(code).not.toContainText('embleme')

    await picker.selectOption('Identité Webisport')
    await expect(image).toHaveAttribute('src', /\/embleme\.svg$/)
    await expect(frame.getByText('A.S. Port-Lavande')).toHaveCount(0)
  })
})
