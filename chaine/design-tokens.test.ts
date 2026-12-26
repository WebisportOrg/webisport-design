// La chaîne des jetons (point de test n° 2 de la spec #15) : `pnpm design:tokens` sur un dépôt
// d'essai, avec la vraie source de `tokens/` copiée puis parfois faussée exprès. On juge les
// fichiers produits et les contrôles qui refusent d'écrire. Le test de dérive, sur le dépôt lui-même,
// est dans `derive.test.ts`. Modèle : Katalyx, `chaine/design-tokens.test.ts`.
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { designTokens } from './usine.ts'

const REPO = join(import.meta.dirname, '..')

/** Un dépôt d'essai : la vraie source des jetons, sans doc ni polices. */
function trial(): string {
  const root = mkdtempSync(join(tmpdir(), 'webisport-usine-'))
  cpSync(join(REPO, 'tokens'), join(root, 'tokens'), { recursive: true })
  return root
}

const read = (root: string, path: string) => readFileSync(join(root, path), 'utf8')
const write = (root: string, path: string, content: string) => {
  mkdirSync(dirname(join(root, path)), { recursive: true })
  writeFileSync(join(root, path), content)
}

/** Modifie un fichier JSON de la source d'essai. */
function corrupt(root: string, file: string, modifier: (json: any) => void) {
  const path = join(root, 'tokens', file)
  const json = JSON.parse(readFileSync(path, 'utf8'))
  modifier(json)
  writeFileSync(path, JSON.stringify(json))
}

const block = (css: string, selector: string) =>
  new RegExp(`${selector.replace(/[[\]().]/g, '\\$&')} \\{([^}]*)\\}`).exec(css)?.[1] ?? ''

describe('pnpm design:tokens : les variables --ws-* de chaque Gamme', () => {
  it('outils.css : les rôles de la Gamme et de l’identité Webisport, en hex', async () => {
    const root = trial()
    expect((await designTokens(root)).fautes).toEqual([])
    const css = read(root, 'packages/design/outils.css')
    const rootCss = block(css, ':root')
    expect(rootCss).toContain('--ws-chrome: #004aad;')
    expect(rootCss).toContain('--ws-accent: #da1212;')
    expect(rootCss).toContain('--ws-text: #15191e;')
    expect(rootCss).toContain('--ws-background: #eef1f4;')
    expect(rootCss).toContain('--ws-radius-corner: 24px;')
    expect(rootCss).toContain('--ws-font-display: "Fjalla One", sans-serif;')
    expect(rootCss).toContain('--ws-font-size-label: 0.8125rem;')
    expect(rootCss).toContain('--ws-shadow-hard: 2px 3px 0 0 #aeb8c3;')
  })

  it('outils.css : les deux voiles, seuls rôles translucides, en rgba()', async () => {
    const root = trial()
    expect((await designTokens(root)).fautes).toEqual([])
    const rootCss = block(read(root, 'packages/design/outils.css'), ':root')
    expect(rootCss).toContain('--ws-scrim: rgba(21, 25, 30, 0.55);')
    expect(rootCss).toContain('--ws-chrome-veil: rgba(255, 255, 255, 0.08);')
  })

  it('la géométrie du trait oblique sort en CSS, l’angle prêt pour skewX(), et en Dart (#73)', async () => {
    const root = trial()
    expect((await designTokens(root)).fautes).toEqual([])
    const rootCss = block(read(root, 'packages/design/outils.css'), ':root')
    expect(rootCss).toContain('--ws-band-marker-width: 5px;')
    expect(rootCss).toContain('--ws-band-marker-height: 16px;')
    expect(rootCss).toContain('--ws-band-marker-skew: -18deg;')
    const dart = read(root, 'packages/webisport_design/lib/src/tokens.g.dart')
    expect(dart).toContain('static const double bandMarkerWidth = 5;')
    expect(dart).toContain('static const double bandMarkerHeight = 16;')
    expect(dart).toContain('static const double bandMarkerSkew = -18;')
  })

  it('aucun primitif, aucun jeton du Décor ne sort sur le web', async () => {
    const root = trial()
    await designTokens(root)
    for (const range of ['outils', 'publication']) {
      const css = read(root, `packages/design/${range}.css`)
      expect(css).not.toMatch(/--ws-[a-z0-9-]+\.|--ws-decor/)
      expect(css).not.toMatch(/#5e3a1f|#c9a04a/)
    }
  })

  it('publication.css : l’échelle propre de la Publication', async () => {
    const root = trial()
    await designTokens(root)
    const css = block(read(root, 'packages/design/publication.css'), ':root')
    expect(css).toContain('--ws-font-size-display: 4.75rem;')
    // Le corps du Site public est celui des Outils, 16 px sur 24 (tranché par Victor, #21).
    expect(css).toContain('--ws-font-size-body: 1rem;')
    expect(css).toContain('--ws-line-height-body: 1.5rem;')
    expect(css).toContain('--ws-chrome: #004aad;')
  })

  it('les Couleurs de sujet et les teintes d’Étiquette sortent en encre, lavis et aplat', async () => {
    const root = trial()
    expect((await designTokens(root)).fautes).toEqual([])
    const css = block(read(root, 'packages/design/outils.css'), ':root')
    for (const line of [
      '--ws-success: #0f5f3a;',
      '--ws-success-tint: #c1f0d5;',
      '--ws-success-solid: #139961;',
      '--ws-warning-solid: #d37b00;',
      '--ws-error: #96184f;',
      '--ws-error-solid: #ad2762;',
      '--ws-upcoming: #0a5872;',
      '--ws-upcoming-tint: #bfe9f9;',
      '--ws-online-solid: #8d49c8;',
      '--ws-tag-blue: #0b5177;',
      '--ws-tag-blue-tint: #d9effb;',
      '--ws-tag-sand-tint: #eee4dc;',
    ])
      expect(css).toContain(line)
  })

  it('la Publication prend les états et le trait, jamais les rôles propres aux Outils', async () => {
    const root = trial()
    await designTokens(root)
    const css = block(read(root, 'packages/design/publication.css'), ':root')
    expect(css).toContain('--ws-success-solid: #139961;')
    expect(css).toContain('--ws-error: #96184f;')
    expect(css).toContain('--ws-theme-mark: #da1212;')
    expect(css).toContain('--ws-shadow-soft: ')
    expect(css).not.toMatch(/--ws-(upcoming|online|tag-|theme-tint|theme-series)/)
    const tools = block(read(root, 'packages/design/outils.css'), ':root')
    for (const role of ['theme-tint', 'theme-tint-strong', 'theme-mark', 'theme-series-2'])
      expect(tools).toContain(`--ws-${role}: #`)
  })

  it('le relief doux sort avec ses deux couches translucides, dans les deux Gammes', async () => {
    const root = trial()
    await designTokens(root)
    for (const range of ['outils', 'publication'])
      expect(block(read(root, `packages/design/${range}.css`), ':root')).toContain(
        '--ws-shadow-soft: 0 1px 2px 0 rgba(21, 25, 30, 0.05), 0 3px 10px 0 rgba(21, 25, 30, 0.07);',
      )
  })

  it('le Titre 3 à 19/24 px, la Table à 14/20 px, son information secondaire à 13/18 px', async () => {
    const root = trial()
    await designTokens(root)
    const css = block(read(root, 'packages/design/outils.css'), ':root')
    expect(css).toContain('--ws-font-size-title-3: 1.1875rem;')
    expect(css).toContain('--ws-line-height-title-3: 1.5rem;')
    expect(css).toContain('--ws-font-size-table: 0.875rem;')
    expect(css).toContain('--ws-line-height-table: 1.25rem;')
    expect(css).toContain('--ws-font-size-detail: 0.8125rem;')
    expect(css).toContain('--ws-line-height-detail: 1.125rem;')
  })

  it('le mouvement réduit fait tomber les trois durées à 0s, dans les deux Gammes', async () => {
    const root = trial()
    await designTokens(root)
    for (const range of ['outils', 'publication']) {
      const css = read(root, `packages/design/${range}.css`)
      const reduced = /prefers-reduced-motion: reduce\) \{\s*:root \{([^}]*)\}/.exec(css)?.[1] ?? ''
      for (const duration of ['fast', 'medium', 'slow'])
        expect(reduced).toContain(`--ws-duration-${duration}: 0s;`)
    }
  })
})

describe('pnpm design:tokens : les contrôles refusent d’écrire', () => {
  /** Lance la chaîne sur une source faussée : elle doit échouer sans rien écrire. */
  async function refuses(file: string, modifier: (json: any) => void, pattern: RegExp) {
    const root = trial()
    corrupt(root, file, modifier)
    const { fautes: faults, ecrits: writtenFiles } = await designTokens(root)
    expect(faults.join('\n')).toMatch(pattern)
    expect(writtenFiles).toEqual([])
    expect(existsSync(join(root, 'packages/design/outils.css'))).toBe(false)
  }

  it('un nom hors du kebab-case', async () => {
    await refuses(
      'outils.tokens.json',
      (j) => {
        j.textMuted = j['text-muted']
      },
      /textMuted : nom hors/,
    )
  })

  it('un nom de rôle qui porte un état', async () => {
    await refuses(
      'outils.tokens.json',
      (j) => {
        j['surface-hover'] = j.surface
      },
      /surface-hover : un nom de jeton ne porte pas d’état/,
    )
  })

  it('un rôle sans $description, sans usage ou sans avoid', async () => {
    await refuses(
      'outils.tokens.json',
      (j) => {
        delete j.surface.$description
        delete j.line.$extensions['fr.webisport.design'].avoid
      },
      /surface : \$description absente[\s\S]*line : avoid absent/,
    )
  })

  it('une couleur hors sRGB ou sans hex', async () => {
    await refuses(
      'socle.tokens.json',
      (j) => {
        j.color.success.$value = { colorSpace: 'display-p3', components: [0, 0.4, 0.3], alpha: 1 }
      },
      /color.success : couleur hors sRGB ou sans hex/,
    )
  })

  it('un jeton d’un type qu’aucune sortie n’émet', async () => {
    await refuses(
      'socle.tokens.json',
      (j) => {
        j.color['stroke-test'] = { $type: 'strokeStyle', $value: 'dashed' }
      },
      /color.stroke-test : type strokeStyle, qu’aucune sortie n’émet/,
    )
  })

  it('une paire déclarée sous son seuil, calculée sur les hex émis', async () => {
    await refuses(
      'socle.tokens.json',
      (j) => {
        j.color.neutral['600'].$value.hex = '#9aa3ad'
      },
      /text-muted sur background \(outils, webisport\) : 2\.\d\d:1 sous 4\.5:1/,
    )
  })

  it('un aplat trop pâle sur une Carte, ou une encre trop pâle sur son lavis', async () => {
    await refuses(
      'socle.tokens.json',
      (j) => {
        j.color['warning-solid'].$value.hex = '#e08a1a'
        j.color.online.$value.hex = '#8d49c8'
      },
      /warning-solid sur surface \(outils, webisport\) : 2\.\d\d:1 sous 3:1[\s\S]*online sur online-tint \(outils, webisport\) : \d\.\d\d:1 sous 4\.5:1/,
    )
  })

  it('un voile de survol trop fort : le libellé de la Barre latérale ne se lirait plus', async () => {
    await refuses(
      'socle.tokens.json',
      (j) => {
        j.color.ink.veil.$value.alpha = 0.12
      },
      /on-chrome sur chrome \+ chrome-veil \(outils, vert-blanc\) : 4\.\d\d:1 sous 4\.5:1/,
    )
  })

  it('un rôle de couleur sans paires déclarées', async () => {
    await refuses(
      'outils.tokens.json',
      (j) => {
        delete j.line.$extensions['fr.webisport.design'].contrast
      },
      /line : paires de contraste non déclarées/,
    )
  })

  it('une valeur à arbitrer sans provenance', async () => {
    await refuses(
      'socle.tokens.json',
      (j) => {
        j.dimension['font-size-publication-52'].$extensions['fr.webisport.design'] = {
          arbitration: { status: 'à arbitrer', note: 'Valeur provisoire.' },
        }
      },
      /dimension.font-size-publication-52 : une valeur libre est « à arbitrer » et donne sa provenance/,
    )
  })

  it('un jeton du Décor écrit dans une Gamme', async () => {
    await refuses(
      'publication.tokens.json',
      (j) => {
        j.decor = { museum: { oak: j.surface } }
      },
      /publication.tokens.json : le Décor ne vit que dans decor.tokens.json/,
    )
  })
})

describe('pnpm design:tokens : les valeurs de l’ADR 0002', () => {
  it('le bleu et le rouge de Webisport sortent à leur hex exact, le rouge jamais en erreur', async () => {
    const root = trial()
    await designTokens(root)
    for (const range of ['outils', 'publication']) {
      const css = block(read(root, `packages/design/${range}.css`), ':root')
      expect(css).toContain('--ws-chrome: #004aad;')
      expect(css).toContain('--ws-accent: #da1212;')
      expect(css).not.toContain('--ws-error: #da1212;')
    }
  })
})

/**
 * Compile `tailwind.css` tel quel, comme la feuille unique de Webigestion (ADR 0007) :
 * `tailwindcss` se résout vers le paquet installé, un chemin relatif vers le dossier de la feuille.
 */
async function compileBridge(root: string) {
  const { compile } = await import('tailwindcss')
  const tailwind = join(REPO, 'node_modules/tailwindcss')
  const folder = join(root, 'packages/design')
  return compile(read(root, 'packages/design/tailwind.css'), {
    base: folder,
    loadStylesheet: async (id: string, from: string) => {
      const path = id.startsWith('tailwindcss')
        ? join(tailwind, id === 'tailwindcss' ? 'index.css' : `${id.slice(12)}.css`)
        : join(from, id)
      return { path: path, base: dirname(path), content: readFileSync(path, 'utf8') }
    },
  })
}

describe('pnpm design:tokens : le pont Tailwind v4', () => {
  it('pose @theme inline vers les variables des Outils', async () => {
    const root = trial()
    await designTokens(root)
    const css = read(root, 'packages/design/tailwind.css')
    expect(css).toContain('@import "./outils.css";')
    expect(css).toContain('--color-chrome: var(--ws-chrome);')
    expect(css).toContain('--text-label: var(--ws-font-size-label);')
    expect(css).toContain('--spacing-16: var(--ws-space-16);')
    expect(css).not.toContain('@source')
  })

  it('une classe du pont suit la variable ; la palette par défaut ne produit plus rien', async () => {
    const root = trial()
    await designTokens(root)
    const bridge = await compileBridge(root)
    const output = bridge.build([
      'bg-chrome',
      'text-on-chrome',
      'p-16',
      'rounded-corner',
      'bg-blue-500',
      'p-5',
      'shadow-soft',
      'bg-theme-tint',
      'text-upcoming',
    ])
    expect(output).toMatch(/\.shadow-soft \{[^}]*var\(--ws-shadow-soft\)/)
    expect(output).toMatch(/\.bg-theme-tint \{\s*background-color: var\(--ws-theme-tint\);/)
    expect(output).toMatch(/\.text-upcoming \{\s*color: var\(--ws-upcoming\);/)
    expect(output).toMatch(/\.bg-chrome \{\s*background-color: var\(--ws-chrome\);/)
    expect(output).toMatch(/\.p-16 \{\s*padding: var\(--ws-space-16\);/)
    expect(output).toMatch(/\.rounded-corner \{\s*border-radius: var\(--ws-radius-corner\);/)
    expect(output).not.toContain('.bg-blue-500')
    expect(output).not.toMatch(/\.p-5 \{/)
  })
})

describe('pnpm design:tokens : les constantes Dart', () => {
  const DART = 'packages/webisport_design/lib/src'

  it('tokens.g.dart : les rôles des Outils et l’identité Webisport, en Color et en double', async () => {
    const root = trial()
    await designTokens(root)
    const dart = read(root, `${DART}/tokens.g.dart`)
    expect(dart).toContain('abstract final class WsTokens {')
    expect(dart).toContain('static const Color background = Color(0xFFEEF1F4);')
    expect(dart).toContain('static const Color textMuted = Color(0xFF56616E);')
    expect(dart).toContain('static const double radiusCorner = 24;')
    expect(dart).toContain('static const double fontSizeLabel = 13;')
    expect(dart).toContain(
      "static const String fontDisplay = 'packages/webisport_design/Fjalla One';",
    )
    expect(dart).toContain('static const Duration durationMedium = Duration(milliseconds: 180);')
    expect(dart).toContain('abstract final class WsWebisportTheme {')
    expect(dart).toContain('static const Color chrome = Color(0xFF004AAD);')
    expect(dart).toContain('static const Color accent = Color(0xFFDA1212);')
  })

  it('tokens.g.dart : une couleur translucide garde son opacité dans l’octet alpha', async () => {
    const root = trial()
    await designTokens(root)
    const dart = read(root, `${DART}/tokens.g.dart`)
    // 0,55 × 255 = 140,25, arrondi à 140 : 0x8C.
    expect(dart).toContain('static const Color scrim = Color(0x8C15191E);')
  })

  it('tokens.g.dart : une ombre garde toutes ses couches, le relief doux en liste', async () => {
    const root = trial()
    await designTokens(root)
    const dart = read(root, `${DART}/tokens.g.dart`)
    // 5 % et 7 % de 255 : 12,75 et 17,85, arrondis à 0x0D et 0x12.
    expect(dart).toContain(
      'static const List<BoxShadow> shadowSoft = [BoxShadow(color: Color(0x0D15191E), offset: Offset(0, 1), blurRadius: 2, spreadRadius: 0), BoxShadow(color: Color(0x1215191E), offset: Offset(0, 3), blurRadius: 10, spreadRadius: 0)];',
    )
    expect(dart).toContain('static const BoxShadow shadowHard = BoxShadow(')
    expect(dart).toContain('static const Color themeTint = Color(0xFFE1E7FF);')
  })

  it('le Décor du Musée sort seulement en Dart, dans sa propre classe', async () => {
    const root = trial()
    await designTokens(root)
    const tokens = read(root, `${DART}/tokens.g.dart`)
    const decor = read(root, `${DART}/museum_decor.g.dart`)
    expect(tokens).not.toMatch(/oak|gilt|0xFF5E3A1F/i)
    expect(decor).toContain('abstract final class WsMuseumDecor {')
    expect(decor).toContain('static const Color oakDark = Color(0xFF5E3A1F);')
    expect(decor).toContain('static const Color lampLight = Color(0xFFFFD58A);')
    expect(decor.match(/static const Color/g)).toHaveLength(13)
  })
})

describe('pnpm design:tokens : la table des valeurs des E-mails', () => {
  it('écrit les valeurs du Socle en hex et en px, avec le jeton de chacune', async () => {
    const root = trial()
    await designTokens(root)
    const table = JSON.parse(read(root, 'packages/design/email/valeurs.json'))
    expect(table.values).toMatchObject({
      paper: '#ffffff',
      ink: '#15191e',
      textMuted: '#56616e',
      line: '#dde2e7',
      footerBackground: '#f6f7f9',
      column: 600,
      rule: 6,
      radius: 4,
    })
    expect(table.values.font).toBe(
      '-apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    )
    expect(table.tokens.textMuted).toBe('color.neutral.600')
    // Les couleurs du Club ne sont pas dans la table : le gabarit les lit dans le Thème résolu.
    expect(JSON.stringify(table)).not.toMatch(/#004aad|#da1212|chrome|accent/)
  })

  it('refuse une paire de l’e-mail sous 4,5:1', async () => {
    const root = trial()
    corrupt(root, 'socle.tokens.json', (j) => {
      j.color.neutral['600'].$value.hex = '#6b7480'
      j.color.neutral['100'].$value.hex = '#ffffff'
      j.color.neutral['0'].$value.hex = '#ffffff'
    })
    const { fautes: faults } = await designTokens(root)
    expect(faults.join('\n')).toMatch(
      /e-mail : textMuted sur footerBackground : 4\.4\d:1 sous 4,5:1/,
    )
  })
})

describe('pnpm design:tokens : la doc', () => {
  const FOUNDATION_SHEET = [
    '---',
    'nom: Couleur',
    'statut: Brouillon',
    '---',
    '',
    '# Couleur',
    '',
    '<!-- jetons:debut couleur -->',
    '| Jeton | Valeur | Emploi |',
    '|---|---|---|',
    '| `color.webisport.blue` | ancienne | Le bleu de Webisport, rédigé à la main. |',
    '| `dimension.radius-24` | | Le coin. |',
    '<!-- jetons:fin -->',
    '',
  ].join('\n')

  it('réécrit les colonnes de valeurs d’une Fiche du Socle sans toucher aux colonnes rédigées', async () => {
    const root = trial()
    write(root, 'docs/design-system/socle/fondations/couleur.md', FOUNDATION_SHEET)
    expect((await designTokens(root)).fautes).toEqual([])
    const sheet = read(root, 'docs/design-system/socle/fondations/couleur.md')
    expect(sheet).toContain(
      '| `color.webisport.blue` | `#004aad` | Le bleu de Webisport, rédigé à la main. |',
    )
    expect(sheet).toContain('| `dimension.radius-24` | 24 px | Le coin. |')
  })

  it('calcule le ratio d’une paire d’une Fiche de Gamme, tronqué au centième', async () => {
    const root = trial()
    write(
      root,
      'docs/design-system/outils/fondations/couleur.md',
      [
        '<!-- jetons:debut paires -->',
        '| Jeton | Sur | Seuil | Ratio | Tient |',
        '|---|---|---|---|---|',
        '| `text-muted` | `surface` | 4,5:1 | | |',
        '| `on-chrome` | `chrome` | 4,5:1 | | |',
        '<!-- jetons:fin -->',
        '',
      ].join('\n'),
    )
    expect((await designTokens(root)).fautes).toEqual([])
    const sheet = read(root, 'docs/design-system/outils/fondations/couleur.md')
    expect(sheet).toContain('| `text-muted` | `surface` | 4,5:1 | 6,19:1 | oui |')
    expect(sheet).toContain('| `on-chrome` | `chrome` | 4,5:1 | 8,13:1 | oui |')
  })

  it('refuse une Fiche qui nomme un jeton absent, ou un rôle dans le Socle', async () => {
    const root = trial()
    write(
      root,
      'docs/design-system/socle/fondations/couleur.md',
      FOUNDATION_SHEET.replace('`dimension.radius-24`', '`dimension.radius-99`').replace(
        '`color.webisport.blue`',
        '`chrome`',
      ),
    )
    const { fautes: faults, ecrits: writtenFiles } = await designTokens(root)
    expect(faults.join('\n')).toMatch(/couleur.md : couleur : `chrome` n’est pas un jeton/)
    expect(faults.join('\n')).toMatch(/`dimension.radius-99` n’est pas un jeton/)
    expect(writtenFiles).toEqual([])
  })

  it('copie toute la doc dans le skill design-system, Fiches réécrites comprises', async () => {
    const root = trial()
    write(root, 'docs/design-system/socle/fondations/couleur.md', FOUNDATION_SHEET)
    write(root, 'docs/design-system/outils/inventaire.md', '# Inventaire\n')
    await designTokens(root)
    expect(read(root, 'skills/design-system/doc/outils/inventaire.md')).toBe('# Inventaire\n')
    expect(read(root, 'skills/design-system/doc/socle/fondations/couleur.md')).toContain(
      '`#004aad`',
    )
  })

  it('retire de la copie un fichier que la doc n’a plus', async () => {
    const root = trial()
    write(root, 'skills/design-system/doc/socle/ancienne.md', '# Ancienne\n')
    const { ecrits: writtenFiles } = await designTokens(root)
    expect(writtenFiles).toContain('skills/design-system/doc/socle/ancienne.md')
    expect(existsSync(join(root, 'skills/design-system/doc/socle/ancienne.md'))).toBe(false)
  })

  it('liste les valeurs à arbitrer, avec leur provenance, entre leurs balises', async () => {
    const root = trial()
    // Une valeur du Socle et un Thème de référence encore libres, posés pour l'essai.
    corrupt(root, 'socle.tokens.json', (j) => {
      j.dimension['font-size-publication-52'].$extensions['fr.webisport.design'] = {
        arbitration: {
          status: 'à arbitrer',
          source:
            'proto/direction-publication eef04fe, prototypes/direction-publication/index.html:262 (titre de page)',
          note: 'Valeur provisoire.',
        },
      }
    })
    corrupt(root, 'themes-de-reference.json', (j) => {
      j.themes['demo-foot'].arbitration = {
        status: 'à arbitrer',
        source: 'proto/direction-outils 2f78a3e, prototypes/direction-outils/index.html:120',
        note: 'Valeur provisoire.',
      }
    })
    write(
      root,
      'docs/design-system/socle/README.md',
      '# Socle\n\nTexte rédigé.\n\n<!-- arbitrage:debut -->\nancien\n<!-- arbitrage:fin -->\n\nFin rédigée.\n',
    )
    await designTokens(root)
    const readme = read(root, 'docs/design-system/socle/README.md')
    expect(readme).toMatch(/^# Socle\n\nTexte rédigé\.\n\n<!-- arbitrage:debut -->\n/)
    expect(readme).toMatch(/\n<!-- arbitrage:fin -->\n\nFin rédigée\.\n$/)
    expect(readme).not.toContain('ancien\n')
    expect(readme).toMatch(
      /\| `dimension.font-size-publication-52` \| 52 px \| proto\/direction-publication eef04fe, prototypes\/direction-publication\/index.html:262 \(titre de page\) \| Valeur provisoire\. \|/,
    )
    // Une valeur tranchée par le conseil n'y figure plus.
    expect(readme).not.toContain('`color.success`')
    expect(readme).toMatch(
      /\| `club.demo-foot` \| `#1b32b5` et `#dd3333` \| proto\/direction-outils 2f78a3e/,
    )
    expect(readme).not.toContain('`on-chrome`')
    expect(readme).not.toContain('`color.webisport.blue`')
  })

  it('dit qu’aucune valeur ne reste à arbitrer quand la source n’en a plus (#21)', async () => {
    const root = trial()
    write(
      root,
      'docs/design-system/socle/README.md',
      '# Socle\n\n<!-- arbitrage:debut -->\nancien\n<!-- arbitrage:fin -->\n',
    )
    await designTokens(root)
    expect(read(root, 'docs/design-system/socle/README.md')).toBe(
      '# Socle\n\n<!-- arbitrage:debut -->\nAucune valeur de la source ne reste à arbitrer.\n<!-- arbitrage:fin -->\n',
    )
  })
})
