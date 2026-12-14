// Les inventaires des Gammes sont la source de la liste (récit 35, ADR 0012). Chaque en-tête de
// Fiche de Composant ou de Modèle suit sa ligne d'inventaire ; chaque P1 a sa Fiche, sauf celles
// que les tickets n'ont pas encore écrites (`a-venir.ts`) ; aucune Fiche n'existe pour une P2 ou
// une P3. Copié de Katalyx (`coherence/inventaires.ts`, v0.2.1), puis adapté aux colonnes des
// inventaires de Webisport (Rang, Plateformes, Thème).
import {
  codes,
  type Doc,
  fiches,
  frontMatter,
  GAMMES,
  type Gamme,
  liste,
  nomDeFichier,
  tableauxNommes,
  texteVisible,
} from './doc.ts'

/** Les plateformes où une entrée doit exister, par Gamme (en-tête « Comment le lire »). */
const PLATEFORMES: Record<Gamme, string[]> = {
  outils: ['flutter', 'php', 'react'],
  publication: ['php', 'remotion', 'html'],
}
/** Le rôle du Thème de Club employé. Plusieurs se combinent : `chrome, accent`. */
const THEMES = ['chrome', 'accent', 'dérivé', '—']
const COUCHES: Record<string, string> = { Composant: 'composants', Modèle: 'modeles' }
const PRIORITES = ['P1', 'P2', 'P3']
/** Le Rang n'est que dans le tableau des P1 : il ne se lit pas ici. */
const ENTETE = ['Couche', 'Nom', 'Identifiant', 'Plateformes', 'Priorité', 'Thème', 'Remplace']

export interface Entree {
  couche: string
  nom: string
  identifiants: string[]
  plateformes: string[]
  priorite: string
  themes: string[]
  ligne: number
}

const separer = (cellule: string) =>
  cellule
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s !== '' && s !== '—')

const memes = (a: string[], b: string[]) => [...a].sort().join('|') === [...b].sort().join('|')

/** Les entrées de l'inventaire d'une Gamme, et ses tableaux illisibles. */
export function lireInventaire(doc: Doc, g: Gamme) {
  const contenu = doc.fichiers.get(`${g}/inventaire.md`)
  const lus = tableauxNommes(texteVisible(contenu ?? ''), ENTETE)
  const entrees: Entree[] = lus.lignes.map(({ cellules: c, ligne }) => ({
    couche: c.Couche ?? '',
    nom: c.Nom ?? '',
    identifiants: codes(c.Identifiant ?? ''),
    plateformes: separer(c.Plateformes ?? ''),
    priorite: c['Priorité'] ?? '',
    themes: (c['Thème'] ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== ''),
    ligne,
  }))
  return { contenu, entrees, illisibles: lus.illisibles }
}

function verifierGamme(doc: Doc, g: Gamme, aVenir: readonly string[]): string[] {
  const fichier = `${g}/inventaire.md`
  const { contenu, entrees, illisibles } = lireInventaire(doc, g)
  const fautes = illisibles.map(
    ({ ligne, absentes }) =>
      `${fichier}:${ligne} : tableau d’inventaire illisible, colonnes absentes : ${absentes.join(', ')}`,
  )
  const chemin = (e: Entree) =>
    `${g}/${COUCHES[e.couche] ?? 'composants'}/${nomDeFichier(e.nom)}.md`

  const parNom = new Map<string, Entree>()
  for (const e of entrees) {
    const ici = `${fichier}:${e.ligne}`
    const premiere = parNom.get(e.nom)
    if (premiere) fautes.push(`${ici} : « ${e.nom} » déjà inscrit à la ligne ${premiere.ligne}`)
    else parNom.set(e.nom, e)
    if (!(e.couche in COUCHES))
      fautes.push(`${ici} : couche « ${e.couche} » inconnue (${Object.keys(COUCHES).join(', ')})`)
    if (!PRIORITES.includes(e.priorite))
      fautes.push(`${ici} : priorité « ${e.priorite} » inconnue (P1, P2, P3)`)
    for (const p of e.plateformes.filter((p) => !PLATEFORMES[g].includes(p)))
      fautes.push(`${ici} : plateforme « ${p} » inconnue (${PLATEFORMES[g].join(', ')})`)
    for (const t of e.themes.filter((t) => !THEMES.includes(t)))
      fautes.push(`${ici} : thème « ${t} » inconnu (${THEMES.join(', ')})`)
  }

  const ecrites = new Set<string>()
  for (const f of fiches(doc).filter((f) => f.partie === g && f.type !== 'fondation')) {
    const champs = frontMatter(f.contenu)?.champs ?? {}
    const nom = typeof champs.nom === 'string' ? champs.nom : ''
    const e = parNom.get(nom)
    if (!e) {
      fautes.push(`${f.chemin} : « ${nom} » absent de ${fichier}`)
      continue
    }
    ecrites.add(nom)
    if (e.priorite !== 'P1') {
      fautes.push(
        `${f.chemin} : « ${nom} » est ${e.priorite} dans ${fichier} (ligne ${e.ligne}) : pas de Fiche pour une P2 ou une P3`,
      )
      continue
    }
    if (f.chemin !== chemin(e)) {
      fautes.push(`${f.chemin} : la Fiche « ${nom} » doit s’appeler ${chemin(e)}`)
      continue
    }
    const source = `(${fichier}:${e.ligne})`
    const comparer = (champ: string, trouve: string[], attendu: string[]) => {
      if (!memes(trouve, attendu))
        fautes.push(
          `${f.chemin} : ${champ} « ${trouve.join(', ')} » au lieu de « ${attendu.join(', ')} » ${source}`,
        )
    }
    comparer('identifiant', liste(champs, 'identifiant'), e.identifiants)
    comparer('plateformes', liste(champs, 'plateformes'), e.plateformes)
    comparer(
      'thème',
      liste(champs, 'theme'),
      e.themes.filter((t) => t !== '—'),
    )
  }

  for (const e of entrees.filter((e) => e.priorite === 'P1' && !ecrites.has(e.nom)))
    if (!aVenir.includes(e.nom))
      fautes.push(`${fichier}:${e.ligne} : « ${e.nom} » est P1 mais ${chemin(e)} n’existe pas`)
  for (const nom of contenu === undefined ? [] : aVenir) {
    const e = parNom.get(nom)
    if (e && ecrites.has(nom))
      fautes.push(
        `${chemin(e)} : la Fiche existe, retirer « ${nom} » de FICHES_A_VENIR.${g} (coherence/a-venir.ts)`,
      )
    else if (e?.priorite !== 'P1')
      fautes.push(`coherence/a-venir.ts : « ${nom} » n’est pas une P1 de ${fichier}`)
  }
  return fautes
}

export function verifierInventaires(
  doc: Doc,
  aVenir: Readonly<Record<Gamme, readonly string[]>>,
): string[] {
  return GAMMES.flatMap((g) => verifierGamme(doc, g, aVenir[g]))
}
