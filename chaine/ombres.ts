// La règle ast-grep `gradient-or-glow` (Floor ; ADR 0001, 0008 et 0016), écrite ici pour qu'une
// longueur, un flou ou la couleur d'un sujet ne se reconnaissent que d'une façon dans tous les
// langages : une expression régulière ne sait pas en citer une autre, et le YAML non plus.
//
// Ce qu'elle refuse d'une ombre, à n'importe quelle couche :
// - un flou écrit à la main, en dur, en `calc()` ou en cran d'espacement ;
// - une ombre dure à une couleur qui dit quelque chose : un sujet, un classement ou le Club.
// Ce qu'elle laisse passer : le relief doux et l'ombre dure par leur jeton, l'ombre dure en
// `shadow-color` (`hard-shadow-misused` la juge à la relecture), un anneau (un étalement sans
// décalage ni flou) et un filet intérieur (`inset`, sans flou), quelle que soit leur couleur.
import { q } from './garde-fous.ts'

/** Une longueur CSS. */
const LENGTH = String.raw`(?:-?[\d.]+[a-z]*|var\(--ws-space-\d+\)|calc\([^()]*\))`
/** Une longueur qui n'est pas nulle : le décalage qui fait d'une couche une ombre. */
const OFFSET = String.raw`(?:-?(?:0*[1-9][\d.]*|0?\.\d*[1-9]\d*)[a-z]*|var\(--ws-space-\d+\)|calc\([^()]*\))`
/** Le début d'un flou qui n'est pas nul. */
const BLUR = String.raw`(?:0*[1-9]|0?\.\d*[1-9]|var\(--ws-space-|calc\()`
/** Un rôle dont la couleur dit quelque chose, en CSS. */
const ROLE = String.raw`(?:(?:success|warning|error|upcoming|online)(?:-tint|-solid)?|tag-[a-z-]+|theme-[a-z0-9-]+|chrome|accent|colored-text)`
/** Le même, en Dart. */
const DART_ROLE =
  '(?:(?:success|warning|error|upcoming|online)(?:Tint|Solid)?|tag[A-Z][A-Za-z]*|theme(?:Tint|Mark|Series)[A-Za-z0-9]*|chrome|accent|coloredText)'
const ROLE_COLOR = String.raw`var\(--(?:ws|color)-${ROLE}\)`
/** Un mot ou une couleur en tête d'une couche, comme `inset`. */
const WORD = String.raw`(?:\b[a-zA-Z][\w-]*|#[0-9a-fA-F]+)`

/** Une couche floue, ses valeurs séparées par `space`. */
const blurred = (space: string) => `${LENGTH}${space}${LENGTH}${space}${BLUR}`

/** Une couche décalée à la couleur d'un sujet, sa couleur en tête ou en fin. */
function colored(space: string): string {
  const offset = `(?:${OFFSET}${space}${LENGTH}|${LENGTH}${space}${OFFSET})(?:${space}${LENGTH}){0,2}`
  return `(?:${ROLE_COLOR}${space}${offset}|${offset}${space}${ROLE_COLOR})`
}

/** Une propriété d'ombre écrite en CSS : `box-shadow`, `text-shadow` ou une variable maison. */
const CSS_PROPERTY = String.raw`shadow[\w-]*\s*:`
const CSS_BLURRED = String.raw`${CSS_PROPERTY}(?:[^;]*?(?:[,)]|${WORD}\s+))?\s*${blurred(String.raw`\s+`)}`
const CSS_COLORED = String.raw`${CSS_PROPERTY}(?:[^;]*,)?\s*${colored(String.raw`\s+`)}\s*(?:[,;!]|$)`
const GRADIENT = String.raw`(?:linear|radial|conic)-gradient\(`
const FILTER = String.raw`\b(?:backdrop-)?filter\s*:[^;]*\bblur\(`

/** Le début d'une classe Tailwind, ses variantes comprises (`hover:`, `md:`). */
const CLASS = String.raw`(?:^|\s)(?:[\w-]+:)*`
/** Une classe arbitraire d'ombre : `shadow-[…]` ou `[box-shadow:…]`, ses espaces en « _ ». */
const ARBITRARY_SHADOW = String.raw`${CLASS}\[?(?:[\w-]+-)?shadow(?:-\[|:)`

const regexes = (list: string[]) => list.map((r) => `    - regex: ${q(r)}\n`).join('')

const document = (language: string, remedy: string, rule: string) =>
  `id: gradient-or-glow/${language}
language: ${language}
severity: error
message: ${q(`gradient-or-glow : dégradé, flou, ombre floue écrite à la main ou ombre colorée ; un aplat de rôle, et le relief doux par ${remedy} seulement, voir doc/socle/regles.md`)}
rule:
${rule}`

const WIDGETS = '^(LinearGradient|RadialGradient|SweepGradient|BackdropFilter)$'
const SHADOW_NAME = '^(?:Box)?Shadow$'

const DART = `  any:
    - kind: identifier
      regex: ${q(WIDGETS)}
    - kind: type_identifier
      regex: ${q(WIDGETS)}
    - kind: named_argument
      regex: ${q(String.raw`^(blurRadius|sigmaX|sigmaY)\s*:`)}
      not: { regex: ${q(String.raw`:\s*0(?:\.0*)?$`)} }
    - kind: member_expression
      regex: ${q(String.raw`^ImageFilter\.blur$`)}
    # Une ombre décalée à la couleur d'un sujet.
    - kind: named_argument
      regex: ${q(String.raw`^color\s*:[\s\S]*\.${DART_ROLE}\b`)}
      inside:
        kind: arguments
        has:
          kind: named_argument
          regex: ${q(String.raw`^offset\s*:`)}
          not: { regex: ${q(String.raw`Offset\.zero|Offset\(\s*0(?:\.0*)?\s*,\s*0(?:\.0*)?\s*,?\s*\)`)} }
        inside:
          any:
            - { kind: call_expression, has: { field: function, regex: ${q(SHADOW_NAME)} } }
            - { kind: const_object_expression, has: { kind: type, regex: ${q(SHADOW_NAME)} } }
`

const CSS = `  any:
    - kind: call_expression
      has: { kind: function_name, regex: ${q('gradient$|^(blur|drop-shadow)$')} }
    - kind: declaration
      any:
${regexes([String.raw`^[\w-]*${CSS_BLURRED}`, String.raw`^[\w-]*${CSS_COLORED}`])
  .replace(/^/gm, '    ')
  .trimEnd()}
`

const INLINE = regexes([GRADIENT, CSS_BLURRED, CSS_COLORED, FILTER])

const TSX = `  kind: string_fragment
  any:
${regexes([
  GRADIENT,
  FILTER,
  `${CLASS}(?:bg-gradient-|bg-linear-|bg-radial|bg-conic)`,
  String.raw`${CLASS}(?:backdrop-)?blur(?:-[a-z0-9]+|-\[[^\]\s]*\]|-\([^)\s]*\))?(?:\s|$)`,
  String.raw`${CLASS}(?:drop-shadow|text-shadow)(?:-[a-z0-9]+)?(?:\s|$)`,
  String.raw`${CLASS}shadow(?:-(?:2xs|xs|sm|md|lg|xl|2xl|inner))?(?:\s|$)`,
])}    # La couleur d'un sujet donnée à une ombre par une classe.
${regexes([
  String.raw`${CLASS}(?:drop-|text-)?shadow-(?:${ROLE}|\[(?:color:)?${ROLE_COLOR}\]|\((?:color:)?--(?:ws|color)-${ROLE}\))(?:/\S+)?(?:\s|$)`,
])}    # Une ombre écrite dans une classe arbitraire de Tailwind, ses espaces en « _ ».
${regexes([
  String.raw`${ARBITRARY_SHADOW}(?:inset_|[^\]\s]*?[,)]_?)?${blurred('_')}`,
  String.raw`${ARBITRARY_SHADOW}(?:[^\]\s]*,_?)?${colored('_')}(?:[,\]])`,
])}    # Une ombre écrite en CSS dans une chaîne, puis dans une propriété ou une constante d'ombre.
${regexes([CSS_BLURRED, CSS_COLORED])}    - any:
${regexes([
  String.raw`(?:^|[,)]|${WORD}\s+)\s*${blurred(String.raw`\s+`)}`,
  String.raw`(?:^|,)\s*${colored(String.raw`\s+`)}\s*(?:,|$)`,
])
  .replace(/^/gm, '    ')
  .trimEnd()}
      inside:
        any: [{ kind: string }, { kind: template_string }]
        inside:
          any:
            - { kind: pair, has: { field: key, regex: '(?i)shadow' } }
            - { kind: variable_declarator, has: { field: name, regex: '(?i)shadow' } }
${regexes([String.raw`(?:^|,\s*|inset\s+)-?[\d.]+px\s+-?[\d.]+px\s+(?:[1-9]|0?\.\d*[1-9])[\d.]*px`])}`

/** La règle `gradient-or-glow`, un document par langage. */
export function gradientOrGlowRule(): string {
  const documents = [
    document('dart', 'WsTokens.shadowSoft', DART),
    document('php', 'var(--ws-shadow-soft)', `  kind: string_content\n  any:\n${INLINE}`),
    `# Le HTML d'un fichier PHP écrit hors des balises \`<?php ?>\` : ses attributs \`style\`.\n${document(
      'html',
      'var(--ws-shadow-soft)',
      `  kind: attribute_value\n  any:\n${INLINE}  inside: { kind: quoted_attribute_value, inside: { kind: attribute, has: { kind: attribute_name, regex: '^(?i)style$' } } }\n`,
    )}`,
    document('css', 'var(--ws-shadow-soft)', CSS),
    document('tsx', 'la classe shadow-soft ou var(--ws-shadow-soft)', TSX),
  ]
  return `# Généré par \`pnpm design:tokens\` depuis chaine/ombres.ts : ne pas modifier à la main.
# gradient-or-glow (Floor) : ni dégradé, ni halo, ni flou, ni ombre colorée (ADR 0001, 0008, 0016).
# Le relief doux passe par son jeton seulement. L'ombre dure du Socle, un anneau et un filet
# intérieur passent ici.
${documents.join('---\n')}`
}
