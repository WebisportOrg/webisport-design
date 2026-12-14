// Les constantes Dart du paquet `webisport_design` (ADR 0006, récits 12 et 17). Katalyx n'a aucun
// émetteur Dart : celui-ci est neuf. Deux fichiers :
// - `tokens.g.dart` : `WsTokens`, les rôles de la Gamme Outils (les apps Flutter en sont), et
//   `WsWebisportTheme`, les rôles de marque de l'identité Webisport (le contexte `webisport` du
//   modifier `club`). Le `ThemeData` du ticket #17 les lit ; un Club fournit les siens par son
//   Thème résolu, jamais par ce fichier ;
// - `museum_decor.g.dart` : `WsMuseumDecor`, le Décor du Musée, sous un nom qui l'isole. C'est sa
//   seule sortie : il n'existe pas sur le web.
// Toutes les couleurs sortent en `Color(0xFFRRGGBB)`, depuis le hex `srgb` de la source.
import { estDecor, estRole, type Jeton, jetonsDe, type Source } from './lire.ts'

const ENTETE =
  '// Généré par `pnpm design:tokens` depuis tokens/ (ADR 0006) : ne pas modifier à la main.'

interface Mesure {
  value: number
  unit: string
}

/** `colored-text` → `coloredText`, `museum.oak-dark` → `oakDark` (le dernier segment). */
const camel = (nom: string) =>
  (nom.split('.').at(-1) ?? nom).replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase())

const couleur = (v: unknown) => `Color(0xFF${(v as { hex: string }).hex.slice(1).toUpperCase()})`
const nombre = (n: number) => String(n)

/** La déclaration Dart d'un jeton, ou `undefined` s'il n'a pas d'équivalent. */
function constante(j: Jeton): string | undefined {
  const v = j.valeur
  const nom = camel(j.nom)
  switch (j.type) {
    case 'color':
      return `static const Color ${nom} = ${couleur(v)};`
    case 'dimension':
      return `static const double ${nom} = ${nombre((v as Mesure).value)};`
    case 'number':
      return `static const double ${nom} = ${nombre(v as number)};`
    case 'fontWeight':
      return `static const FontWeight ${nom} = FontWeight.w${v};`
    case 'fontFamily':
      return `static const String ${nom} = '${(v as string[])[0]}';`
    case 'duration': {
      const m = v as Mesure
      const ms = m.unit === 's' ? m.value * 1000 : m.value
      return `static const Duration ${nom} = Duration(milliseconds: ${ms});`
    }
    case 'cubicBezier':
      return `static const Cubic ${nom} = Cubic(${(v as number[]).join(', ')});`
    case 'shadow': {
      const o = (Array.isArray(v) ? v[0] : v) as {
        color: unknown
        offsetX: Mesure
        offsetY: Mesure
        blur: Mesure
        spread: Mesure
      }
      return `static const BoxShadow ${nom} = BoxShadow(color: ${couleur(o.color)}, offset: Offset(${o.offsetX.value}, ${o.offsetY.value}), blurRadius: ${o.blur.value}, spreadRadius: ${o.spread.value});`
    }
    default:
      return undefined
  }
}

function classe(nom: string, doc: string, jetons: Jeton[]): string {
  const lignes = jetons.flatMap((j) => {
    const c = constante(j)
    return c ? [`  /// ${j.description ?? j.nom}`, `  ${c}`] : []
  })
  return [`/// ${doc}`, `abstract final class ${nom} {`, ...lignes, '}'].join('\n')
}

/** Les noms des rôles fournis par le modifier `club` : ils ne sont pas des rôles de la Gamme. */
function rolesDuClub(source: Source): Set<string> {
  const fichiers = [...source.contextes]
    .filter(([cle]) => cle.startsWith('club.'))
    .flatMap(([, f]) => f)
  return new Set(fichiers.flatMap((f) => jetonsDe(source.fichiers.get(f))))
}

export function tokensDart(source: Source): string {
  const jetons = [...source.appliquer({ gamme: 'outils', club: 'webisport' }).values()]
  const club = rolesDuClub(source)
  const roles = jetons.filter((j) => estRole(j.nom) && !club.has(j.nom))
  const marque = jetons.filter((j) => club.has(j.nom))
  return [
    ENTETE,
    "import 'package:flutter/animation.dart';",
    "import 'package:flutter/painting.dart';",
    '',
    classe('WsTokens', 'Les rôles de la Gamme Outils, communs à toutes les identités.', roles),
    '',
    classe(
      'WsWebisportTheme',
      "Les rôles de marque de l'identité Webisport. Un Club emploie son Thème résolu, jamais ceux-ci.",
      marque,
    ),
    '',
  ].join('\n')
}

export function decorDart(source: Source): string {
  const jetons = [...source.appliquer({ gamme: 'outils', club: 'webisport' }).values()]
  return [
    ENTETE,
    '// Le Décor du Musée (ADR 0005, récit 17) : seulement dans la visite spatiale peinte.',
    "import 'package:flutter/painting.dart';",
    '',
    classe(
      'WsMuseumDecor',
      'Les matières de la visite spatiale du Musée, hors des rôles de la Gamme Outils.',
      jetons.filter((j) => estDecor(j.nom)),
    ),
    '',
  ].join('\n')
}
