// La règle de dérivation du Thème de Club (ADR 0004 et 0006, récits 18 à 27) : deux couleurs
// saisies entrent, un Thème résolu et ses avertissements sortent. Elle n'existe qu'ici, en
// TypeScript, et tourne dans le navigateur (le formulaire du Thème du tableau de bord) comme dans
// Node (la chaîne, `webisport-design deriver`) : aucun module de Node dans son graphe.
//
// La règle, dans l'ordre :
// 1. Attribution par luminance WCAG : la couleur la plus foncée fait le chrome, l'autre l'accent,
//    quel que soit l'ordre de saisie.
// 2. Repli : si la plus foncée ne tient pas l'encre claire du Socle à 4,5:1, le chrome prend le
//    neutre foncé du Socle, et celle des deux qui contraste le plus avec lui fait l'accent, posé en
//    aplat sur le chrome (onglet actif) ; à contraste égal, l'ordre des hex départage.
// 3. Chrome et accent restent exacts en aplat ; leur encre est celle des deux encres du Socle qui
//    contraste le plus, ou le noir ou le blanc purs si aucune n'atteint 4,5:1.
// 4. Le texte coloré dérive du chrome, jamais de l'accent : le chrome tel quel s'il tient 4,5:1 sur
//    chaque fond clair (`background`, `surface` et les trois lavis des Avis), sinon le ton HCT du
//    chrome descendu par demi-ton, à teinte et chroma HCT constants, jusqu'au premier hex émis qui
//    tient 4,5:1 sur chaque fond clair. Ce n'est pas le
//    `primary` de `SchemeFidelity` (ton 40 fixe), que le récit 22 nomme : le conseil du ticket #18
//    l'a écarté à l'unanimité (`constat.2`), parce qu'il assombrit un chrome déjà lisible ; l'écart
//    est soumis à Victor (#21, `docs/design-system/socle/README.md`).
// 5. Trois avertissements, qui ne bloquent jamais : couleur quasi grise ou blanche, deux couleurs à
//    moins de 3:1, teinte proche de l'erreur.
//
// Les seuils des avertissements ont été tranchés par le conseil du ticket #18, le repli de l'accent
// et la borne du « quasi blanc » (ton HCT seul, sans borne de chroma) par Victor (#21). Changer la
// règle, c'est changer `RULE_VERSION` : les Thèmes résolus d'une autre version sont à recalculer
// par `deriver`.
//
// Les versions :
// 1. La règle du ticket #17. Le conseil du ticket #18 en a porté l'écart « proche de l'erreur » de
//    15 à 20° et reformulé l'avertissement « moins de 3:1 », sans changer de version : ces deux
//    changements ne touchent que les avertissements, pas les rôles, et sont comptés dans la 2.
// 2. Au repli du chrome, l'accent est la couleur qui contraste le plus avec le chrome de repli, et
//    non plus la plus foncée des deux (#21) ; avec les deux changements du ticket #18.
// 3. Les fonds clairs du texte coloré comptent aussi les lavis `success-tint`, `warning-tint` et
//    `error-tint`, où se pose le Lien d'un Avis (#55) : un chrome proche de l'AA s'assombrit un peu
//    plus, et un Lien sur un lavis prend `colored-text` sans exception à `colored-text-role`.
import { argbFromHex, Hct, hexFromArgb } from '@material/material-color-utilities'
import { contrast, isHex, luminance } from './contrast.ts'

/** La version de la règle, portée par chaque Thème résolu (récit 24). */
export const RULE_VERSION = 3
/**
 * Les versions dont le contrôle serveur accepte un Thème résolu (ADR 0006), s'il tient aussi
 * chaque paire déclarée. Un Thème des versions 1 ou 2 tient les paires de `background` et
 * `surface`, pas forcément celles des lavis (#55) : il est recalculé par `deriver`, et le contrôle
 * refuse celui qui ne les tient pas.
 */
export const KNOWN_RULE_VERSIONS: readonly number[] = [1, 2, 3]

/** Le niveau visé pour chaque paire déclarée : l'AA, pour un texte courant (WCAG 1.4.3). */
export const AA = 4.5
/** En dessous de ce rapport entre les deux couleurs, elles se distinguent mal (avertissement). */
export const MIN_CONTRAST_BETWEEN = 3
/** Sous ce chroma HCT, une couleur est quasi grise (le chroma de Material pour ses neutres). */
export const NEAR_GRAY_CHROMA = 8
/**
 * À partir de ce ton HCT, une couleur est quasi blanche (moins de 1,3:1 contre le blanc), quel que
 * soit son chroma : pas de borne de chroma (tranché par Victor, #21).
 */
export const NEAR_WHITE_TONE = 90
/**
 * En deçà de cet écart de teinte HCT avec l'erreur du Socle, une couleur s'y confond. Porté de 15 à
 * 20° par le conseil du ticket #18, avec l'erreur `#ad2762` (0°).
 */
export const NEAR_ERROR_HUE = 20

/** Les valeurs du Socle que la règle lit, générées depuis `tokens/` dans `socle.g.ts`. */
export interface Socle {
  inkLight: string
  inkDark: string
  /** Le neutre foncé du Socle, chrome de repli (ADR 0004). */
  fallbackChrome: string
  /** La couleur d'erreur du Socle, dont un Club doit s'écarter (ADR 0002). */
  error: string
  /** Les fonds clairs où le texte coloré doit tenir l'AA : `background`, `surface` et les lavis. */
  coloredTextBackgrounds: readonly string[]
}

export type ThemeWarningCode = 'near-gray-or-white' | 'low-contrast-between' | 'near-error-hue'

/** Un avertissement à la saisie : il prévient le Club sans jamais bloquer (ADR 0004). */
export interface ThemeWarning {
  code: ThemeWarningCode
  /** Les couleurs saisies en cause. */
  colors: string[]
  /** Le message montré dans le formulaire du Thème, en français. */
  message: string
}

/**
 * Le Thème résolu (spec #15) : un objet JSON enregistré dans `parametres-club` à côté des deux
 * couleurs, et la seule chose que les Supports d'un Club lisent.
 */
export interface ResolvedTheme {
  /** La version de la règle qui l'a calculé. */
  version: number
  /** La « Couleur principale » saisie, en `#rrggbb` minuscule. Elle ne décide d'aucun rôle. */
  color1: string
  /** La « Couleur secondaire » saisie. */
  color2: string
  chrome: string
  onChrome: string
  accent: string
  onAccent: string
  /** Le texte coloré, dérivé du chrome et tenu à l'AA sur les fonds clairs et les lavis des Avis. */
  coloredText: string
  /** Le chrome a pris le neutre foncé du Socle. */
  chromeIsFallback: boolean
  /** L'accent est quasi blanc : le filet des E-mails passe au chrome seul (ADR 0010). */
  accentNearWhite: boolean
  warnings: ThemeWarning[]
}

/**
 * Une paire déclarée du Thème résolu : `foreground` est un rôle ; `background` est un rôle, ou un
 * fond du Socle en `#rrggbb`. Le contrôle serveur du plugin vérifie chacune avant d'enregistrer.
 */
export interface DeclaredPair {
  foreground: 'onChrome' | 'onAccent' | 'coloredText'
  background: 'chrome' | 'accent' | string
  min: number
}

/** Les paires que tout Thème résolu tient à l'AA, sur les fonds du Socle donnés. */
export function declaredPairs(socle: Socle): DeclaredPair[] {
  return [
    { foreground: 'onChrome', background: 'chrome', min: AA },
    { foreground: 'onAccent', background: 'accent', min: AA },
    ...socle.coloredTextBackgrounds.map((background) => ({
      foreground: 'coloredText' as const,
      background,
      min: AA,
    })),
  ]
}

const hct = (hex: string) => Hct.fromInt(argbFromHex(hex))
const toHex = (argb: number) => hexFromArgb(argb).toLowerCase()

function normalize(value: string, label: string): string {
  if (!isHex(value))
    throw new TypeError(`${label} illisible : « ${String(value)} », attendu #rrggbb`)
  return value.toLowerCase()
}

/** L'encre d'un aplat : celle du Socle qui contraste le plus, ou le noir ou le blanc purs. */
function inkOn(background: string, socle: Socle): string {
  const best = (inks: string[]) =>
    inks.reduce((a, b) => (contrast(b, background) > contrast(a, background) ? b : a))
  const ink = best([socle.inkLight, socle.inkDark])
  return contrast(ink, background) >= AA ? ink : best(['#ffffff', '#000000'])
}

/**
 * Le texte coloré, dérivé du chrome : le chrome s'il tient l'AA, sinon son ton HCT descendu par
 * demi-ton, à teinte et chroma constants, jusqu'à l'AA (pas `SchemeFidelity`, voir l'en-tête).
 */
function coloredTextFrom(chrome: string, socle: Socle): string {
  const holds = (hex: string) =>
    socle.coloredTextBackgrounds.every((background) => contrast(hex, background) >= AA)
  if (holds(chrome)) return chrome
  const { hue, chroma, tone } = hct(chrome)
  for (let t = Math.floor(tone * 2) / 2; t >= 0; t -= 0.5) {
    const hex = toHex(Hct.from(hue, chroma, t).toInt())
    if (holds(hex)) return hex
  }
  return '#000000'
}

const nearWhite = (hex: string) => hct(hex).tone >= NEAR_WHITE_TONE
const nearGray = (hex: string) => hct(hex).chroma < NEAR_GRAY_CHROMA

function hueDistance(a: number, b: number): number {
  const d = Math.abs(a - b) % 360
  return d > 180 ? 360 - d : d
}

function warningsFor(color1: string, color2: string, socle: Socle): ThemeWarning[] {
  const warnings: ThemeWarning[] = []
  const inputs = color1 === color2 ? [color1] : [color1, color2]
  for (const color of inputs) {
    if (nearGray(color) || nearWhite(color))
      warnings.push({
        code: 'near-gray-or-white',
        colors: [color],
        message: `La couleur ${color} est presque grise ou blanche : elle porte peu l’identité du Club et se voit mal sur un fond clair.`,
      })
  }
  if (contrast(color1, color2) < MIN_CONTRAST_BETWEEN)
    warnings.push({
      code: 'low-contrast-between',
      colors: [color1, color2],
      message: `Les deux couleurs ont une luminosité proche (${contrast(color1, color2).toFixed(2).replace('.', ',')}:1, moins de 3:1) : un texte de l’une ne se pose jamais sur l’autre ; l’accent se pose sur le chrome en aplat, avec son encre.`,
    })
  const errorHue = hct(socle.error).hue
  for (const color of inputs) {
    if (!nearGray(color) && hueDistance(hct(color).hue, errorHue) < NEAR_ERROR_HUE)
      warnings.push({
        code: 'near-error-hue',
        colors: [color],
        message: `La couleur ${color} a une teinte proche de celle des erreurs : une erreur porte toujours une icône et un texte, jamais la couleur seule.`,
      })
  }
  return warnings
}

/**
 * La règle, sur les valeurs du Socle données. La chaîne l'appelle avec celles qu'elle lit dans
 * `tokens/` ; tout autre appelant passe par `deriveTheme`.
 */
export function deriveThemeWith(socle: Socle, color1: string, color2: string): ResolvedTheme {
  const c1 = normalize(color1, 'Couleur principale')
  const c2 = normalize(color2, 'Couleur secondaire')
  // Attribution par luminance ; à luminance égale, l'ordre des hex départage, jamais la saisie.
  const [dark, light] = [c1, c2].sort(
    (a, b) => luminance(a) - luminance(b) || a.localeCompare(b),
  ) as [string, string]
  const chromeIsFallback = contrast(dark, socle.inkLight) < AA
  const chrome = chromeIsFallback ? socle.fallbackChrome : dark
  // Au repli, l'accent se pose en aplat sur le chrome de repli : celle qui en contraste le plus ;
  // à contraste égal, la première par luminance puis par hex, jamais par saisie.
  const accent = chromeIsFallback
    ? contrast(light, chrome) > contrast(dark, chrome)
      ? light
      : dark
    : light
  return {
    version: RULE_VERSION,
    color1: c1,
    color2: c2,
    chrome,
    onChrome: inkOn(chrome, socle),
    accent,
    onAccent: inkOn(accent, socle),
    coloredText: coloredTextFrom(chrome, socle),
    chromeIsFallback,
    accentNearWhite: nearWhite(accent),
    warnings: warningsFor(c1, c2, socle),
  }
}
