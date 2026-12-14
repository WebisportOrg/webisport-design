// La chaîne des jetons (point de test n° 2 de la spec #15) : `pnpm design:tokens` sur un dépôt
// d'essai, avec la vraie source de `tokens/` copiée puis parfois faussée exprès. On juge les
// fichiers produits et les contrôles qui refusent d'écrire. Le test de dérive, sur le dépôt lui-même,
// est dans `derive.test.ts`. Modèle : Katalyx, `chaine/design-tokens.test.ts`.
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { designTokens } from './usine.ts'

const DEPOT = join(import.meta.dirname, '..')

/** Un dépôt d'essai : la vraie source des jetons, sans doc ni polices. */
function essai(): string {
  const racine = mkdtempSync(join(tmpdir(), 'webisport-usine-'))
  cpSync(join(DEPOT, 'tokens'), join(racine, 'tokens'), { recursive: true })
  return racine
}

const lire = (racine: string, chemin: string) => readFileSync(join(racine, chemin), 'utf8')
const ecrire = (racine: string, chemin: string, contenu: string) => {
  mkdirSync(dirname(join(racine, chemin)), { recursive: true })
  writeFileSync(join(racine, chemin), contenu)
}

/** Modifie un fichier JSON de la source d'essai. */
function fausser(racine: string, fichier: string, modifier: (json: any) => void) {
  const chemin = join(racine, 'tokens', fichier)
  const json = JSON.parse(readFileSync(chemin, 'utf8'))
  modifier(json)
  writeFileSync(chemin, JSON.stringify(json))
}

const bloc = (css: string, selecteur: string) =>
  new RegExp(`${selecteur.replace(/[[\]().]/g, '\\$&')} \\{([^}]*)\\}`).exec(css)?.[1] ?? ''

describe('pnpm design:tokens : les variables --ws-* de chaque Gamme', () => {
  it('outils.css : les rôles de la Gamme et de l’identité Webisport, en hex', async () => {
    const racine = essai()
    expect((await designTokens(racine)).fautes).toEqual([])
    const css = lire(racine, 'packages/design/outils.css')
    const racineCss = bloc(css, ':root')
    expect(racineCss).toContain('--ws-chrome: #004aad;')
    expect(racineCss).toContain('--ws-accent: #da1212;')
    expect(racineCss).toContain('--ws-text: #15191e;')
    expect(racineCss).toContain('--ws-background: #eef1f4;')
    expect(racineCss).toContain('--ws-radius-corner: 24px;')
    expect(racineCss).toContain('--ws-font-display: "Fjalla One", sans-serif;')
    expect(racineCss).toContain('--ws-font-size-label: 0.8125rem;')
    expect(racineCss).toContain('--ws-shadow-hard: 2px 3px 0 0 #aeb8c3;')
  })

  it('aucun primitif, aucun jeton du Décor ne sort sur le web', async () => {
    const racine = essai()
    await designTokens(racine)
    for (const gamme of ['outils', 'publication']) {
      const css = lire(racine, `packages/design/${gamme}.css`)
      expect(css).not.toMatch(/--ws-[a-z0-9-]+\.|--ws-decor/)
      expect(css).not.toMatch(/#5e3a1f|#c9a04a/)
    }
  })

  it('publication.css : l’échelle propre de la Publication', async () => {
    const racine = essai()
    await designTokens(racine)
    const css = bloc(lire(racine, 'packages/design/publication.css'), ':root')
    expect(css).toContain('--ws-font-size-display: 4.75rem;')
    expect(css).toContain('--ws-font-size-body: 0.9375rem;')
    expect(css).toContain('--ws-chrome: #004aad;')
  })

  it('le mouvement réduit fait tomber les durées marquées à 0s', async () => {
    const racine = essai()
    await designTokens(racine)
    const css = lire(racine, 'packages/design/outils.css')
    const reduit = /prefers-reduced-motion: reduce\) \{\s*:root \{([^}]*)\}/.exec(css)?.[1] ?? ''
    expect(reduit).toContain('--ws-duration-medium: 0s;')
    expect(reduit).toContain('--ws-duration-slow: 0s;')
    expect(reduit).not.toContain('--ws-duration-fast')
  })
})

describe('pnpm design:tokens : les contrôles refusent d’écrire', () => {
  /** Lance la chaîne sur une source faussée : elle doit échouer sans rien écrire. */
  async function refuse(fichier: string, modifier: (json: any) => void, motif: RegExp) {
    const racine = essai()
    fausser(racine, fichier, modifier)
    const { fautes, ecrits } = await designTokens(racine)
    expect(fautes.join('\n')).toMatch(motif)
    expect(ecrits).toEqual([])
    expect(existsSync(join(racine, 'packages/design/outils.css'))).toBe(false)
  }

  it('un nom hors du kebab-case', async () => {
    await refuse(
      'outils.tokens.json',
      (j) => {
        j.textMuted = j['text-muted']
      },
      /textMuted : nom hors/,
    )
  })

  it('un nom de rôle qui porte un état', async () => {
    await refuse(
      'outils.tokens.json',
      (j) => {
        j['surface-hover'] = j.surface
      },
      /surface-hover : un nom de jeton ne porte pas d’état/,
    )
  })

  it('un rôle sans $description, sans usage ou sans avoid', async () => {
    await refuse(
      'outils.tokens.json',
      (j) => {
        delete j.surface.$description
        delete j.line.$extensions['fr.webisport.design'].avoid
      },
      /surface : \$description absente[\s\S]*line : avoid absent/,
    )
  })

  it('une couleur hors sRGB ou sans hex', async () => {
    await refuse(
      'socle.tokens.json',
      (j) => {
        j.color.success.$value = { colorSpace: 'display-p3', components: [0, 0.4, 0.3], alpha: 1 }
      },
      /color.success : couleur hors sRGB ou sans hex/,
    )
  })

  it('un jeton d’un type qu’aucune sortie n’émet', async () => {
    await refuse(
      'socle.tokens.json',
      (j) => {
        j.color['stroke-test'] = { $type: 'strokeStyle', $value: 'dashed' }
      },
      /color.stroke-test : type strokeStyle, qu’aucune sortie n’émet/,
    )
  })

  it('une paire déclarée sous son seuil, calculée sur les hex émis', async () => {
    await refuse(
      'socle.tokens.json',
      (j) => {
        j.color.neutral['600'].$value.hex = '#9aa3ad'
      },
      /text-muted sur background \(outils, webisport\) : 2\.\d\d:1 sous 4\.5:1/,
    )
  })

  it('un rôle de couleur sans paires déclarées', async () => {
    await refuse(
      'outils.tokens.json',
      (j) => {
        delete j.line.$extensions['fr.webisport.design'].contrast
      },
      /line : paires de contraste non déclarées/,
    )
  })

  it('une valeur à arbitrer sans provenance', async () => {
    await refuse(
      'socle.tokens.json',
      (j) => {
        delete j.dimension['font-size-publication-15'].$extensions['fr.webisport.design']
          .arbitration.source
      },
      /dimension.font-size-publication-15 : une valeur libre est « à arbitrer » et donne sa provenance/,
    )
  })

  it('un jeton du Décor écrit dans une Gamme', async () => {
    await refuse(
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
    const racine = essai()
    await designTokens(racine)
    for (const gamme of ['outils', 'publication']) {
      const css = bloc(lire(racine, `packages/design/${gamme}.css`), ':root')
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
async function compilerLePont(racine: string) {
  const { compile } = await import('tailwindcss')
  const tailwind = join(DEPOT, 'node_modules/tailwindcss')
  const dossier = join(racine, 'packages/design')
  return compile(lire(racine, 'packages/design/tailwind.css'), {
    base: dossier,
    loadStylesheet: async (id: string, depuis: string) => {
      const chemin = id.startsWith('tailwindcss')
        ? join(tailwind, id === 'tailwindcss' ? 'index.css' : `${id.slice(12)}.css`)
        : join(depuis, id)
      return { path: chemin, base: dirname(chemin), content: readFileSync(chemin, 'utf8') }
    },
  })
}

describe('pnpm design:tokens : le pont Tailwind v4', () => {
  it('pose @theme inline vers les variables des Outils', async () => {
    const racine = essai()
    await designTokens(racine)
    const css = lire(racine, 'packages/design/tailwind.css')
    expect(css).toContain('@import "./outils.css";')
    expect(css).toContain('--color-chrome: var(--ws-chrome);')
    expect(css).toContain('--text-label: var(--ws-font-size-label);')
    expect(css).toContain('--spacing-16: var(--ws-space-16);')
    expect(css).not.toContain('@source')
  })

  it('une classe du pont suit la variable ; la palette par défaut ne produit plus rien', async () => {
    const racine = essai()
    await designTokens(racine)
    const pont = await compilerLePont(racine)
    const sortie = pont.build([
      'bg-chrome',
      'text-on-chrome',
      'p-16',
      'rounded-corner',
      'bg-blue-500',
      'p-5',
    ])
    expect(sortie).toMatch(/\.bg-chrome \{\s*background-color: var\(--ws-chrome\);/)
    expect(sortie).toMatch(/\.p-16 \{\s*padding: var\(--ws-space-16\);/)
    expect(sortie).toMatch(/\.rounded-corner \{\s*border-radius: var\(--ws-radius-corner\);/)
    expect(sortie).not.toContain('.bg-blue-500')
    expect(sortie).not.toMatch(/\.p-5 \{/)
  })
})

describe('pnpm design:tokens : les constantes Dart', () => {
  const DART = 'packages/webisport_design/lib/src'

  it('tokens.g.dart : les rôles des Outils et l’identité Webisport, en Color et en double', async () => {
    const racine = essai()
    await designTokens(racine)
    const dart = lire(racine, `${DART}/tokens.g.dart`)
    expect(dart).toContain('abstract final class WsTokens {')
    expect(dart).toContain('static const Color background = Color(0xFFEEF1F4);')
    expect(dart).toContain('static const Color textMuted = Color(0xFF56616E);')
    expect(dart).toContain('static const double radiusCorner = 24;')
    expect(dart).toContain('static const double fontSizeLabel = 13;')
    expect(dart).toContain("static const String fontDisplay = 'Fjalla One';")
    expect(dart).toContain('static const Duration durationMedium = Duration(milliseconds: 180);')
    expect(dart).toContain('abstract final class WsWebisportTheme {')
    expect(dart).toContain('static const Color chrome = Color(0xFF004AAD);')
    expect(dart).toContain('static const Color accent = Color(0xFFDA1212);')
  })

  it('le Décor du Musée sort seulement en Dart, dans sa propre classe', async () => {
    const racine = essai()
    await designTokens(racine)
    const tokens = lire(racine, `${DART}/tokens.g.dart`)
    const decor = lire(racine, `${DART}/museum_decor.g.dart`)
    expect(tokens).not.toMatch(/oak|gilt|0xFF5E3A1F/i)
    expect(decor).toContain('abstract final class WsMuseumDecor {')
    expect(decor).toContain('static const Color oakDark = Color(0xFF5E3A1F);')
    expect(decor).toContain('static const Color lampLight = Color(0xFFFFD58A);')
    expect(decor.match(/static const Color/g)).toHaveLength(13)
  })
})

describe('pnpm design:tokens : la table des valeurs des E-mails', () => {
  it('écrit les valeurs du Socle en hex et en px, avec le jeton de chacune', async () => {
    const racine = essai()
    await designTokens(racine)
    const table = JSON.parse(lire(racine, 'packages/design/email/valeurs.json'))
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
    const racine = essai()
    fausser(racine, 'socle.tokens.json', (j) => {
      j.color.neutral['600'].$value.hex = '#6b7480'
      j.color.neutral['100'].$value.hex = '#ffffff'
      j.color.neutral['0'].$value.hex = '#ffffff'
    })
    const { fautes } = await designTokens(racine)
    expect(fautes.join('\n')).toMatch(
      /e-mail : textMuted sur footerBackground : 4\.4\d:1 sous 4,5:1/,
    )
  })
})

describe('pnpm design:tokens : la doc', () => {
  const FICHE_SOCLE = [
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
    const racine = essai()
    ecrire(racine, 'docs/design-system/socle/fondations/couleur.md', FICHE_SOCLE)
    expect((await designTokens(racine)).fautes).toEqual([])
    const fiche = lire(racine, 'docs/design-system/socle/fondations/couleur.md')
    expect(fiche).toContain(
      '| `color.webisport.blue` | `#004aad` | Le bleu de Webisport, rédigé à la main. |',
    )
    expect(fiche).toContain('| `dimension.radius-24` | 24 px | Le coin. |')
  })

  it('calcule le ratio d’une paire d’une Fiche de Gamme, tronqué au centième', async () => {
    const racine = essai()
    ecrire(
      racine,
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
    expect((await designTokens(racine)).fautes).toEqual([])
    const fiche = lire(racine, 'docs/design-system/outils/fondations/couleur.md')
    expect(fiche).toContain('| `text-muted` | `surface` | 4,5:1 | 6,19:1 | oui |')
    expect(fiche).toContain('| `on-chrome` | `chrome` | 4,5:1 | 8,13:1 | oui |')
  })

  it('refuse une Fiche qui nomme un jeton absent, ou un rôle dans le Socle', async () => {
    const racine = essai()
    ecrire(
      racine,
      'docs/design-system/socle/fondations/couleur.md',
      FICHE_SOCLE.replace('`dimension.radius-24`', '`dimension.radius-99`').replace(
        '`color.webisport.blue`',
        '`chrome`',
      ),
    )
    const { fautes, ecrits } = await designTokens(racine)
    expect(fautes.join('\n')).toMatch(/couleur.md : couleur : `chrome` n’est pas un jeton/)
    expect(fautes.join('\n')).toMatch(/`dimension.radius-99` n’est pas un jeton/)
    expect(ecrits).toEqual([])
  })

  it('copie toute la doc dans le skill design-system, Fiches réécrites comprises', async () => {
    const racine = essai()
    ecrire(racine, 'docs/design-system/socle/fondations/couleur.md', FICHE_SOCLE)
    ecrire(racine, 'docs/design-system/outils/inventaire.md', '# Inventaire\n')
    await designTokens(racine)
    expect(lire(racine, 'skills/design-system/doc/outils/inventaire.md')).toBe('# Inventaire\n')
    expect(lire(racine, 'skills/design-system/doc/socle/fondations/couleur.md')).toContain(
      '`#004aad`',
    )
  })

  it('retire de la copie un fichier que la doc n’a plus', async () => {
    const racine = essai()
    ecrire(racine, 'skills/design-system/doc/socle/ancienne.md', '# Ancienne\n')
    const { ecrits } = await designTokens(racine)
    expect(ecrits).toContain('skills/design-system/doc/socle/ancienne.md')
    expect(existsSync(join(racine, 'skills/design-system/doc/socle/ancienne.md'))).toBe(false)
  })

  it('liste les valeurs à arbitrer, avec leur provenance, entre leurs balises', async () => {
    const racine = essai()
    ecrire(
      racine,
      'docs/design-system/socle/README.md',
      '# Socle\n\nTexte rédigé.\n\n<!-- arbitrage:debut -->\nancien\n<!-- arbitrage:fin -->\n\nFin rédigée.\n',
    )
    await designTokens(racine)
    const readme = lire(racine, 'docs/design-system/socle/README.md')
    expect(readme).toMatch(/^# Socle\n\nTexte rédigé\.\n\n<!-- arbitrage:debut -->\n/)
    expect(readme).toMatch(/\n<!-- arbitrage:fin -->\n\nFin rédigée\.\n$/)
    expect(readme).not.toContain('ancien\n')
    expect(readme).toMatch(
      /\| `dimension.font-size-publication-15` \| 15 px \| proto\/direction-publication eef04fe, prototypes\/direction-publication\/index.html:62 \(corps de page\) \| Désaccord du conseil/,
    )
    // Une valeur tranchée par le conseil n'y figure plus.
    expect(readme).not.toContain('`color.success`')
    expect(readme).toMatch(
      /\| `club.demo-foot` \| `#1b32b5` et `#dd3333` \| proto\/direction-outils 2f78a3e/,
    )
    expect(readme).not.toContain('`on-chrome`')
    expect(readme).not.toContain('`color.webisport.blue`')
  })
})
