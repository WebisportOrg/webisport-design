// Les contrôles de la source des jetons (ADR 0006, récits 9 à 11) : nommage, `$description`,
// `usage` / `avoid`, couleurs en hex `srgb`, valeurs à arbitrer avec leur provenance, Décor isolé,
// paires de contraste WCAG calculées sur les hex émis. Si l'un échoue, `pnpm design:tokens`
// n'écrit rien. Copié de Katalyx (`chaine/controles.ts`, v0.2.1) puis adapté : pas de sombre ;
// le contrôle « ni noir ni blanc purs » n'est pas repris : le conseil du ticket #18 a gardé le blanc
// pur de l'ADR 0002 en encre claire.
import { contraste } from './contrast.ts'
import {
  type Club,
  EXTENSION,
  estDecor,
  estRole,
  GAMMES,
  type Jeton,
  type Permutation,
  type Source,
  TOKEN_TYPES,
} from './lire.ts'

const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/
/** Les mots d'état : un rôle ne porte pas d'état, le survol se construit dans le Composant. */
const ETAT = /(^|-)(hover|pressed|active|focused|disabled)(-|$)/
const A_ARBITRER = 'à arbitrer'

/** Les contextes du modifier `club` : l'identité Webisport seulement dans ce dépôt (récit 8). */
const clubs = (source: Source): Club[] =>
  [...source.contextes.keys()]
    .filter((k) => k.startsWith('club.'))
    .map((k) => k.slice('club.'.length) as Club)

/** Les permutations émises : chaque Gamme sous chaque contexte de `club`. */
export function permutations(source: Source): Permutation[] {
  return GAMMES.flatMap((gamme) => clubs(source).map((club) => ({ gamme, club })))
}

export function verifierSource(source: Source): string[] {
  const fautes = new Set<string>()
  for (const p of permutations(source))
    for (const j of source.appliquer(p).values()) {
      if (!j.nom.split('.').every((s) => KEBAB.test(s)))
        fautes.add(`${j.nom} : nom hors de l’anglais ASCII en kebab-case (token-source)`)
      else if (ETAT.test(j.nom))
        fautes.add(`${j.nom} : un nom de jeton ne porte pas d’état (token-source)`)
      if (!TOKEN_TYPES.includes(j.type))
        fautes.add(`${j.nom} : type ${j.type}, qu’aucune sortie n’émet (token-source)`)
      if (
        j.type === 'color' &&
        (j.valeur.colorSpace !== 'srgb' || !/^#[0-9a-f]{6}$/.test(j.valeur.hex ?? ''))
      )
        fautes.add(`${j.nom} : couleur hors sRGB ou sans hex (token-source)`)
      const arbitrage = j.ext.arbitration
      if (arbitrage && (arbitrage.status !== A_ARBITRER || !arbitrage.source))
        fautes.add(
          `${j.nom} : une valeur libre est « ${A_ARBITRER} » et donne sa provenance (token-source)`,
        )
      if (!estRole(j.nom)) continue
      if (!j.description) fautes.add(`${j.nom} : $description absente (token-source)`)
      for (const champ of ['usage', 'avoid'] as const)
        if (!j.ext[champ])
          fautes.add(`${j.nom} : ${champ} absent de l’extension ${EXTENSION} (token-source)`)
    }
  // Le Décor ne vit que dans le Socle : une Gamme ou un Club qui en écrit un en ferait un rôle.
  for (const [nom, fichier] of source.fichiers)
    if (!nom.startsWith('socle') && !nom.startsWith('decor') && hasDecor(fichier))
      fautes.add(`${nom} : le Décor ne vit que dans decor.tokens.json (museum-decor)`)
  return [...fautes]
}

const hasDecor = (fichier: unknown) =>
  typeof fichier === 'object' && fichier !== null && 'decor' in fichier

/** Une couleur de jeton en CSS : `#rrggbb`, ou `rgba()` pour un calque translucide. */
export function couleurCss({ hex, alpha = 1 }: { hex: string; alpha?: number }): string {
  if (alpha === 1) return hex
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16))
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

/** Chaque paire déclarée tient, dans chaque permutation émise, sur les hex émis (récit 10). */
export function verifierContrastes(source: Source): string[] {
  const fautes: string[] = []
  for (const p of permutations(source)) {
    const jetons = source.appliquer(p)
    const css = (nom: string): string => {
      if (nom.startsWith('#')) return nom
      const j = jetons.get(nom)
      if (!j || j.type !== 'color')
        throw new Error(`${nom} : jeton de couleur inconnu dans une paire`)
      return couleurCss(j.valeur)
    }
    const ou = `${p.gamme}, ${p.club}`
    for (const j of jetons.values() as Iterable<Jeton>) {
      if (j.type !== 'color' || !estRole(j.nom) || estDecor(j.nom)) continue
      if (!j.ext.contrast) {
        fautes.push(`${j.nom} : paires de contraste non déclarées (contrast: []) (${ou})`)
        continue
      }
      for (const { on, min } of j.ext.contrast) {
        const fonds = Array.isArray(on) ? on : [on]
        let ratio: number
        try {
          ratio = contraste(css(j.nom), fonds.map(css))
        } catch (e) {
          fautes.push(`${j.nom} (${ou}) : ${(e as Error).message} (contrast-pairs)`)
          continue
        }
        if (ratio < min)
          fautes.push(
            `${j.nom} sur ${fonds.join(' + ')} (${ou}) : ${ratio.toFixed(2)}:1 sous ${min}:1 (contrast-pairs)`,
          )
      }
    }
  }
  return fautes
}
