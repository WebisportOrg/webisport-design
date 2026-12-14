// La table des valeurs des E-mails du club (ADR 0006, 0010, récits 12 et 94), lue dans le Socle et
// écrite en JSON dans le paquet (`email/valeurs.json`). Un e-mail n'a pas de variables CSS : le
// gabarit PHP du plugin inline ces hex et ceux du Thème résolu ; `webisport-design sync` fera de
// cette table un tableau PHP (ticket #20). Les couleurs du Club n'y sont pas : le gabarit les lit
// dans le Thème résolu à l'envoi. Repris de Katalyx (`chaine/email.ts`), en JSON et sans gabarit.
import { contraste } from './contrast.ts'
import { couleurCss } from './controles.ts'
import type { Jeton, Source } from './lire.ts'
import { ENTETE, valeurCss } from './sorties.ts'

/** Ce que le gabarit emploie, et le jeton du Socle qui en donne la valeur. */
export const JETONS_DE_L_EMAIL = {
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

type Cle = keyof typeof JETONS_DE_L_EMAIL

/** Les paires de texte de l'e-mail, tenues à 4,5:1 sur les hex de la table (ADR 0009). */
const PAIRES: [Cle, Cle][] = [
  ['ink', 'paper'],
  ['textMuted', 'paper'],
  ['ink', 'footerBackground'],
  ['textMuted', 'footerBackground'],
]

/** La valeur d'un jeton telle que l'écrit un e-mail : hex, nombre de px, ou pile de polices. */
function valeurEmail(j: Jeton): string | number {
  if (j.type === 'color') return couleurCss(j.valeur as { hex: string })
  if (j.type === 'dimension') return (j.valeur as { value: number }).value
  if (j.type === 'fontWeight') return j.valeur as number
  return valeurCss(j) ?? ''
}

export function valeursEmail(source: Source, version: string): { fautes: string[]; json: string } {
  // Le Socle est le même dans les deux Gammes.
  const jetons = source.appliquer({ gamme: 'outils', club: 'webisport' })
  const fautes: string[] = []
  const values: Record<string, string | number> = {}
  for (const [cle, nom] of Object.entries(JETONS_DE_L_EMAIL)) {
    const j = jetons.get(nom)
    if (!j) fautes.push(`e-mail : ${nom} absent, le gabarit l’emploie (${cle})`)
    else values[cle] = valeurEmail(j)
  }
  for (const [texte, fond] of PAIRES) {
    const ratio = contraste(String(values[texte]), String(values[fond]))
    if (ratio < 4.5)
      fautes.push(
        `e-mail : ${texte} sur ${fond} : ${ratio.toFixed(2)}:1 sous 4,5:1 (contrast-pairs)`,
      )
  }
  const json = `${JSON.stringify({ $comment: ENTETE, version, tokens: JETONS_DE_L_EMAIL, values }, null, 2)}\n`
  return { fautes, json }
}
