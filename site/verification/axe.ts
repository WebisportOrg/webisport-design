// axe-core sur une page ouverte : chaque violation, avec l'élément et ce qu'il faut corriger.
import { createRequire } from 'node:module'
import type { Page } from '@playwright/test'

const AXE = createRequire(import.meta.url).resolve('axe-core/axe.min.js')

/** Les règles de page, qui ne jugent pas un exemple : un morceau d'écran, sans titre ni repères. */
const OF_PAGES = ['landmark-one-main', 'page-has-heading-one', 'region', 'heading-order']
/**
 * Un nom pris à un en-tête masqué à l'œil, comme le demande la Grille de saisie en forme étroite : axe ne le
 * compte pas dès que le Champ a aussi une erreur en description. La règle `label` exige toujours un nom.
 */
const FALSE_POSITIVE = ['label-title-only']
/** Les règles qui lisent une couleur : les seules dont un Thème, sur le même HTML, change le verdict. */
const OF_COLORS = ['color-contrast', 'link-in-text-block']

/** `scope` : une page entière, un exemple, ou les seules couleurs d'un exemple déjà jugé. */
export async function axeViolations(
  page: Page,
  scope: 'page' | 'example' | 'colors' = 'page',
): Promise<string[]> {
  if (!(await page.evaluate(() => 'axe' in window))) await page.addScriptTag({ path: AXE })
  const options = {
    page: {},
    example: {
      rules: Object.fromEntries(
        [...OF_PAGES, ...FALSE_POSITIVE].map((id) => [id, { enabled: false }]),
      ),
    },
    colors: { runOnly: OF_COLORS },
  }[scope]
  return page.evaluate(async (options) => {
    const { axe } = window as unknown as { axe: typeof import('axe-core') }
    const { violations } = await axe.run(document, { resultTypes: ['violations'], ...options })
    return violations.flatMap((v) =>
      v.nodes.map((n) => `${v.id} : ${n.target.join(' ')} : ${n.failureSummary ?? v.help}`),
    )
  }, options)
}
