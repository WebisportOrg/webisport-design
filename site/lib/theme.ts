// Le Thème des exemples, partagé par la page et par ses cadres : un Thème de référence, nommé par son
// `id`, ou un Thème calculé dans la page, donné par ses valeurs. Sans module de Node : il se lit aussi
// dans le navigateur.
import { isHex } from '../../packages/design/src/theme/contrast.ts'
import type { ResolvedTheme } from '../../packages/design/src/theme/index.ts'

/** Où la page garde le Thème choisi, que chaque cadre relit à son ouverture. */
export const THEME_KEY = 'theme-des-exemples'
/** L'`id` de l'identité Webisport dans les vecteurs : le Thème par défaut. */
export const WEBISPORT = 'webisport'

/** `themeSeries2` : le rôle `theme-series-2`, tel que les jetons l'écrivent. */
export const roleOf = (field: string) => field.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase()

/** Les rôles de couleur d'un Thème résolu, dans son ordre ; ni les couleurs saisies, ni ses drapeaux. */
export const themeRoles = (theme: ResolvedTheme): [string, string][] =>
  Object.entries(theme).flatMap(([field, value]) =>
    isHex(value) && !/^color\d$/.test(field) ? [[roleOf(field), value]] : [],
  )

/** Les variables `--ws-*` d'un Thème résolu, telles que chaque Support les injecte. */
export const themeVariables = (theme: ResolvedTheme): Record<string, string> =>
  Object.fromEntries(themeRoles(theme).map(([role, value]) => [`--ws-${role}`, value]))

/** Un Thème calculé dans la page : le cadre le reçoit par message, jamais par une adresse. */
export interface ComputedTheme {
  variables: Record<string, string>
  /** Les deux couleurs saisies, dont l'Écusson fictif est peint. */
  colors: [string, string]
}
export type FrameTheme = string | ComputedTheme

/** La feuille qui pose un Thème de référence sur tout élément `[data-theme="<id>"]`. */
export const themeCss = (id: string, theme: ResolvedTheme) =>
  `[data-theme="${id}"] {\n${Object.entries(themeVariables(theme))
    .map(([variable, value]) => `  ${variable}: ${value};\n`)
    .join('')}}\n`
