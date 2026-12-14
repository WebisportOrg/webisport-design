// Les contrôles de la source des jetons (ADR 0006, récits 9 à 11) : nommage, `$description`,
// `usage` / `avoid`, couleurs en hex `srgb`, valeurs à arbitrer avec leur provenance, Décor isolé,
// paires de contraste WCAG calculées sur les hex émis. Si l'un échoue, `pnpm design:tokens`
// n'écrit rien. Copié de Katalyx (`chaine/controles.ts`, v0.2.1) puis adapté : pas de sombre ;
// le contrôle « ni noir ni blanc purs » n'est pas repris : le conseil du ticket #18 a gardé le blanc
// pur de l'ADR 0002 en encre claire.
import { contrastOf } from './contrast.ts'
import {
  type Club,
  EXTENSION,
  isDecor,
  isRole,
  type Permutation,
  RANGES,
  type Source,
  TOKEN_TYPES,
  type Token,
} from './lire.ts'

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/
/** Les mots d'état : un rôle ne porte pas d'état, le survol se construit dans le Composant. */
const STATE = /(^|-)(hover|pressed|active|focused|disabled)(-|$)/
const TO_ARBITRATE = 'à arbitrer'

/** Les contextes du modifier `club` : l'identité Webisport seulement dans ce dépôt (récit 8). */
const clubs = (source: Source): Club[] =>
  [...source.contextes.keys()]
    .filter((k) => k.startsWith('club.'))
    .map((k) => k.slice('club.'.length) as Club)

/** Les permutations émises : chaque Gamme sous chaque contexte de `club`. */
export function permutations(source: Source): Permutation[] {
  return RANGES.flatMap((range) => clubs(source).map((club) => ({ gamme: range, club })))
}

export function checkSource(source: Source): string[] {
  const faults = new Set<string>()
  for (const p of permutations(source))
    for (const j of source.appliquer(p).values()) {
      if (!j.nom.split('.').every((s) => KEBAB.test(s)))
        faults.add(`${j.nom} : nom hors de l’anglais ASCII en kebab-case (token-source)`)
      else if (STATE.test(j.nom))
        faults.add(`${j.nom} : un nom de jeton ne porte pas d’état (token-source)`)
      if (!TOKEN_TYPES.includes(j.type))
        faults.add(`${j.nom} : type ${j.type}, qu’aucune sortie n’émet (token-source)`)
      if (
        j.type === 'color' &&
        (j.valeur.colorSpace !== 'srgb' || !/^#[0-9a-f]{6}$/.test(j.valeur.hex ?? ''))
      )
        faults.add(`${j.nom} : couleur hors sRGB ou sans hex (token-source)`)
      const arbitration = j.ext.arbitration
      if (arbitration && (arbitration.status !== TO_ARBITRATE || !arbitration.source))
        faults.add(
          `${j.nom} : une valeur libre est « ${TO_ARBITRATE} » et donne sa provenance (token-source)`,
        )
      if (!isRole(j.nom)) continue
      if (!j.description) faults.add(`${j.nom} : $description absente (token-source)`)
      for (const field of ['usage', 'avoid'] as const)
        if (!j.ext[field])
          faults.add(`${j.nom} : ${field} absent de l’extension ${EXTENSION} (token-source)`)
    }
  // Le Décor ne vit que dans le Socle : une Gamme ou un Club qui en écrit un en ferait un rôle.
  for (const [name, file] of source.fichiers)
    if (!name.startsWith('socle') && !name.startsWith('decor') && hasDecor(file))
      faults.add(`${name} : le Décor ne vit que dans decor.tokens.json (museum-decor)`)
  return [...faults]
}

const hasDecor = (file: unknown) => typeof file === 'object' && file !== null && 'decor' in file

/** Une couleur de jeton en CSS : `#rrggbb`, ou `rgba()` pour un calque translucide. */
export function cssColor({ hex, alpha = 1 }: { hex: string; alpha?: number }): string {
  if (alpha === 1) return hex
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

/** Chaque paire déclarée tient, dans chaque permutation émise, sur les hex émis (récit 10). */
export function checkContrasts(source: Source): string[] {
  const faults: string[] = []
  for (const p of permutations(source)) {
    const tokens = source.appliquer(p)
    const css = (name: string): string => {
      if (name.startsWith('#')) return name
      const j = tokens.get(name)
      if (!j || j.type !== 'color')
        throw new Error(`${name} : jeton de couleur inconnu dans une paire`)
      return cssColor(j.valeur)
    }
    const or = `${p.gamme}, ${p.club}`
    for (const j of tokens.values() as Iterable<Token>) {
      if (j.type !== 'color' || !isRole(j.nom) || isDecor(j.nom)) continue
      if (!j.ext.contrast) {
        faults.push(`${j.nom} : paires de contraste non déclarées (contrast: []) (${or})`)
        continue
      }
      for (const { on, min } of j.ext.contrast) {
        const backgrounds = Array.isArray(on) ? on : [on]
        let ratio: number
        try {
          ratio = contrastOf(css(j.nom), backgrounds.map(css))
        } catch (e) {
          faults.push(`${j.nom} (${or}) : ${(e as Error).message} (contrast-pairs)`)
          continue
        }
        if (ratio < min)
          faults.push(
            `${j.nom} sur ${backgrounds.join(' + ')} (${or}) : ${ratio.toFixed(2)}:1 sous ${min}:1 (contrast-pairs)`,
          )
      }
    }
  }
  return faults
}
