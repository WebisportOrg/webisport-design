// Les exemples du site construit (couture de test n° 3 de la spec #78) : chacun se charge sans erreur,
// tient dans sa largeur et passe axe sous l'identité Webisport et sous chaque Thème de référence ; la
// page les monte à leur place, avec leur code, et son sélecteur les change tous.
//
// Un exemple est un test, qui charge son cadre une fois et y change de Thème comme la page le fait :
// une cinquantaine de Fiches et tous les Thèmes tiennent ainsi dans quelques minutes de CI.
import { expect, type Locator, type Page, test } from '@playwright/test'
import { COLUMN, PHONE_COLUMN, widthOf } from '../lib/widths.ts'
import { axeViolations } from './axe.ts'
import { EXAMPLES, SHEETS, sheetOf, THEMES } from './scope.ts'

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
  for (const example of EXAMPLES) {
    const { address } = example
    test(address, async ({ page }) => {
      const errors = errorsOf(page)
      await page.goto(address)
      const root = page.locator('html')
      await expect(root).toHaveAttribute('data-ready', 'true')

      // La largeur où la page le montre au bureau, puis celle d'un petit téléphone.
      const shown = widthOf(example)
      for (const width of [shown, PHONE_COLUMN]) {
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
  }
})

test.describe('chaque forme d’une feuille se voit', () => {
  // Une feuille change de forme avec sa largeur. Un titre qui promet une forme que la colonne n'atteint
  // jamais ne se voit pas à l'œil : chaque seuil est donc franchi, et n'est pas franchi, au moins une fois
  // dans les exemples de sa Fiche, aux largeurs de la page au bureau et au téléphone.
  for (const { part, slug } of SHEETS) {
    const own = EXAMPLES.filter((e) => e.part === part && e.component === slug)
    const css = sheetOf(part, slug)
    if (own.length === 0 || !/@(container|media)[^{]*width/.test(css)) continue
    test(`${part}/${slug}`, async ({ page }) => {
      const seen = new Map<string, Set<boolean>>()
      for (const example of own)
        for (const width of [widthOf(example), PHONE_COLUMN]) {
          await page.setViewportSize({ width, height: 800 })
          await page.goto(example.address)
          await expect(page.locator('html')).toHaveAttribute('data-ready', 'true')
          for (const [query, matches] of await page.evaluate(formsOf, css)) {
            const sides = seen.get(query) ?? new Set()
            seen.set(query, sides.add(matches))
          }
        }
      const missing = [...seen].flatMap(([query, sides]) =>
        sides.size === 2 ? [] : [`${query} : toujours ${sides.has(true) ? 'vrai' : 'faux'}`],
      )
      expect(missing, 'une forme n’est montrée par aucun exemple').toEqual([])
    })
  }
})

/** Chaque seuil de largeur d'une feuille, et s'il est franchi là où l'exemple emploie ce qu'il règle. */
function formsOf(css: string): [string, boolean][] {
  const own = new CSSStyleSheet()
  own.replaceSync(css.replace(/^@import.*$/gm, ''))
  const probe = new CSSStyleSheet()
  document.adoptedStyleSheets = [probe]
  const found: [string, boolean][] = []
  const rules = [...own.cssRules].filter(
    (rule) => rule instanceof CSSContainerRule || rule instanceof CSSMediaRule,
  )
  for (const [i, rule] of rules.entries()) {
    // Une largeur en `rem` ou `em` vaut pour un texte agrandi : elle ne se franchit pas ici.
    if (!/width[^)]*\dpx/.test(rule.conditionText) || /scripting/.test(rule.conditionText)) continue
    const selectors = [...rule.cssRules]
      .flatMap((r) => (r instanceof CSSStyleRule ? [r.selectorText] : []))
      .join(', ')
      .replace(/::[\w-]+/g, '')
    const kind = rule instanceof CSSMediaRule ? 'media' : 'container'
    const name = `--form-${i}`
    try {
      CSS.registerProperty({ name, syntax: '*', inherits: false })
    } catch {
      // Déjà déclarée : la page n'a pas changé.
    }
    probe.insertRule(`@${kind} ${rule.conditionText} { :is(${selectors}) { ${name}: on } }`)
    for (const el of document.querySelectorAll(`.example :is(${selectors})`))
      found.push([
        `@${kind} ${rule.conditionText}`,
        getComputedStyle(el).getPropertyValue(name) === 'on',
      ])
  }
  return found
}

test.describe('sans JavaScript, un exemple ne cache rien que seul son script montrerait', () => {
  // Une seconde fiche ou une autre page de la liste est un autre écran, à son adresse : elle peut attendre.
  const views =
    '[role="tabpanel"], [data-view], form, .ws-sidebar__panel, .ws-rich-text-field__panel'
  for (const { part, slug } of SHEETS) {
    const own = EXAMPLES.filter((e) => e.part === part && e.component === slug)
    if (own.length === 0) continue
    test(`${part}/${slug}`, async ({ browser, baseURL }) => {
      const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
      const page = await context.newPage()
      const hidden: string[] = []
      for (const example of own) {
        await page.setViewportSize({ width: widthOf(example), height: 600 })
        await page.goto(example.address)
        const names = await page.locator(`.example :is(${views})`).evaluateAll((elements) =>
          elements
            // Un élément sans boîte (`display: contents`) se juge à ce qu'il contient.
            .filter((el) => ![el, ...el.querySelectorAll('*')].some((e) => e.checkVisibility()))
            .filter((el) => !el.closest('dialog, [popover], aside'))
            .map((el) => el.id || el.className),
        )
        hidden.push(...names.map((name) => `${example.address} : ${name}`))
      }
      expect(hidden).toEqual([])
      await context.close()
    })
  }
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

  test('la colonne a la largeur que lui donnent les planches et la vérification', async ({
    page,
  }) => {
    await page.goto('/outils/bouton/')
    const width = async () => (await variants(page).locator('iframe').boundingBox())?.width
    expect(await width()).toBe(COLUMN)
    await page.setViewportSize({ width: 390, height: 844 })
    expect(await width()).toBe(PHONE_COLUMN)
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
    // Le cadre peut couper un exemple plus haut que lui : un lien l'ouvre en entier.
    const examples = await page.locator('[data-example]').count()
    const whole = page.getByRole('link', { name: 'Ouvrir l’exemple entier' })
    await expect(whole).toHaveCount(examples + 1)
    await expect(variants(page).locator(whole)).toHaveAttribute(
      'href',
      '/exemples/outils/bouton/variantes/',
    )
    await context.close()
  })
})

test('l’Assistant ouvre l’étape que son en-tête et sa liste annoncent', async ({ page }) => {
  test.skip(!covers('assistant-en-etapes'), 'la vérification ne porte pas sur l’Assistant')
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/exemples/outils/assistant-en-etapes/etapes/')
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true')
  const shown = page.locator('form.ws-wizard__step:visible')
  const current = page.locator('.ws-stepper__steps:visible [aria-current]')
  for (const [rank, name] of [
    [5, 'Tarification'],
    [4, 'Visibilité'],
  ] as const) {
    await expect(shown).toHaveCount(1)
    await expect(shown.getByRole('heading', { level: 2 })).toHaveText(name)
    await expect(current).toContainText(name)
    await expect(page.locator('[data-rank]')).toHaveText(`Étape ${rank} sur 8`)
    await shown.getByRole('button', { name: 'Précédent' }).click()
  }
})

test('le recadrage se règle par des Boutons, sans glisser ni pincer', async ({ page }) => {
  test.skip(!covers('envoi-de-fichier'), 'la vérification ne porte pas sur l’Envoi de fichier')
  await page.goto('/exemples/outils/envoi-de-fichier/recadrage/')
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true')
  const picture = page.locator('.ws-file-upload__crop img')
  const box = async () => (await picture.boundingBox()) ?? { x: 0, y: 0, width: 0 }
  const button = (name: string) => page.getByRole('button', { name, exact: true })

  const start = await box()
  await button('Agrandir l’image').click()
  const larger = await box()
  expect(larger.width).toBeGreaterThan(start.width)
  await button('Déplacer l’image vers la droite').click()
  expect((await box()).x).toBeGreaterThan(larger.x)
  await button('Déplacer l’image vers le bas').click()
  expect((await box()).y).toBeGreaterThan(larger.y)

  // En butée, un Bouton le dit et garde le focus : il reste atteignable au clavier.
  const reduce = button('Réduire l’image')
  await expect(reduce).not.toHaveAttribute('aria-disabled', 'true')
  await reduce.focus()
  for (let i = 0; i < 10; i++) await page.keyboard.press('Enter')
  await expect(reduce).toHaveAttribute('aria-disabled', 'true')
  await expect(reduce).toBeFocused()
  await expect(button('Déplacer l’image vers la droite')).toHaveAttribute('aria-disabled', 'true')
})

test('en agenda, un chargement échoué ne dit pas que les semaines sont vides', async ({ page }) => {
  test.skip(!covers('calendrier-mensuel'), 'la vérification ne porte pas sur le Calendrier')
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/exemples/outils/calendrier-mensuel/erreur/')
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true')
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Afficher le mois suivant' })).toBeVisible()
  await expect(page.getByText('Rien cette semaine.')).toHaveCount(0)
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

  test('ignore la hauteur du cadre étroit, arrivée après le passage à sa vraie largeur', async ({
    page,
  }) => {
    test.skip(!covers('accueil'), 'la vérification ne porte pas sur l’Accueil')
    // Le message part entre la mesure de la colonne et le nouveau cadre : l'instant où il se perdait.
    await page.addInitScript(() => {
      window.ResizeObserver = class extends ResizeObserver {
        constructor(callback: ResizeObserverCallback) {
          super((entries, observer) => {
            callback(entries, observer)
            const frame = entries[0]?.target.querySelector('iframe')
            if (!frame || frame.style.transform) return
            const data = { example: frame.getAttribute('src'), height: 3000 }
            window.dispatchEvent(new MessageEvent('message', { data, source: frame.contentWindow }))
          })
        }
      }
    })
    await page.goto('/outils/accueil/')
    const frame = page.locator('[data-example="accueil:tableau-de-bord"] iframe')
    await frame.scrollIntoViewIfNeeded()
    await expect(frame).toHaveCSS('transform', /^matrix/)
    await expect(frame.contentFrame().locator('html')).toHaveAttribute('data-ready', 'true')
    await expect.poll(() => frame.evaluate((el) => el.clientHeight)).toBeLessThan(2000)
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
