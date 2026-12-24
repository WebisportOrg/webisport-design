// Les visuels de l'Écusson (récit 49) : posé sur le chrome, à cheval, à sa taille minimale avec sa zone
// de protection, et les initiales qui le remplacent. L'Écusson est celui d'un Club fictif, aux deux
// couleurs de quatre Thèmes de référence.
import { clubInitials } from '../../../packages/design/src/initials/index.ts'
import { referenceTheme } from '../../lib/data.ts'

const CLUB = 'A.S. Port-Lavande'
/** Un bord qui ressort, un bord qui se perd dans le chrome, un chrome de repli, un accent blanc. */
const CLUBS = ['jaune-bleu-nuit', 'noir-orange', 'jaune-ciel', 'rouge-fonce-blanc']
/** Les tailles de la Fiche : le minimum, et l'Écusson à cheval de l'app. */
const MINIMUM = 24
const STRADDLING = 56

/** Son image, faite par la construction des exemples pour chaque Thème de référence. */
const Crest = ({ theme, size }: { theme: string; size: number }) => (
  <img src={`/exemples/images/ecusson-${theme}.svg`} alt="" width={size} height={size} />
)

export function Crests() {
  return (
    <>
      <ul
        className="fd-clubs"
        aria-label="L’Écusson et les initiales sous quatre Thèmes de référence"
      >
        {CLUBS.map(referenceTheme).map(({ id, name }) => (
          <li key={id} data-theme={id}>
            <div className="fd-crest" aria-hidden="true">
              <span className="fd-crest__disc">
                <Crest theme={id} size={STRADDLING} />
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
        En haut, l’Écusson à cheval sur le chrome, à {STRADDLING} px, sur sa pastille claire.
        Dessous, les initiales qui le remplacent quand il manque, au chrome du Thème résolu.
      </p>
      <ul className="fd-cases">
        <li>
          <span className="fd-zone" aria-hidden="true" style={{ padding: MINIMUM / 4 }}>
            <Crest theme="jaune-bleu-nuit" size={MINIMUM} />
          </span>
          <p>
            {MINIMUM} px de large au moins. Le pointillé est sa zone de protection : un quart de sa
            largeur, libre de texte et de trait.
          </p>
        </li>
      </ul>
    </>
  )
}
