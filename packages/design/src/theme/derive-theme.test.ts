// La règle de dérivation (point de test n° 1 de la spec #15, ADR 0004 et 0006) : sa seule fonction
// publique, deux couleurs saisies en entrée, un Thème résolu et ses avertissements en sortie,
// appelée sur chaque Thème de référence. Les valeurs attendues viennent des ADR (bleu #004aad et
// rouge #da1212, blanc à 8,1:1 et 5,2:1), de la formule WCAG et des Thèmes de référence, écrits à
// la main ci-dessous : jamais d'un Club réel.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { argbFromHex, Hct } from '@material/material-color-utilities'
import { describe, expect, it } from 'vitest'
import { contrast } from './contrast.ts'
import { deriveTheme, type ResolvedTheme } from './index.ts'

/**
 * Les fonds clairs du Socle où le texte coloré doit tenir l'AA (ADR 0015) : `background`, `surface`
 * et les cinq lavis des Couleurs de sujet. S'y ajoutent les deux teintes du Thème lui-même.
 */
const LIGHT_BACKGROUNDS = [
  '#eef1f4',
  '#fcfdfe',
  '#c1f0d5',
  '#ffe4c0',
  '#ffd4e9',
  '#bfe9f9',
  '#f1d6fe',
]
const FALLBACK_CHROME = '#1d2530'
const INK_DARK = '#15191e'

interface ReferenceInput {
  name: string
  color1: string
  color2: string
}
const REFERENCES = (
  JSON.parse(
    readFileSync(join(import.meta.dirname, '../../../../tokens/themes-de-reference.json'), 'utf8'),
  ) as { themes: Record<string, ReferenceInput> }
).themes
/** Les Thèmes de référence de Clubs fictifs (l'identité Webisport saisit des alias du Socle). */
const CLUBS = Object.entries(REFERENCES).filter(([id]) => id !== 'webisport')

/** Ce que l'ordre de saisie ne doit pas changer : les rôles, les drapeaux, les avertissements. */
const roles = (t: ResolvedTheme) => {
  const { color1: _1, color2: _2, warnings, ...rest } = t
  return { ...rest, warnings: warnings.map((w) => w.code).sort() }
}
const hct = (hex: string) => Hct.fromInt(argbFromHex(hex))
const hue = (hex: string) => hct(hex).hue

describe('l’identité Webisport passe par la règle (récit 27)', () => {
  const theme = deriveTheme('#004aad', '#da1212')

  it('le bleu fait le chrome, le rouge l’accent, en aplat exact avec une encre blanche', () => {
    expect(theme).toMatchObject({
      chrome: '#004aad',
      onChrome: '#ffffff',
      accent: '#da1212',
      onAccent: '#ffffff',
      chromeIsFallback: false,
      accentNearWhite: false,
    })
  })

  it('le bleu tient déjà l’AA sur les fonds clairs : il fait aussi le texte coloré', () => {
    expect(theme.coloredText).toBe('#004aad')
  })

  it('un seul avertissement : bleu et rouge sont à 1,58:1 l’un de l’autre', () => {
    expect(theme.warnings.map((w) => w.code)).toEqual(['low-contrast-between'])
    expect(theme.warnings[0]?.message).toContain('1,58:1')
  })

  it('l’avertissement à moins de 3:1 exclut un texte de l’une sur l’autre, pas l’aplat d’accent sur le chrome (conseil #18)', () => {
    expect(theme.warnings[0]?.message).toBe(
      'Les deux couleurs ont une luminosité proche (1,58:1, moins de 3:1) : un texte de l’une ne se pose jamais sur l’autre ; l’accent se pose sur le chrome en aplat, avec son encre.',
    )
  })
})

describe('la teinte proche de l’erreur (arbitrée au ticket #18)', () => {
  it('avertit à moins de 20° de teinte HCT de l’erreur du Socle, pas au-delà', () => {
    const codes = (couleur: string) => deriveTheme(couleur, '#ffffff').warnings.map((w) => w.code)
    // #d81b3f est à 16,7° de l'erreur (#ad2762, 0°) ; le rouge de Webisport à 26,3°.
    expect(codes('#d81b3f')).toContain('near-error-hue')
    expect(codes('#da1212')).not.toContain('near-error-hue')
  })
})

describe('les Thèmes de référence (récit 26)', () => {
  // Le résultat attendu de chaque cas difficile, raisonné depuis l'ADR 0004. Le texte coloré, les
  // teintes, le trait et les séries sont ceux de la planche validée (`proto/roles-de-couleur`,
  // ADR 0015), calculés par son propre code.
  const ATTENDU: Record<string, Partial<ResolvedTheme> & { warningCodes: string[] }> = {
    'jaune-bleu-nuit': {
      chrome: '#162657',
      onChrome: '#ffffff',
      accent: '#eec21b',
      onAccent: INK_DARK,
      chromeIsFallback: false,
      accentNearWhite: false,
      coloredText: '#162657',
      themeTint: '#e3e7ff',
      themeTintStrong: '#ced6fc',
      themeMark: '#eec21b',
      themeSeries2: '#7b89c0',
      themeSeries3: '#b0bff9',
      warningCodes: [],
    },
    'jaune-ciel': {
      chrome: FALLBACK_CHROME,
      // Au repli, l'accent est la couleur qui contraste le plus avec le chrome de repli (#21) :
      // le jaune (11,25:1), pas le ciel (7,37:1).
      accent: '#f7dc4a',
      onAccent: INK_DARK,
      chromeIsFallback: true,
      coloredText: '#1d2530',
      themeTint: '#d5ecf8',
      themeTintStrong: '#b6ddf1',
      themeMark: '#f7dc4a',
      themeSeries2: '#3396ba',
      themeSeries3: '#7acbef',
      warningCodes: ['low-contrast-between'],
    },
    'vert-blanc': {
      chrome: '#0e7c3a',
      accent: '#f4f4f4',
      onAccent: INK_DARK,
      accentNearWhite: true,
      coloredText: '#006d31',
      themeTint: '#d9eed7',
      themeTintStrong: '#bde0be',
      themeMark: '#0e7c3a',
      themeSeries2: '#3c9e57',
      themeSeries3: '#8ed097',
      warningCodes: ['near-gray-or-white'],
    },
    'rouge-erreur': {
      chrome: '#d81b3f',
      onChrome: '#ffffff',
      accent: '#f2c14e',
      chromeIsFallback: false,
      coloredText: '#bc0031',
      themeTint: '#ffe1e1',
      themeTintStrong: '#ffcacb',
      themeMark: '#f2c14e',
      themeSeries2: '#e2626a',
      themeSeries3: '#ffabac',
      warningCodes: ['near-error-hue'],
    },
    'deux-claires': {
      chrome: FALLBACK_CHROME,
      accent: '#f5c77e',
      chromeIsFallback: true,
      coloredText: '#1d2530',
      themeTint: '#d6ebf8',
      themeTintStrong: '#b7ddf1',
      themeMark: '#f5c77e',
      themeSeries2: '#5f92ab',
      themeSeries3: '#94c8e3',
      warningCodes: ['low-contrast-between'],
    },
    'trop-proches': {
      chrome: '#5b2c91',
      accent: '#2252a6',
      onAccent: '#ffffff',
      coloredText: '#5b2c91',
      themeTint: '#f2e3fc',
      themeTintStrong: '#e4cff8',
      themeMark: '#2252a6',
      themeSeries2: '#a475dd',
      themeSeries3: '#d5b3fb',
      warningCodes: ['low-contrast-between'],
    },
    'demo-foot': {
      chrome: '#1b32b5',
      accent: '#dd3333',
      onAccent: '#ffffff',
      coloredText: '#1b32b5',
      themeTint: '#e6e6ff',
      themeTintStrong: '#d1d5fc',
      themeMark: '#dd3333',
      themeSeries2: '#7082f5',
      themeSeries3: '#b4bdff',
      warningCodes: ['low-contrast-between'],
    },
    webivolley: {
      chrome: '#0b4f5c',
      accent: '#f28c28',
      onAccent: INK_DARK,
      coloredText: '#0b4f5c',
      themeTint: '#d3edf4',
      themeTintStrong: '#b3deeb',
      themeMark: '#f28c28',
      themeSeries2: '#5c94a2',
      themeSeries3: '#91cad9',
      warningCodes: [],
    },
    'rouge-fonce-blanc': {
      chrome: '#8f1a24',
      onChrome: '#ffffff',
      accent: '#ffffff',
      onAccent: INK_DARK,
      chromeIsFallback: false,
      accentNearWhite: true,
      coloredText: '#8f1a24',
      themeTint: '#ffe1e0',
      themeTintStrong: '#ffcbc8',
      themeMark: '#8f1a24',
      themeSeries2: '#e36263',
      themeSeries3: '#ffaba8',
      // #8f1a24 est à moins de 20° de l'erreur : un Club rouge foncé reçoit l'avertissement.
      warningCodes: ['near-gray-or-white', 'near-error-hue'],
    },
    'noir-orange': {
      chrome: '#17181a',
      onChrome: '#ffffff',
      accent: '#e8641b',
      onAccent: INK_DARK,
      chromeIsFallback: false,
      accentNearWhite: false,
      coloredText: '#17181a',
      themeTint: '#ffe2d7',
      themeTintStrong: '#ffccb7',
      themeMark: '#e8641b',
      themeSeries2: '#de692f',
      themeSeries3: '#ffae8a',
      warningCodes: ['near-gray-or-white'],
    },
  }

  it('chaque cas difficile est couvert, et seulement eux', () => {
    expect(CLUBS.map(([id]) => id).sort()).toEqual(Object.keys(ATTENDU).sort())
  })

  describe.each(CLUBS)('%s', (id, { color1, color2 }) => {
    const theme = deriveTheme(color1, color2)
    const { warningCodes, ...attendu } = ATTENDU[id] ?? { warningCodes: [] }

    it('attribue les rôles et les drapeaux attendus', () => {
      expect(theme).toMatchObject(attendu)
    })

    it('émet les avertissements attendus, sans jamais bloquer', () => {
      expect(theme.warnings.map((w) => w.code)).toEqual(warningCodes)
      for (const w of theme.warnings) expect(w.message).toMatch(/^[A-ZÀ-Ü].+\.$/)
    })

    it('tient l’AA sur chaque paire déclarée, mesurée sur les hex émis', () => {
      expect(contrast(theme.onChrome, theme.chrome)).toBeGreaterThanOrEqual(4.5)
      expect(contrast(theme.onAccent, theme.accent)).toBeGreaterThanOrEqual(4.5)
      for (const fond of [...LIGHT_BACKGROUNDS, theme.themeTint, theme.themeTintStrong])
        expect(contrast(theme.coloredText, fond)).toBeGreaterThanOrEqual(4.5)
    })

    it('attribue par luminance : l’ordre de saisie ne change aucun rôle (récit 19)', () => {
      expect(roles(deriveTheme(color2, color1))).toEqual(roles(theme))
    })

    it('garde les deux couleurs saisies et porte la version de la règle (récit 24)', () => {
      expect(theme).toMatchObject({ color1, color2, version: 4 })
    })

    it('dérive le texte coloré du chrome, jamais de l’accent (récit 22)', () => {
      if (theme.coloredText === theme.chrome) return
      expect(Math.abs(hue(theme.coloredText) - hue(theme.chrome))).toBeLessThan(2)
      expect(contrast(theme.coloredText, '#ffffff')).toBeGreaterThan(
        contrast(theme.chrome, '#ffffff'),
      )
    })
  })

  it('un chrome qui ne tient pas l’AA sur le fond de l’écran est assombri, à sa teinte', () => {
    const theme = deriveTheme('#d81b3f', '#f2c14e')
    expect(contrast(theme.chrome, '#eef1f4')).toBeLessThan(4.5)
    expect(theme.coloredText).not.toBe(theme.chrome)
  })
})

describe('la teinte, le trait et les séries du Thème (ADR 0015)', () => {
  it('l’identité Webisport prend les mêmes rôles, au bleu', () => {
    expect(deriveTheme('#004aad', '#da1212')).toMatchObject({
      themeTint: '#e1e7ff',
      themeTintStrong: '#cad7fc',
      themeMark: '#da1212',
      themeSeries2: '#5988ee',
      themeSeries3: '#a8c0ff',
    })
  })

  it('les teintes sont pâles et les séries se distinguent, à la teinte de leur source', () => {
    for (const [, { color1, color2 }] of CLUBS) {
      const t = deriveTheme(color1, color2)
      for (const [hex, tone, chroma] of [
        [t.themeTint, 92, 16],
        [t.themeTintStrong, 86, 24],
        [t.themeSeries2, 58, 60],
        [t.themeSeries3, 78, 40],
      ] as const) {
        expect(Math.abs(hct(hex).tone - tone), hex).toBeLessThan(0.5)
        expect(hct(hex).chroma, hex).toBeLessThan(chroma + 1)
      }
      // Une courbe à la 2ᵉ série se voit sur une Carte (WCAG 1.4.11) ; la 3ᵉ n'en est jamais une.
      expect(contrast(t.themeSeries2, '#fcfdfe')).toBeGreaterThanOrEqual(3)
    }
  })

  /** La teinte dit d'où elle vient : la même que celle d'un Club dont le chrome est cette source. */
  const tintOf = (source: string) => deriveTheme(source, '#ffffff').themeTint

  it('viennent du chrome quand il porte une couleur, même si l’accent en porte une autre', () => {
    expect(deriveTheme('#8f1a24', '#e8641b').themeTint).toBe(tintOf('#8f1a24'))
  })

  it('au repli, viennent de la couleur qui ne fait pas l’accent', () => {
    // Le jaune fait l'accent : la teinte est celle du ciel, à 230° environ.
    const t = deriveTheme('#f7dc4a', '#63bee4')
    expect(t.accent).toBe('#f7dc4a')
    expect(Math.abs(hue(t.themeTint) - hue('#63bee4'))).toBeLessThan(5)
  })

  it('au repli, viennent de l’accent si l’autre couleur est presque grise', () => {
    const t = deriveTheme('#f7dc4a', '#a9a9a9')
    expect(t).toMatchObject({ chromeIsFallback: true, accent: '#f7dc4a' })
    expect(Math.abs(hue(t.themeTint) - hue('#f7dc4a'))).toBeLessThan(5)
  })

  it('d’un chrome presque gris, viennent de l’accent', () => {
    const t = deriveTheme('#17181a', '#e8641b')
    expect(t.chrome).toBe('#17181a')
    expect(Math.abs(hue(t.themeTint) - hue('#e8641b'))).toBeLessThan(5)
  })

  it('de deux couleurs presque grises, restent au chrome, donc presque grises', () => {
    expect(hct(deriveTheme('#17181a', '#ffffff').themeTint).chroma).toBeLessThan(8)
    // Au repli, deux gris clairs donnent la teinte du neutre foncé, comme s'il était saisi.
    const t = deriveTheme('#c4c4c4', '#ffffff')
    expect(t.chrome).toBe(FALLBACK_CHROME)
    expect(t.themeTint).toBe(tintOf(FALLBACK_CHROME))
  })

  it('le trait prend le chrome quand l’accent est quasi blanc, sinon l’accent', () => {
    expect(deriveTheme('#0e7c3a', '#f4f4f4').themeMark).toBe('#0e7c3a')
    expect(deriveTheme('#eec21b', '#162657').themeMark).toBe('#eec21b')
  })
})

describe('l’accent au repli du chrome (tranché par Victor, #21)', () => {
  it('est la couleur qui contraste le plus avec le chrome de repli, quel que soit l’ordre', () => {
    // #63bee4 : 7,37:1 sur #1d2530 ; #f7dc4a : 11,25:1.
    expect(deriveTheme('#63bee4', '#f7dc4a').accent).toBe('#f7dc4a')
    expect(deriveTheme('#f7dc4a', '#63bee4').accent).toBe('#f7dc4a')
  })
})

describe('les encres et les avertissements, hors Thèmes de référence', () => {
  it('l’encre passe au noir pur quand aucune encre du Socle ne tient 4,5:1 sur l’accent', () => {
    // #cc5c5c : 4,00:1 sous le blanc, 4,42:1 sous l’encre foncée, 5,25:1 sous le noir.
    expect(deriveTheme('#14213d', '#cc5c5c').onAccent).toBe('#000000')
  })

  it('une couleur grise ou noire est quasi grise', () => {
    const theme = deriveTheme('#000000', '#e8b923')
    expect(theme.warnings).toEqual([
      expect.objectContaining({ code: 'near-gray-or-white', colors: ['#000000'] }),
    ])
  })

  it('une couleur saisie en capitales est rendue en minuscules', () => {
    expect(deriveTheme('#0E7C3A', '#F4F4F4')).toMatchObject({
      color1: '#0e7c3a',
      color2: '#f4f4f4',
      chrome: '#0e7c3a',
    })
  })

  it('refuse une couleur illisible', () => {
    expect(() => deriveTheme('bleu', '#da1212')).toThrow(TypeError)
    expect(() => deriveTheme('#004aad', '#da12')).toThrow(/Couleur secondaire illisible/)
  })
})
