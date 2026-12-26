// Les constantes Dart du paquet `webisport_design` (ADR 0006, récits 12 et 17). Katalyx n'a aucun
// émetteur Dart : celui-ci est neuf. Trois fichiers :
// - `tokens.g.dart` : `WsTokens`, les rôles de la Gamme Outils (les apps Flutter en sont), et
//   `WsWebisportTheme`, les rôles de marque de l'identité Webisport (le contexte `webisport` du
//   modifier `club`). Le `ThemeData` du ticket #17 les lit ; un Club fournit les siens par son
//   Thème résolu, jamais par ce fichier ;
// - `museum_decor.g.dart` : `WsMuseumDecor`, le Décor du Musée, sous un nom qui l'isole. C'est sa
//   seule sortie : il n'existe pas sur le web ;
// - `glyphs.g.dart` : `WsGlyphs`, les chemins des glyphes métier livrés dans `icones/`.
// Toutes les couleurs sortent en `Color(0xAARRGGBB)`, depuis le hex `srgb` de la source et son
// alpha : `FF` pour une couleur opaque, l'alpha arrondi sur 255 pour un calque translucide (le voile,
// le relief doux).
import {
  isDecor,
  isRole,
  type ShadowLayer,
  type Source,
  type Token,
  tokensOf,
  unhandledType,
} from './lire.ts'

/** Le nom du paquet Dart, préfixe de ses polices et de ses assets dans une app. */
const DART_PACKAGE_NAME = 'webisport_design'

const HEADER =
  '// Généré par `pnpm design:tokens` depuis tokens/ (ADR 0006) : ne pas modifier à la main.'

/** `colored-text` → `coloredText`, `museum.oak-dark` → `oakDark` (le dernier segment). */
const camel = (name: string) =>
  (name.split('.').at(-1) ?? name).replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase())

const color = ({ hex, alpha = 1 }: { hex: string; alpha?: number }) => {
  const a = Math.round(alpha * 255)
    .toString(16)
    .padStart(2, '0')
  return `Color(0x${`${a}${hex.slice(1)}`.toUpperCase()})`
}
const numberText = (n: number) => String(n)
const boxShadow = (o: ShadowLayer) =>
  `BoxShadow(color: ${color(o.color)}, offset: Offset(${o.offsetX.value}, ${o.offsetY.value}), blurRadius: ${o.blur.value}, spreadRadius: ${o.spread.value})`

/** La déclaration Dart d'un jeton, ou `undefined` s'il n'a pas d'équivalent. */
function constant(j: Token): string | undefined {
  const name = camel(j.nom)
  switch (j.type) {
    case 'color':
      return `static const Color ${name} = ${color(j.valeur)};`
    case 'dimension':
      return `static const double ${name} = ${numberText(j.valeur.value)};`
    case 'number':
      return `static const double ${name} = ${numberText(j.valeur)};`
    case 'fontWeight':
      return `static const FontWeight ${name} = FontWeight.w${j.valeur};`
    case 'fontFamily':
      // Flutter enregistre la police d'un paquet sous ce préfixe chez qui l'emploie : un nom nu ne
      // trouve rien, sans erreur (#99).
      return `static const String ${name} = 'packages/${DART_PACKAGE_NAME}/${j.valeur[0]}';`
    case 'duration': {
      const m = j.valeur
      const ms = m.unit === 's' ? m.value * 1000 : m.value
      return `static const Duration ${name} = Duration(milliseconds: ${ms});`
    }
    case 'cubicBezier':
      return `static const Cubic ${name} = Cubic(${j.valeur.join(', ')});`
    case 'shadow': {
      const layers = Array.isArray(j.valeur) ? j.valeur : [j.valeur]
      // Une ombre vide n'a pas d'équivalent en Dart.
      if (layers.length === 0) return undefined
      // Plusieurs couches font une liste, que `BoxDecoration.boxShadow` prend telle quelle.
      return layers.length === 1
        ? `static const BoxShadow ${name} = ${layers.map(boxShadow).join('')};`
        : `static const List<BoxShadow> ${name} = [${layers.map(boxShadow).join(', ')}];`
    }
    default:
      return unhandledType(j)
  }
}

function className(name: string, doc: string, tokens: Token[]): string {
  const lines = tokens.flatMap((j) => {
    const c = constant(j)
    return c ? [`  /// ${j.description ?? j.nom}`, `  ${c}`] : []
  })
  return [`/// ${doc}`, `abstract final class ${name} {`, ...lines, '}'].join('\n')
}

/** Les noms des rôles fournis par le modifier `club` : ils ne sont pas des rôles de la Gamme. */
function clubRoles(source: Source): Set<string> {
  const files = [...source.contextes]
    .filter(([key]) => key.startsWith('club.'))
    .flatMap(([, f]) => f)
  return new Set(files.flatMap((f) => tokensOf(source.fichiers.get(f))))
}

export function tokensDart(source: Source): string {
  const tokens = [...source.appliquer({ gamme: 'outils', club: 'webisport' }).values()]
  const club = clubRoles(source)
  const roles = tokens.filter((j) => isRole(j.nom) && !club.has(j.nom))
  const mark = tokens.filter((j) => club.has(j.nom))
  return [
    HEADER,
    "import 'package:flutter/animation.dart';",
    "import 'package:flutter/painting.dart';",
    '',
    className('WsTokens', 'Les rôles de la Gamme Outils, communs à toutes les identités.', roles),
    '',
    className(
      'WsWebisportTheme',
      "Les rôles de marque de l'identité Webisport. Un Club emploie son Thème résolu, jamais ceux-ci.",
      mark,
    ),
    '',
  ].join('\n')
}

export function decorDart(source: Source): string {
  const tokens = [...source.appliquer({ gamme: 'outils', club: 'webisport' }).values()]
  return [
    HEADER,
    '// Le Décor du Musée (ADR 0005, récit 17) : seulement dans la visite spatiale peinte.',
    "import 'package:flutter/painting.dart';",
    '',
    className(
      'WsMuseumDecor',
      'Les matières de la visite spatiale du Musée, hors des rôles de la Gamme Outils.',
      tokens.filter((j) => isDecor(j.nom)),
    ),
    '',
  ].join('\n')
}

/** Les glyphes métier du paquet Dart : un chemin d'asset par tracé, `-plein` devenant `Filled`. */
export function glyphsDart(files: string[]): string {
  const lines = files.map((file) => {
    const name = file.replace(/\.svg$/, '')
    const filled = name.endsWith('-plein')
    const base = camel(name.replace(/-plein$/, ''))
    return `  static const String ${base}${filled ? 'Filled' : ''} = 'packages/${DART_PACKAGE_NAME}/icones/${file}';`
  })
  return [
    HEADER.replace('tokens/', 'assets/icones/'),
    '/// Les glyphes métier, sur la grille de Material Symbols Rounded : au contour, et en plein pour',
    "/// l'état actif. Des chemins d'asset SVG, à donner tels quels à `SvgPicture.asset`.",
    'abstract final class WsGlyphs {',
    ...lines,
    '}',
    '',
  ].join('\n')
}
