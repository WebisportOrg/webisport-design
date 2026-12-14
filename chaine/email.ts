// La table des valeurs des E-mails du club (ADR 0006, 0010, récits 12 et 94), lue dans le Socle et
// écrite en JSON dans le paquet (`email/valeurs.json`). Un e-mail n'a pas de variables CSS : le
// gabarit PHP du plugin inline ces hex et ceux du Thème résolu ; `webisport-design sync` fera de
// cette table un tableau PHP (ticket #20). Les couleurs du Club n'y sont pas : le gabarit les lit
// dans le Thème résolu à l'envoi. Repris de Katalyx (`chaine/email.ts`), en JSON et sans gabarit.
import { contrastOf } from './contrast.ts'
import { cssColor } from './controles.ts'
import type { Source, Token } from './lire.ts'
import { cssValue, HEADER } from './sorties.ts'

/** Ce que le gabarit emploie, et le jeton du Socle qui en donne la valeur. */
export const EMAIL_TOKENS = {
  paper: 'color.ink.light',
  ink: 'color.ink.dark',
  textMuted: 'color.neutral.600',
  line: 'color.neutral.200',
  footerBackground: 'color.neutral.50',
  font: 'font.system',
  column: 'dimension.email-column',
  rule: 'dimension.email-rule',
  radius: 'dimension.radius-4',
  fontSize: 'dimension.font-size-text-16',
  lineHeight: 'dimension.line-height-24',
  fontSizeFooter: 'dimension.font-size-text-12',
  fontWeightButton: 'font-weight.bold',
  padding: 'dimension.space-32',
  gap: 'dimension.space-24',
  buttonPaddingY: 'dimension.space-12',
  buttonPaddingX: 'dimension.space-24',
} as const

type Key = keyof typeof EMAIL_TOKENS

/** Les paires de texte de l'e-mail, tenues à 4,5:1 sur les hex de la table (ADR 0009). */
const PAIRS: [Key, Key][] = [
  ['ink', 'paper'],
  ['textMuted', 'paper'],
  ['ink', 'footerBackground'],
  ['textMuted', 'footerBackground'],
]

/** La valeur d'un jeton telle que l'écrit un e-mail : hex, nombre de px, ou pile de polices. */
function emailValue(j: Token): string | number {
  if (j.type === 'color') return cssColor(j.valeur)
  if (j.type === 'dimension') return j.valeur.value
  if (j.type === 'fontWeight') return j.valeur
  return cssValue(j)
}

export function emailValues(source: Source, version: string): { fautes: string[]; json: string } {
  // Le Socle est le même dans les deux Gammes.
  const tokens = source.appliquer({ gamme: 'outils', club: 'webisport' })
  const faults: string[] = []
  const values: Record<string, string | number> = {}
  for (const [key, name] of Object.entries(EMAIL_TOKENS)) {
    const j = tokens.get(name)
    if (!j) faults.push(`e-mail : ${name} absent, le gabarit l’emploie (${key})`)
    else values[key] = emailValue(j)
  }
  for (const [text, backdrop] of PAIRS) {
    const ratio = contrastOf(String(values[text]), String(values[backdrop]))
    if (ratio < 4.5)
      faults.push(
        `e-mail : ${text} sur ${backdrop} : ${ratio.toFixed(2)}:1 sous 4,5:1 (contrast-pairs)`,
      )
  }
  const json = `${JSON.stringify({ $comment: HEADER, version, tokens: EMAIL_TOKENS, values }, null, 2)}\n`
  return { fautes: faults, json }
}
