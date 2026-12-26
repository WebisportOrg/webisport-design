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

test.describe('le recadrage d’un Envoi de fichier', () => {
  test.skip(!covers('envoi-de-fichier'), 'la vérification ne porte pas sur l’Envoi de fichier')
  const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
  const picture = async (page: Page) => {
    const box = await page.locator('.ws-file-upload__crop img').boundingBox()
    if (!box) throw new Error('l’image à recadrer ne se voit pas')
    return box
  }
  test.beforeEach(async ({ page }) => {
    await page.goto('/exemples/outils/envoi-de-fichier/recadrage/')
    await expect(page.locator('html')).toHaveAttribute('data-ready', 'true')
  })

  for (const { name, key, back, side, sign } of [
    { name: 'Agrandir l’image', key: '+', back: '-', side: 'width', sign: 1 },
    { name: 'Réduire l’image', key: '-', back: '+', side: 'width', sign: -1 },
    {
      name: 'Déplacer l’image vers la gauche',
      key: 'ArrowLeft',
      back: 'ArrowRight',
      side: 'x',
      sign: -1,
    },
    {
      name: 'Déplacer l’image vers la droite',
      key: 'ArrowRight',
      back: 'ArrowLeft',
      side: 'x',
      sign: 1,
    },
    {
      name: 'Déplacer l’image vers le haut',
      key: 'ArrowUp',
      back: 'ArrowDown',
      side: 'y',
      sign: -1,
    },
    {
      name: 'Déplacer l’image vers le bas',
      key: 'ArrowDown',
      back: 'ArrowUp',
      side: 'y',
      sign: 1,
    },
  ] as const)
    test(`« ${name} » fait le même pas que sa touche`, async ({ page }) => {
      const start = await picture(page)
      await button(page, name).click()
      const pressed = await picture(page)
      expect(Math.sign(pressed[side] - start[side])).toBe(sign)
      await page.getByRole('application').focus()
      await page.keyboard.press(back)
      expect((await picture(page))[side]).toBeCloseTo(start[side], 2)
      await page.keyboard.press(key)
      expect((await picture(page))[side]).toBeCloseTo(pressed[side], 2)
    })

  test('en butée, un Bouton le dit, garde le focus, et se rouvre', async ({ page }) => {
    const reduce = button(page, 'Réduire l’image')
    const right = button(page, 'Déplacer l’image vers la droite')
    await expect(reduce).toHaveAttribute('aria-disabled', 'false')
    await reduce.focus()
    for (let i = 0; i < 6; i++) await page.keyboard.press('Enter')
    await expect(reduce).toHaveAttribute('aria-disabled', 'true')
    await expect(reduce).toBeFocused()
    await expect(right).toHaveAttribute('aria-disabled', 'true')
    await button(page, 'Agrandir l’image').click()
    await expect(reduce).toHaveAttribute('aria-disabled', 'false')
    await expect(right).toHaveAttribute('aria-disabled', 'false')
  })

  test('deux doigts qui s’écartent agrandissent l’image', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, hasTouch: true })
    const page = await context.newPage()
    await page.goto('/exemples/outils/envoi-de-fichier/recadrage/')
    await expect(page.locator('html')).toHaveAttribute('data-ready', 'true')
    const start = await picture(page)
    const frame = await page.getByRole('application').boundingBox()
    if (!frame) throw new Error('le cadre ne se voit pas')
    const [cx, y] = [frame.x + frame.width / 2, frame.y + frame.height / 2]
    const fingers = (apart: number) => [
      { x: cx - apart, y, id: 0 },
      { x: cx + apart, y, id: 1 },
    ]
    const cdp = await context.newCDPSession(page)
    const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', apart?: number) =>
      cdp.send('Input.dispatchTouchEvent', { type, touchPoints: apart ? fingers(apart) : [] })
    await touch('touchStart', 40)
    await touch('touchMove', 60)
    await touch('touchEnd')
    expect((await picture(page)).width).toBeGreaterThan(start.width * 1.3)
    await context.close()
  })
})

test('en agenda, un chargement échoué ne montre que le mois et l’Avis', async ({ page }) => {
  test.skip(!covers('calendrier-mensuel'), 'la vérification ne porte pas sur le Calendrier')
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/exemples/outils/calendrier-mensuel/erreur/')
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true')
  await expect(page.getByRole('alert')).toBeVisible()
  // Ni semaine ni « Rien cette semaine. » : le seul titre est celui du mois.
  await expect(page.getByRole('heading')).toHaveText(['Décembre 2026'])
  await expect(page.getByText('Rien cette semaine.')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Afficher le mois suivant' })).toBeVisible()
})

test.describe('la Saisie de texte mis en forme, variante Visuelle', () => {
  test.skip(
    !covers('saisie-de-texte-mis-en-forme'),
    'la vérification ne porte pas sur la Saisie de texte mis en forme',
  )
  const open = async (page: Page, name: string) => {
    await page.goto(`/exemples/outils/saisie-de-texte-mis-en-forme/${name}/`)
    await expect(page.locator('html')).toHaveAttribute('data-ready', 'true')
  }
  const html = (zone: Locator) => zone.evaluate((el) => el.innerHTML.trim())
  const command = (field: Locator, name: string) => field.getByRole('button', { name, exact: true })
  /** L'éditeur vide des états, où l'on écrit comme une personne. */
  const blank = async (page: Page) => {
    await open(page, 'visuelle-etats')
    const field = page.locator('.ws-rich-text-field').first()
    const zone = field.getByRole('textbox', { name: 'Résultat' })
    await zone.click()
    return { field, zone, dialog: page.getByRole('dialog') }
  }
  const paste = (zone: Locator, types: Record<string, string>) =>
    zone.evaluate((el, data) => {
      const clipboardData = new DataTransfer()
      for (const [type, value] of Object.entries(data)) clipboardData.setData(type, value)
      el.dispatchEvent(new ClipboardEvent('paste', { clipboardData, cancelable: true }))
    }, types)

  test('une commande met en forme sans syntaxe, se dit enfoncée, et s’annule', async ({ page }) => {
    const { field, zone } = await blank(page)
    await page.keyboard.type('Tournoi')
    await page.keyboard.press('Shift+Home')
    const bold = command(field, 'Mettre en gras')
    await expect(bold).toHaveAttribute('aria-pressed', 'false')
    await bold.click()
    await expect(bold).toHaveAttribute('aria-pressed', 'true')
    await expect(zone).toBeFocused()
    await expect(zone.locator('b, strong')).toHaveText('Tournoi')
    await command(field, 'Annuler la dernière modification').click()
    await expect(bold).toHaveAttribute('aria-pressed', 'false')
    await expect(zone).toHaveText('Tournoi')
    await expect(zone.locator('b, strong')).toHaveCount(0)

    await command(field, 'Mettre en titre').click()
    await expect(zone.getByRole('heading', { level: 2 })).toHaveText('Tournoi')
    await command(field, 'Effacer la mise en forme').click()
    await expect(zone.getByRole('heading')).toHaveCount(0)

    const bullets = command(field, 'Faire une liste à puces')
    await bullets.click()
    await expect(zone.locator(':scope > ul > li')).toHaveText('Tournoi')
    await bullets.click()
    await expect(zone.locator(':scope > p')).toHaveText('Tournoi')
  })

  test('au clavier : Tab sort de la zone, Alt + F10 mène à la barre, Échap en revient', async ({
    page,
  }) => {
    const { field, zone } = await blank(page)
    await page.keyboard.type('Tournoi')
    await page.keyboard.press('Alt+F10')
    await expect(command(field, 'Mettre en titre')).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect(command(field, 'Mettre en sous-titre')).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(zone).toBeFocused()
    await page.keyboard.type(' annuel')
    await page.keyboard.press('Tab')
    await expect(zone).not.toBeFocused()
    await expect(zone).toHaveText('Tournoi annuel')
    // Sur un clavier français, AltGr + 3 écrit `#` : ce n'est pas Ctrl + Alt + 3.
    await zone.evaluate((el) =>
      el.dispatchEvent(
        new KeyboardEvent('keydown', {
          code: 'Digit3',
          key: '#',
          ctrlKey: true,
          altKey: true,
          modifierAltGraph: true,
          bubbles: true,
        }),
      ),
    )
    await expect(zone.getByRole('heading')).toHaveCount(0)
  })

  test('un lien s’écrit, se corrige et se retire dans sa Fenêtre', async ({ page }) => {
    const { field, zone, dialog } = await blank(page)
    await page.keyboard.type('Inscrivez-vous')
    await page.keyboard.press('Shift+Home')
    await page.keyboard.press('ControlOrMeta+k')
    await expect(dialog).toHaveAccessibleName('Insérer un lien')
    const address = dialog.getByRole('textbox', { name: 'Adresse' })
    await expect(address).toBeFocused()
    await expect(dialog.getByRole('textbox', { name: 'Texte du lien' })).toHaveValue(
      'Inscrivez-vous',
    )
    for (const refused of ['', 'ici', 'javascript:alert(1)']) {
      await address.fill(refused)
      await dialog.getByRole('button', { name: 'Insérer le lien' }).click()
      await expect(address).toHaveAttribute('aria-invalid', 'true')
    }
    await address.fill('example.com/tournoi')
    await page.keyboard.press('Enter')
    await expect(dialog).toBeHidden()
    const link = zone.getByRole('link', { name: 'Inscrivez-vous' })
    await expect(link).toHaveAttribute('href', 'https://example.com/tournoi')
    await expect(zone).toBeFocused()

    for (const [written, complete] of [
      ['nadia@example.com', 'mailto:nadia@example.com'],
      ['06 00 00 00 00', 'tel:0600000000'],
    ] as const) {
      await command(field, 'Modifier le lien').click()
      await expect(dialog).toHaveAccessibleName('Modifier le lien')
      await address.fill(written)
      await dialog.getByRole('button', { name: 'Enregistrer le lien' }).click()
      await expect(link).toHaveAttribute('href', complete)
    }
    // Y renoncer laisse le curseur où il était : la frappe suivante ne remplace pas le lien.
    await zone.click()
    await page.keyboard.press('Home')
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ControlOrMeta+k')
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(zone).toBeFocused()
    // Le navigateur rend le focus avant que l'éditeur, au `close`, ne remette le curseur.
    await expect.poll(() => page.evaluate(() => getSelection()?.anchorOffset)).toBe(1)
    await page.keyboard.type('X')
    await expect(link).toHaveCount(0)
    await expect(zone).toHaveText('IXnscrivez-vous')
    await page.keyboard.press('Backspace')
    await expect(link).toHaveCount(1)

    await command(field, 'Modifier le lien').click()
    await dialog.getByRole('button', { name: 'Retirer le lien' }).click()
    await expect(link).toHaveCount(0)
    await expect(zone).toHaveText('Inscrivez-vous')
  })

  test('une page web collée est ramenée à ce que la barre sait faire', async ({ page }) => {
    const { zone } = await blank(page)
    await paste(zone, {
      'text/plain': 'Le tournoi',
      'text/html': `<style>p { color: red }</style><h1 style="color: red">Le tournoi</h1>
        <div><span style="font-weight: 700">Samedi</span>, <b>au stade</b></div>
        <ul><li>le matin<ul><li>les U13</li></ul></li></ul>
        <table><tr><td>Buvette</td></tr></table><img src="x.png" alt="">
        <p><a href="javascript:alert(1)">non</a> <a href="tel:0600000000" class="x">oui</a></p>`,
    })
    await expect(zone.getByRole('heading', { level: 2 })).toHaveText('Le tournoi')
    await expect(zone.getByRole('heading', { level: 1 })).toHaveCount(0)
    await expect(zone.locator('b, strong')).toHaveText('au stade')
    await expect(zone.locator('li li')).toHaveText('les U13')
    await expect(zone.getByText('Buvette')).toBeVisible()
    await expect(zone.locator('table, img, style, script, [style], [class]')).toHaveCount(0)
    await expect(zone.getByRole('link')).toHaveText('oui')
    await expect(zone.locator('p :is(p, h2, ul)')).toHaveCount(0)
  })

  test('un passage copié dans l’éditeur s’y recolle tel quel', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await open(page, 'heritee')
    const zone = page.getByRole('textbox', { name: 'Contenu' })
    await zone.click()
    await page.keyboard.press('ControlOrMeta+a')
    await page.keyboard.press('ControlOrMeta+x')
    await expect(zone).toHaveText('')
    await expect(zone.locator('table, img')).toHaveCount(0)
    await page.keyboard.press('ControlOrMeta+v')
    await expect(zone.getByRole('heading', { level: 1 })).toHaveText('La saison en images')
    await expect(zone.locator('[style*="center"]')).toHaveText('Un texte centré, comme il l’était.')
    await expect(zone.locator('table, img')).toHaveCount(2)
    // Aucun bloc dans un titre ni dans un paragraphe.
    await expect(zone.locator(':is(h1, h2, h3, p) :is(h1, h2, h3, p, ul, table)')).toHaveCount(0)

    const words = zone.getByText('Les moments forts')
    await words.click()
    await page.keyboard.press('Home')
    await page.keyboard.press('Shift+End')
    await page.keyboard.press('ControlOrMeta+c')
    await page.keyboard.press('End')
    await page.keyboard.press('ControlOrMeta+v')
    await expect(zone.getByRole('heading', { level: 2 })).toHaveText([
      'Les moments forts',
      'Les moments forts',
    ])
    await page.keyboard.press('ControlOrMeta+z')
    await expect(words).toHaveCount(1)
  })

  test('dans une citation, Entrée la poursuit, et en sort d’une ligne vide', async ({ page }) => {
    const { field, zone } = await blank(page)
    await command(field, 'Mettre en citation').click()
    await page.keyboard.type('On vient pour jouer.')
    await page.keyboard.press('Enter')
    await expect(command(field, 'Mettre en citation')).toHaveAttribute('aria-pressed', 'true')
    await page.keyboard.press('Enter')
    await page.keyboard.type('La suite')
    await expect(zone.locator('blockquote')).toHaveText('On vient pour jouer.')
    await expect(zone.locator(':scope > p')).toHaveText('La suite')
  })

  test('un texte hérité s’ouvre et se quitte sans changer', async ({ page }) => {
    await open(page, 'heritee')
    const zone = page.getByRole('textbox', { name: 'Contenu' })
    const before = await zone.innerHTML()
    await zone.getByRole('heading', { level: 1 }).click()
    const title = page.getByRole('button', { name: 'Mettre en titre' })
    await expect(title).toHaveAttribute('aria-pressed', 'false')
    await page.keyboard.press('Tab')
    expect(await zone.innerHTML()).toBe(before)

    await title.click()
    await expect(zone.getByRole('heading', { level: 1 })).toHaveCount(0)
    await expect(zone.getByRole('heading', { level: 2 })).toHaveText([
      'La saison en images',
      'Les moments forts',
    ])
    await expect(zone.locator('[style*="center"], table, img')).toHaveCount(3)
  })

  test('« Insérer » écrit une variable, ou un lien quand c’est une adresse', async ({ page }) => {
    await open(page, 'reduite')
    const zone = page.getByRole('textbox', { name: 'Texte de l’e-mail' })
    const insert = page.getByRole('button', { name: 'Insérer', exact: true })
    await zone.click()
    await page.keyboard.press('ControlOrMeta+End')
    await page.keyboard.press('Enter')
    await insert.click()
    await page.getByRole('menuitem', { name: 'Le nom du Club' }).click()
    await expect(zone).toBeFocused()
    await expect(zone.locator(':scope > :last-child')).toHaveText('{nom du club}')

    await page.keyboard.type(' ')
    await insert.click()
    await page.getByRole('menuitem', { name: 'Un lien vers l’application' }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByRole('textbox', { name: 'Adresse' })).toHaveValue(
      "{lien de l'application}",
    )
    await expect(dialog.getByRole('textbox', { name: 'Texte du lien' })).toBeFocused()
    await dialog.getByRole('textbox', { name: 'Texte du lien' }).fill('Ouvrez l’application')
    await page.keyboard.press('Enter')
    await expect(
      zone.getByRole('link', { name: 'Ouvrez l’application', exact: true }),
    ).toHaveAttribute('href', "{lien de l'application}")
  })

  test('un bloc déplacé garde son texte, sa sélection et son annulation', async ({ page }) => {
    await open(page, 'visuelle-blocs')
    const block = page.locator('[data-block]', { hasText: 'Déroulé' })
    const zone = block.getByRole('textbox')
    await zone.click()
    await page.keyboard.press('End')
    await page.keyboard.type(' Venez')
    await page.keyboard.press('Shift+ControlOrMeta+ArrowLeft')
    const up = block.getByRole('button', { name: 'Monter Déroulé' })
    await up.click()
    await expect(page.getByRole('textbox').first()).toHaveAccessibleName('Déroulé')
    await expect(up).toBeFocused()
    await command(block, 'Mettre en gras').click()
    await expect(zone.locator('b, strong')).toHaveText('Venez')
    await page.keyboard.press('ControlOrMeta+z')
    await expect(zone.locator('b, strong')).toHaveCount(0)
    await page.keyboard.press('ControlOrMeta+z')
    await expect(zone).toHaveText('Les séances ont lieu le mercredi.')
  })
})

test.describe('l’Assistant', () => {
  test.skip(!covers('assistant'), 'la vérification ne porte pas sur l’Assistant')
  const parts = (page: Page) => ({
    panel: page.getByRole('dialog', { name: 'Assistant' }),
    opener: page.getByRole('button', { name: 'Ouvrir l’Assistant' }),
    field: page.getByRole('textbox', { name: 'Ton message' }),
  })
  const open = async (page: Page, width: number) => {
    await page.setViewportSize({ width, height: 860 })
    await page.goto('/exemples/outils/assistant/panneau/')
    await expect(page.locator('html')).toHaveAttribute('data-ready', 'true')
  }

  test('pousse la page, se ferme par Échap et rend le focus', async ({ page }) => {
    await open(page, 1280)
    const { panel, opener, field } = parts(page)
    const main = page.getByRole('main')
    const pushed = await main.evaluate((el) => el.clientWidth)
    await field.focus()
    await page.keyboard.press('Escape')
    await expect(panel).toBeHidden()
    await expect(opener).toBeFocused()
    expect(await main.evaluate((el) => el.clientWidth)).toBe(pushed + 420)
    await page.keyboard.press('Control+j')
    await expect(field).toBeFocused()
    // Fermé sur l'historique, il se rouvre sur la conversation.
    await panel.getByRole('button', { name: 'Voir l’historique' }).click()
    await expect(field).toBeHidden()
    await page.keyboard.press('Escape')
    await opener.click()
    await expect(field).toBeFocused()
  })

  test('envoie par Entrée, pas par Maj + Entrée, et une question à la fois', async ({ page }) => {
    await open(page, 1280)
    const { panel, field } = parts(page)
    await field.fill('Une ligne')
    await page.keyboard.press('Shift+Enter')
    await page.keyboard.type('puis une autre')
    await expect(field).toHaveValue('Une ligne\npuis une autre')
    await page.keyboard.press('Enter')
    await expect(field).toHaveValue('')
    await expect(panel.getByText('Je lis la page ouverte')).toBeVisible()
    await field.fill('Trop tôt')
    await page.keyboard.press('Enter')
    await expect(field).toHaveValue('Trop tôt')
    await expect(panel.getByText('Dans cet exemple')).toBeVisible()
    await page.keyboard.press('Enter')
    await expect(field).toHaveValue('')
  })

  test('ne dit une action faite qu’après la réponse, et la défait', async ({ page }) => {
    await open(page, 1280)
    const { panel } = parts(page)
    const done = panel.getByText('Fait', { exact: true })
    await panel.getByRole('button', { name: 'Relier le compte' }).click()
    await expect(panel.getByRole('button', { name: 'Écarter l’action' })).toBeDisabled()
    await expect(panel.getByText('Liaison du compte')).toBeAttached()
    await expect(done).toHaveCount(0)
    await expect(done).toBeFocused()
    await panel.getByRole('button', { name: 'Annuler cette action' }).click()
    await expect(panel.getByText('Annulée')).toBeFocused()
  })

  test('sous 1280 px, il est modal, rend le focus, et garde la saisie en changeant de forme', async ({
    page,
  }) => {
    await open(page, 390)
    const { panel, opener, field } = parts(page)
    const modal = () => panel.evaluate((el) => el.matches(':modal'))
    expect(await modal()).toBe(true)
    expect(await panel.evaluate((el) => el.clientWidth)).toBe(390)
    await field.fill('En cours')
    await page.setViewportSize({ width: 1280, height: 860 })
    await expect.poll(modal).toBe(false)
    await expect(field).toHaveValue('En cours')
    await page.setViewportSize({ width: 390, height: 860 })
    await expect.poll(modal).toBe(true)
    await panel.getByRole('button', { name: 'Fermer l’Assistant' }).click()
    await expect(panel).toBeHidden()
    await expect(opener).toBeFocused()
  })
})

test.describe('les pièces de l’app', () => {
  const open = async (page: Page, address: string, width: number, height = 760) => {
    await page.setViewportSize({ width, height })
    await page.goto(`/exemples/outils/${address}/`)
    await expect(page.locator('html')).toHaveAttribute('data-ready', 'true')
  }

  test('la navigation basse passe à deux, puis trois rangées, sans déborder ni couper un mot', async ({
    page,
  }) => {
    test.skip(!covers('enveloppe'), 'la vérification ne porte pas sur l’Enveloppe')
    for (const [name, width, rows] of [
      ['app', 390, [6]],
      ['app', 360, [6]],
      ['app-texte-agrandi', 360, [3, 3]],
      ['app-texte-tres-agrandi', 360, [2, 2, 2]],
    ] as const) {
      await open(page, `enveloppe/${name}`, width)
      const tops = await page
        .locator('.ws-app__destinations > li')
        .evaluateAll((all) => all.map((el) => Math.round(el.getBoundingClientRect().top)))
      expect(
        [...new Set(tops)].map((top) => tops.filter((t) => t === top).length),
        `${name} à ${width} px`,
      ).toEqual(rows)
      const cut = await page
        .locator('.ws-app__destination')
        .evaluateAll((all) => all.filter((el) => el.scrollWidth > el.clientWidth).length)
      expect(cut).toBe(0)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
  })

  test('le Menu se ferme par son voile et par une entrée, pas par un appui dans le tiroir', async ({
    page,
  }) => {
    test.skip(!covers('enveloppe'), 'la vérification ne porte pas sur l’Enveloppe')
    await open(page, 'enveloppe/app-menu', 390, 860)
    const menu = page.getByRole('dialog', { name: 'Menu' })
    const opener = page.getByRole('button', { name: 'Menu', exact: true })
    await menu.click({ position: { x: 150, y: 5 } })
    await expect(menu).toBeVisible()
    await page.mouse.click(20, 400)
    await expect(menu).toBeHidden()
    await expect(opener).toBeFocused()
    await opener.click()
    await menu.getByRole('link', { name: 'Projets' }).click()
    await expect(menu).toBeHidden()
  })

  test('sur grand écran, la liste et la fiche défilent chacune seule, et le détail garde son en-tête', async ({
    page,
  }) => {
    test.skip(!covers('enveloppe'), 'la vérification ne porte pas sur l’Enveloppe')
    await open(page, 'enveloppe/app-grand-ecran', 1180, 560)
    const list = page.getByRole('region', { name: 'Convocations du jour' })
    await list.evaluate((el) => el.scrollTo(0, 100))
    expect(await list.evaluate((el) => el.scrollTop)).toBe(100)
    const detail = page.getByRole('region', { name: 'Fiche du match' })
    await expect(detail.getByText('Rendez-vous')).toBeVisible()
    await page.getByRole('button', { name: 'Décembre' }).click()
    await expect(detail.getByText('Rendez-vous')).toBeHidden()
    await expect(detail.getByText('Choisissez un match pour voir sa fiche')).toBeVisible()
    await open(page, 'enveloppe/app-detail', 1180)
    const box = (name: string) =>
      page.locator(name).evaluate((el) => {
        const { left, top, right, bottom } = el.getBoundingClientRect()
        return { left, top, right, bottom }
      })
    const [nav, head, main] = [
      await box('.ws-app__nav'),
      await box('.ws-app__chrome'),
      await box('main'),
    ]
    expect(head.left).toBe(nav.right)
    expect(head.right).toBe(1180)
    expect(main.top).toBe(head.bottom)
  })

  test('choisir un jour, puis un mois, montre sa liste et se dit', async ({ page }) => {
    test.skip(!covers('selecteur-de-jours'), 'la vérification ne porte pas sur le Sélecteur')
    await open(page, 'selecteur-de-jours/app', 390)
    const day = (name: string) => page.getByRole('button', { name })
    await expect(page.locator('[data-day]:visible')).toHaveCount(2)
    await expect(page.locator('.ws-day-picker__day')).toHaveCount(30)
    await expect(day('Samedi 28 novembre, 2 matchs')).toBeInViewport()
    await day('Dimanche 29 novembre, 1 match').click()
    await expect(day('Dimanche 29 novembre, 1 match')).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('[data-day]:visible')).toHaveCount(1)
    await day('Lundi 30 novembre, aucun match').press('Enter')
    await expect(page.getByText('Aucun match ce jour-là')).toBeVisible()
    await page.getByRole('button', { name: 'Décembre' }).click()
    await expect(day('Samedi 5 décembre, 1 match')).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByRole('group', { name: 'Jours de décembre' })).toBeVisible()
  })

  test('une réponse s’envoie, devient un Statut, et se modifie', async ({ page }) => {
    test.skip(!covers('bouton'), 'la vérification ne porte pas sur le Bouton')
    await open(page, 'bouton/reponse-a-essayer', 390)
    const present = page.getByRole('button', { name: 'Présent' })
    await present.click()
    await expect(page.getByRole('status')).toHaveText('Envoi de la réponse')
    await expect(page.getByRole('button', { name: 'Absent' })).toBeDisabled()
    const change = page.getByRole('button', { name: 'Modifier mon choix' })
    await expect(change).toBeFocused()
    await expect(page.locator('.ws-status:visible')).toHaveText(/Présent/)
    await change.click()
    await expect(present).toBeEnabled()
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
