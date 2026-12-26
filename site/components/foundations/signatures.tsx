// Les visuels des Signatures (récit 49) : chacune à sa place, sous le Thème choisi en tête de la page.
// Leur géométrie vient des jetons ; les bandes sont celles des Planches.
import { bands } from '../../../planches/rendus.ts'
import { pixelsOf, token } from '../../lib/data.ts'
import { Themed } from '../example-frame.tsx'

const slope = () => {
  const { type, valeur } = token('number.band-slope')
  if (type !== 'number') throw new Error('number.band-slope n’est pas un nombre')
  return valeur
}

/** L'ombre dure, là où elle va, et la date d'une liste du web, qui n'en a pas. */
export const HardShadow = () => (
  <Themed>
    <ul className="fd-cases">
      <li>
        <p className="fd-score" aria-hidden="true">
          <span className="fd-box" data-ahead>
            3
          </span>
          –<span className="fd-box">1</span>
        </p>
        <p>Le score d’un match : l’ombre dure sous chaque Boîte, le gagnant en aplat de chrome.</p>
      </li>
      <li>
        <p className="fd-score" aria-hidden="true">
          <span className="fd-box">128</span>
        </p>
        <p>Le seul chiffre qu’un écran met en avant.</p>
      </li>
      <li>
        <p className="fd-score" aria-hidden="true">
          <span className="fd-box" data-flat>
            12
          </span>
        </p>
        <p>Une date dans une liste du web : en aplat, sans ombre. Dans l’app, elle la porte.</p>
      </li>
    </ul>
  </Themed>
)

/** Le chrome, le coin du contenu clair, et la languette de journée. */
export const Corner = () => (
  <Themed>
    <ul className="fd-cases">
      <li>
        <div className="fd-corner" aria-hidden="true">
          <span>Matchs</span>
          <span />
        </div>
        <p>
          Le contenu clair sur le chrome : son coin haut droit est arrondi de{' '}
          {pixelsOf('radius-corner')} px, et lui seul.
        </p>
      </li>
      <li>
        <div className="fd-tab" aria-hidden="true">
          <span>J7</span>
          <span />
        </div>
        <p>La languette de journée, sur son filet de chrome.</p>
      </li>
    </ul>
  </Themed>
)

const MARK = 'dimension.band-marker'
/** Combien de fois la première case agrandit le trait. */
const ZOOM = 6

/** Le trait oblique, agrandi avec ses mesures, puis à sa taille devant un titre. */
export function ObliqueMark() {
  const [width, height] = [pixelsOf(`${MARK}-width`), pixelsOf(`${MARK}-height`)]
  const section = [pixelsOf(`${MARK}-section-width`), pixelsOf(`${MARK}-section-height`)]
  return (
    <Themed>
      <ul className="fd-cases">
        <li>
          <span className="fd-mark" aria-hidden="true">
            <span style={{ width: width * ZOOM, height: height * ZOOM }} />
          </span>
          <p>
            Agrandi {ZOOM} fois : {width} × {height} px, incliné vers la droite.
          </p>
        </li>
        <li>
          <p className="fd-title" aria-hidden="true">
            <span style={{ width, height }} />
            Prochains matchs
          </p>
          <p>À sa taille, devant un titre des Outils.</p>
        </li>
        <li>
          <p className="fd-title fd-title--section" aria-hidden="true">
            <span style={{ width: section[0], height: section[1] }} />
            Le week-end
          </p>
          <p>
            {section[0]} × {section[1]} px, devant un titre de section du Site public.
          </p>
        </li>
      </ul>
    </Themed>
  )
}

/** Une teinte de l'encre mêlée au chrome, comme dans le chrome des apps. */
const MIXED = 'color-mix(in srgb, var(--ws-on-chrome) 28%, var(--ws-chrome))'

/** Le petit groupe dans un en-tête, et les grandes bandes d'un bloc en Affiche. */
export function Bands() {
  const small = bands({
    width: 96,
    height: 70,
    colors: ['var(--ws-accent)', MIXED, MIXED],
    count: 3,
    thickness: 8,
    slope: slope(),
  })
  const large = bands({
    width: 300,
    height: 220,
    colors: ['var(--ws-accent)', 'var(--ws-on-chrome)'],
    count: 5,
    thickness: 20,
    slope: slope(),
  })
  return (
    <Themed>
      <ul className="fd-cases">
        <li>
          <div className="fd-bands fd-bands--app" aria-hidden="true">
            <span>Matchs</span>
            <span dangerouslySetInnerHTML={{ __html: small }} />
          </div>
          <p>Le petit groupe : trois bandes. Dans l’app, à droite sous le titre, rognées.</p>
        </li>
        <li>
          <div className="fd-bands fd-bands--large" aria-hidden="true">
            <span>A.S. Port-Lavande reçoit</span>
            <span dangerouslySetInnerHTML={{ __html: large }} />
          </div>
          <p>Les grandes bandes d’un bloc en Affiche, dans le coin opposé au titre.</p>
        </li>
      </ul>
    </Themed>
  )
}
