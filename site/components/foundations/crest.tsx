// Les visuels de l'Écusson (récit 49) : posé sur le chrome, à cheval, à sa taille minimale avec sa zone
// de protection, et les initiales qui le remplacent. L'Écusson est celui d'un Club fictif, aux deux
// couleurs de quatre Thèmes de référence.
import type { CSSProperties } from 'react'
import { clubInitials } from '../../../packages/design/src/initials/index.ts'
import { referenceTheme } from '../../lib/data.ts'
import type { Table } from '../../lib/sheet.ts'

const CLUB = 'A.S. Port-Lavande'
/** Un bord qui ressort, un bord qui se perd dans le chrome, un chrome de repli, un accent blanc. */
const CLUBS = ['jaune-bleu-nuit', 'noir-orange', 'jaune-ciel', 'rouge-fonce-blanc']

/** Ce que le tableau de la Fiche décide pour une valeur : `24 px de large (…)`. */
function decisionOf({ raw }: Table, value: RegExp): string {
  const decision = raw.find(([name = '']) => value.test(name))?.[1]
  if (!decision)
    throw new Error(`Fiche Écusson, «\u00a0Échelle ou valeurs\u00a0»\u00a0: aucune valeur ${value}`)
  return decision
}
const pixelsIn = (decision: string) => Number.parseInt(decision, 10)

/** Les mesures que la Fiche donne : le minimum, l'Écusson à cheval de l'app, et sa zone libre. */
function measuresOf(table: Table) {
  const minimum = pixelsIn(decisionOf(table, /^taille minimale/))
  const straddling = pixelsIn(decisionOf(table, /^Écusson à cheval/))
  const zone = decisionOf(table, /^zone de protection/)
  const least = Number(/au moins (\d+) px/.exec(zone)?.[1])
  if (!zone.startsWith('un quart de sa largeur') || !(minimum > 0 && straddling > 0 && least > 0))
    throw new Error('Les mesures de la Fiche Écusson ne se lisent plus, revoir ce visuel')
  return { minimum, straddling, zone: Math.max(minimum / 4, least) }
}

/** Son image, faite par la construction des exemples pour chaque Thème de référence. */
const Crest = ({ theme, size }: { theme: string; size: number }) => (
  <img src={`/exemples/images/ecusson-${theme}.svg`} alt="" width={size} height={size} />
)

export function Crests({ table }: { table: Table }) {
  const { minimum, straddling, zone } = measuresOf(table)
  return (
    <>
      <ul
        className="fd-clubs"
        style={{ '--crest': `${straddling}px` } as CSSProperties}
        aria-label="L’Écusson et les initiales sous quatre Thèmes de référence"
      >
        {CLUBS.map(referenceTheme).map(({ id, name }) => (
          <li key={id} data-theme={id}>
            <div className="fd-crest" aria-hidden="true">
              <span className="fd-crest__disc">
                <Crest theme={id} size={straddling} />
              </span>
            </div>
            <span className="fd-initials" aria-hidden="true">
              {clubInitials(CLUB)}
            </span>
            <p>{name}</p>
          </li>
        ))}
      </ul>
      <p className="fd-note">
        En haut, l’Écusson à cheval sur le chrome, à {straddling} px, sur sa pastille claire.
        Dessous, les initiales qui le remplacent quand il manque, au chrome du Thème résolu.
      </p>
      <ul className="fd-cases">
        <li>
          <span className="fd-zone" aria-hidden="true" style={{ padding: zone }}>
            <Crest theme="jaune-bleu-nuit" size={minimum} />
          </span>
          <p>
            {minimum} px de large au moins. Le pointillé est sa zone de protection : un quart de sa
            largeur, libre de texte et de trait.
          </p>
        </li>
      </ul>
    </>
  )
}
