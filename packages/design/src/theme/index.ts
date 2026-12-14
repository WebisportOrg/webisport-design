// `@webisport/design/theme` : la seule fonction publique de la règle de dérivation (récit 18).
// En ESM, sans module de Node : le formulaire du Thème du tableau de bord l'importe dans le
// navigateur, `webisport-design deriver` dans Node (récit 25).
import { deriveThemeWith, type ResolvedTheme } from './derive-theme.ts'
import { SOCLE } from './socle.g.ts'

export type { ResolvedTheme, ThemeWarning, ThemeWarningCode } from './derive-theme.ts'

/**
 * Le Thème résolu d'un Club depuis ses deux couleurs saisies (`#rrggbb`), avertissements compris.
 * L'ordre de saisie ne décide d'aucun rôle. Lève une `TypeError` sur une couleur illisible.
 */
export function deriveTheme(color1: string, color2: string): ResolvedTheme {
  return deriveThemeWith(SOCLE, color1, color2)
}
