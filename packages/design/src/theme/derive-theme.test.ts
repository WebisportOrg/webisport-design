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
 * Les fonds clairs du Socle où le texte coloré doit tenir l'AA : `background`, `surface`, et les
 * lavis `success-tint`, `warning-tint` et `error-tint`, où se pose le Lien d'un Avis (#55).
 */
const LIGHT_BACKGROUNDS = ['#eef1f4', '#fcfdfe', '#deebe6', '#ede6dd', '#f2e1ea']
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
const hue = (hex: string) => Hct.fromInt(argbFromHex(hex)).hue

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
  // Le résultat attendu de chaque cas difficile, raisonné depuis l'ADR 0004.
  const ATTENDU: Record<string, Partial<ResolvedTheme> & { warningCodes: string[] }> = {
    'jaune-bleu-nuit': {
      chrome: '#162657',
      onChrome: '#ffffff',
      accent: '#eec21b',
      onAccent: INK_DARK,
      chromeIsFallback: false,
      accentNearWhite: false,
      warningCodes: [],
    },
    'jaune-ciel': {
      chrome: FALLBACK_CHROME,
      // Au repli, l'accent est la couleur qui contraste le plus avec le chrome de repli (#21) :
      // le jaune (11,25:1), pas le ciel (7,37:1).
      accent: '#f7dc4a',
      onAccent: INK_DARK,
      chromeIsFallback: true,
      warningCodes: ['low-contrast-between'],
    },
    'vert-blanc': {
      chrome: '#0e7c3a',
      accent: '#f4f4f4',
      onAccent: INK_DARK,
      accentNearWhite: true,
      warningCodes: ['near-gray-or-white'],
    },
    'rouge-erreur': {
      chrome: '#d81b3f',
      onChrome: '#ffffff',
      accent: '#f2c14e',
      chromeIsFallback: false,
      warningCodes: ['near-error-hue'],
    },
    'deux-claires': {
      chrome: FALLBACK_CHROME,
      accent: '#f5c77e',
      chromeIsFallback: true,
      warningCodes: ['low-contrast-between'],
    },
    'trop-proches': {
      chrome: '#5b2c91',
      accent: '#2252a6',
      onAccent: '#ffffff',
      warningCodes: ['low-contrast-between'],
    },
    'demo-foot': {
      chrome: '#1b32b5',
      accent: '#dd3333',
      onAccent: '#ffffff',
      warningCodes: ['low-contrast-between'],
    },
    webivolley: {
      chrome: '#0b4f5c',
      accent: '#f28c28',
      onAccent: INK_DARK,
      warningCodes: [],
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
      for (const fond of LIGHT_BACKGROUNDS)
        expect(contrast(theme.coloredText, fond)).toBeGreaterThanOrEqual(4.5)
    })

    it('attribue par luminance : l’ordre de saisie ne change aucun rôle (récit 19)', () => {
      expect(roles(deriveTheme(color2, color1))).toEqual(roles(theme))
    })

    it('garde les deux couleurs saisies et porte la version de la règle (récit 24)', () => {
      expect(theme).toMatchObject({ color1, color2, version: 3 })
    })

    it('dérive le texte coloré du chrome, jamais de l’accent (récit 22)', () => {
      if (theme.coloredText === theme.chrome) return
      expect(Math.abs(hue(theme.coloredText) - hue(theme.chrome))).toBeLessThan(2)
      expect(contrast(theme.coloredText, '#ffffff')).toBeGreaterThan(
        contrast(theme.chrome, '#ffffff'),
      )
    })
  })

  it('le texte coloré tient l’AA sur le lavis d’erreur, où se pose le Lien d’un Avis (#55)', () => {
    // Avant la version 3, #d6193e ne tenait que 4,11:1 sur error-tint (#f2e1ea).
    const theme = deriveTheme('#d81b3f', '#f2c14e')
    expect(contrast(theme.coloredText, '#f2e1ea')).toBeGreaterThanOrEqual(4.5)
    expect(
      contrast(deriveTheme('#0e7c3a', '#f4f4f4').coloredText, '#deebe6'),
    ).toBeGreaterThanOrEqual(4.5)
  })

  it('un chrome qui ne tient pas l’AA sur le fond de l’écran est assombri, à sa teinte', () => {
    const theme = deriveTheme('#d81b3f', '#f2c14e')
    expect(contrast(theme.chrome, '#eef1f4')).toBeLessThan(4.5)
    expect(theme.coloredText).not.toBe(theme.chrome)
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
