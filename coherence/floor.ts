// Le Floor recopié dans le skill `design-system` (récit 51, ADR 0003) : chaque section « ## Floor »
// des trois `regles.md` y est recopiée telle quelle, sous « ## Floor du Socle », « ## Floor de la
// Gamme Outils » et « ## Floor de la Gamme Publication ». Les liens relatifs d'un `regles.md` sont
// comparés une fois écrits depuis le skill, qui embarque la doc dans `doc/` : un agent les suit
// depuis le dossier du skill. Repris de Katalyx (`coherence/floor.ts`), sans le skill `katalyx-doc`.
import { posix } from 'node:path'
import { type Doc, estExterne, PARTIES, type Partie, rubriques } from './doc.ts'

export const SKILL_DESIGN_SYSTEM = 'skills/design-system/SKILL.md'

/** Le titre, dans le skill, de la copie du Floor de chaque partie. */
export const TITRES_DU_FLOOR: Record<Partie, string> = {
  socle: 'Floor du Socle',
  outils: 'Floor de la Gamme Outils',
  publication: 'Floor de la Gamme Publication',
}

interface LigneFloor {
  texte: string
  ligne: number
}

/** Le contenu d'une section, chaque lien relatif récrit par `reecrire`, sans lignes vides autour. */
function section(
  contenu: string | undefined,
  titre: string,
  reecrire: (cible: string) => string,
): LigneFloor[] | undefined {
  const trouvee =
    contenu === undefined ? undefined : rubriques(contenu).find((r) => r.titre === titre)
  if (!trouvee) return undefined
  const lignes = trouvee.contenu.split('\n').map((texte, i) => ({
    texte: texte
      .trimEnd()
      .replace(/\]\(([^)\s]+)\)/g, (lien, cible: string) =>
        estExterne(cible) ? lien : `](${reecrire(cible)})`,
      ),
    ligne: trouvee.debut + i,
  }))
  while (lignes[0]?.texte === '') lignes.shift()
  while (lignes.at(-1)?.texte === '') lignes.pop()
  return lignes
}

export function verifierFloorRecopie(doc: Doc): string[] {
  const skill = doc.lire(SKILL_DESIGN_SYSTEM)
  if (skill === undefined) return []
  return PARTIES.flatMap((partie) => {
    const titre = TITRES_DU_FLOOR[partie]
    const regles = `${partie}/regles.md`
    const source =
      section(doc.fichiers.get(regles), 'Floor', (cible) =>
        cible.startsWith('#')
          ? `doc/${regles}${cible}`
          : `doc/${posix.normalize(posix.join(partie, cible))}`,
      ) ?? []
    const copie = section(skill, titre, (cible) => cible)
    if (!copie) return [`${SKILL_DESIGN_SYSTEM} : section « ## ${titre} » absente`]
    for (const [i, attendue] of source.entries()) {
      const trouvee = copie[i]
      if (!trouvee)
        return [
          `${SKILL_DESIGN_SYSTEM} : le ${titre} s’arrête avant la ligne ${regles}:${attendue.ligne}`,
        ]
      if (trouvee.texte !== attendue.texte)
        return [
          `${SKILL_DESIGN_SYSTEM}:${trouvee.ligne} : le ${titre} diffère de ${regles}:${attendue.ligne} : « ${trouvee.texte} » au lieu de « ${attendue.texte} »`,
        ]
    }
    const enTrop = copie[source.length]
    return enTrop ? [`${SKILL_DESIGN_SYSTEM}:${enTrop.ligne} : ligne en trop dans le ${titre}`] : []
  })
}
