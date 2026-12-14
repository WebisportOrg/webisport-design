// Les Fiches et leurs gabarits (récit 29) : chaque Fiche, et chaque gabarit, a les rubriques de sa
// sorte et de sa partie, dans l’ordre, et un statut valide. Une Fiche Spécifiée ou Prête les a
// toutes remplies (définition du fini). Copié de Katalyx (`coherence/rubriques.ts`, v0.2.1).
import {
  type Doc,
  fiches,
  frontMatter,
  GABARITS,
  type Partie,
  RUBRIQUES,
  rubriques,
  STATUTS,
  STATUTS_FINIS,
  type TypeFiche,
  tableaux,
  texte,
} from './doc.ts'

export function verifierRubriques(doc: Doc, { gabaritsExiges = false } = {}): string[] {
  const absents = Object.keys(GABARITS)
    .filter((chemin) => gabaritsExiges && !doc.fichiers.has(chemin))
    .map((chemin) => `${chemin} : gabarit absent`)
  const gabarits = Object.entries(GABARITS).flatMap(([chemin, sorte]) => {
    const contenu = doc.fichiers.get(chemin)
    return contenu === undefined ? [] : [{ chemin, ...sorte, contenu }]
  })
  return [...[...fiches(doc), ...gabarits].flatMap(verifierFiche), ...absents]
}

function verifierFiche({
  chemin,
  partie,
  type,
  contenu,
}: {
  chemin: string
  partie: Partie
  type: TypeFiche
  contenu: string
}): string[] {
  const enTete = frontMatter(contenu)
  if (!enTete) return [`${chemin} : front-matter absent`]
  const statut = texte(enTete.champs, 'statut') ?? ''
  if (!(STATUTS as readonly string[]).includes(statut))
    return [`${chemin} : statut « ${statut} » inconnu (Brouillon, Spécifiée, Prête ou Dépréciée)`]

  // Une sorte de Fiche absente de sa partie (un Composant du Socle) relève de la frontière.
  const attendues = RUBRIQUES[partie][type]
  if (!attendues) return []
  const trouvees = rubriques(enTete.corps)
  for (const [i, attendue] of attendues.entries()) {
    const trouvee = trouvees[i]
    if (trouvee === undefined) return [`${chemin} : rubrique « ${attendue} » absente`]
    if (trouvee.titre !== attendue)
      return [`${chemin} : rubrique n° ${i + 1} « ${trouvee.titre} » au lieu de « ${attendue} »`]
  }
  const enTrop = trouvees[attendues.length]
  if (enTrop)
    return [`${chemin} : rubrique « ${enTrop.titre} » en trop après « ${attendues.at(-1)} »`]

  if (!STATUTS_FINIS.includes(statut)) return []
  const vides = trouvees
    .filter((r) => r.contenu.trim() === '')
    .map((r) => `${chemin} : rubrique « ${r.titre} » vide alors que la Fiche est ${statut}`)
  return [...vides, ...verifierAccessibilite(chemin, type, enTete.corps)]
}

/**
 * L'onglet Accessibilité d'une Fiche finie (récit 29, ADR 0009) : les critères RGAA concernés, sur
 * une ligne « **Critères RGAA** » qui en cite au moins un ; pour un Composant, en plus, un tableau
 * des contrastes mesurés par état, entre balises jetons pour que la chaîne en calcule les ratios.
 */
function verifierAccessibilite(chemin: string, type: TypeFiche, corps: string): string[] {
  const brut = rubriquesBrutes(corps).find((r) => r.titre === 'Accessibilité')?.contenu ?? ''
  const fautes: string[] = []
  if (!/^\s*[-*]?\s*\*\*Critères RGAA\*\*.*\b\d+\.\d+/m.test(brut))
    fautes.push(
      `${chemin} : Accessibilité sans ligne « **Critères RGAA** » qui cite au moins un critère (3.2)`,
    )
  const balises = [
    ...brut.matchAll(/<!--\s*jetons:debut\b[^>]*-->([\s\S]*?)<!--\s*jetons:fin\s*-->/g),
  ]
  const parEtat = balises.some((b) =>
    tableaux(b[1] ?? '').some((t) =>
      ['Jeton', 'État', 'Sur', 'Seuil'].every((c) => t.entete.includes(c)),
    ),
  )
  if (type === 'composant' && !parEtat)
    fautes.push(
      `${chemin} : Accessibilité sans tableau de contrastes par état (colonnes Jeton, État, Sur et Seuil, entre balises jetons)`,
    )
  return fautes
}

/** Les rubriques d'un texte avec leurs commentaires (les balises jetons en sont), hors code. */
function rubriquesBrutes(md: string): { titre: string; contenu: string }[] {
  const resultat: { titre: string; contenu: string }[] = []
  let cloture = false
  for (const ligne of md.split('\n')) {
    if (/^\s*(```|~~~)/.test(ligne)) cloture = !cloture
    const titre = cloture ? undefined : /^## (.+?)\s*#*\s*$/.exec(ligne)?.[1]
    if (titre) resultat.push({ titre, contenu: '' })
    else {
      const derniere = resultat.at(-1)
      if (derniere) derniere.contenu += `${ligne}\n`
    }
  }
  return resultat
}
