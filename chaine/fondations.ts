// Les tableaux de valeurs des Fiches de `docs/design-system/` (récit 13), entre les balises
// `<!-- jetons:debut <famille> -->` et `<!-- jetons:fin -->`, réécrits depuis la source. Seule la
// colonne Valeur est réécrite ; les colonnes rédigées restent telles qu'écrites. Un jeton absent
// de la source est une faute, et rien n'est écrit. Un tableau de paires de contraste porte en plus
// une colonne Sur (le fond, ou une pile de jetons séparés par « + ») et une colonne Seuil
// rédigées : la chaîne calcule Ratio, tronqué au centième, et Tient (« oui » si le ratio atteint
// le seuil). La Gamme se lit dans le chemin de la Fiche : `outils/`, `publication/`, sinon le
// Socle, qui ne nomme que des primitifs. Copié de Katalyx (`chaine/fondations.ts`, v0.2.1) puis
// adapté : pas de colonnes Clair et Sombre.
import { contraste } from './contrast.ts'
import { estPrimitif, type Gamme, type Jeton, type Source } from './lire.ts'
import { valeurCss } from './sorties.ts'

export const BALISE = /<!--\s*jetons:debut\b/

interface Mesure {
  value: number
  unit: string
}

/** Une valeur dans le format des Fiches : les mesures en clair, le reste en code. */
export function valeurEcrite(j: Jeton): string {
  switch (j.type) {
    case 'dimension':
    case 'duration': {
      const { value, unit } = j.valeur as Mesure
      return `${String(value).replace('.', ',')} ${unit}`
    }
    case 'number':
    case 'fontWeight':
      return String(j.valeur).replace('.', ',')
    default:
      return `\`${valeurCss(j)}\``
  }
}

const codes = (texte: string) => [...texte.matchAll(/`([^`]+)`/g)].map((m) => m[1] ?? '')

const cellules = (ligne: string) =>
  ligne
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim())

const ligneDe = (c: string[]) => `|${c.map((x) => (x ? ` ${x} ` : ' ')).join('|')}|`

/** La Gamme d'une Fiche, lue dans son chemin relatif à `docs/design-system/`. */
export const gammeDe = (chemin: string): Gamme | undefined =>
  /^(outils|publication)\//.exec(chemin)?.[1] as Gamme | undefined

/** Un ratio de contraste comme l'écrit la doc : tronqué au centième, jamais arrondi vers le haut. */
const ratioEcrit = (r: number) => `${(Math.floor(r * 100) / 100).toFixed(2).replace('.', ',')}:1`

/** Un seuil rédigé (`4,5:1`, `3:1`), ou `undefined` s'il est illisible. */
function seuilLu(cellule: string): number | undefined {
  const m = /^(\d+(?:,\d+)?)\s*:\s*1$/.exec(cellule.trim())
  return m ? Number((m[1] ?? '').replace(',', '.')) : undefined
}

export function reecrireFiche(
  texte: string,
  chemin: string,
  source: Source,
): { texte: string; fautes: string[] } {
  const gamme = gammeDe(chemin)
  const jetons = source.appliquer({ gamme: gamme ?? 'outils', club: 'webisport' })
  const fautes: string[] = []
  let famille: string | undefined
  let entete: string[] | undefined
  // Une Fiche du Socle ne nomme que des primitifs, communs à toutes les permutations.
  const connu = (nom: string) => jetons.has(nom) && (gamme !== undefined || estPrimitif(nom))
  const inconnu = (nom: string) => `${famille} : \`${nom}\` n’est pas un jeton de la source`

  /** Le ratio d'une ligne de paire, ou `undefined` si la ligne n'en est pas une. */
  function ratio(j: Jeton, c: string[]): number | undefined {
    const i = entete?.indexOf('Sur') ?? -1
    if (i < 0) return undefined
    const fonds = codes(c[i] ?? '')
    const absents = fonds.filter((f) => !connu(f))
    if (fonds.length === 0 || absents.length > 0) {
      fautes.push(...(fonds.length === 0 ? [inconnu(c[i] ?? '')] : absents.map(inconnu)))
      return undefined
    }
    const css = (nom: string) => valeurCss(jetons.get(nom) as Jeton) ?? ''
    return contraste(css(j.nom), fonds.map(css))
  }

  const lignes = texte.split('\n').map((ligne) => {
    const debut = /<!--\s*jetons:debut\s+(\S+)\s*-->/.exec(ligne)
    if (debut) {
      famille = debut[1]
      entete = undefined
      return ligne
    }
    if (/<!--\s*jetons:fin\s*-->/.test(ligne)) {
      famille = undefined
      return ligne
    }
    if (famille === undefined || !ligne.startsWith('|')) return ligne
    const c = cellules(ligne)
    if (entete === undefined) {
      entete = c
      return ligne
    }
    if (c.every((x) => /^:?-+:?$/.test(x))) return ligne
    const nom = (c[0] ?? '').replace(/`/g, '')
    const j = jetons.get(nom)
    if (!j || !connu(nom)) {
      fautes.push(inconnu(nom))
      return ligne
    }
    const r = ratio(j, c)
    const iSeuil = entete.indexOf('Seuil')
    const seuil = iSeuil < 0 ? undefined : seuilLu(c[iSeuil] ?? '')
    if (r !== undefined && iSeuil >= 0 && seuil === undefined)
      fautes.push(`${famille} : seuil « ${c[iSeuil]} » illisible (forme : 4,5:1)`)
    const nouvelles = c.map((cellule, i) => {
      const titre = entete?.[i] ?? ''
      if (i === 0) return cellule
      if (titre === 'Ratio' && r !== undefined) return ratioEcrit(r)
      if (titre === 'Tient' && r !== undefined && seuil !== undefined)
        return r >= seuil ? 'oui' : 'non'
      if (titre === 'Valeur') return valeurEcrite(j)
      return cellule
    })
    return ligneDe(nouvelles)
  })
  return { texte: lignes.join('\n'), fautes }
}
