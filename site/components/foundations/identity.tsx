// Le logo, l'Emblème et Néo posés correctement (récit 49), à leurs tailles minimales. Les tracés sont ceux
// du paquet ; l'Emblème et sa zone, ceux des Planches.
import emblem from '@webisport/design/identite/embleme.svg'
import logo from '@webisport/design/identite/logo.svg'
import logoDark from '@webisport/design/identite/logo-fond-sombre.svg'
import neoLight from '@webisport/design/identite/neo.svg'
import neoNight from '@webisport/design/identite/neo-membres-bleu-nuit.svg'
import { EMBLEM_MIN, emblemWithZone, NEO_MIN } from '../../../planches/rendus.ts'
import { valueOf } from '../../lib/data.ts'

const NIGHT = 'color.webisport.night'

/** L'Emblème et sa zone, à une taille ; sur un fond foncé, sur sa pastille blanche. */
const Emblem = ({ size, badge }: { size: number; badge?: boolean }) => (
  <span
    dangerouslySetInnerHTML={{
      __html: emblemWithZone({
        src: emblem.src,
        size,
        line: 'var(--ws-field-border)',
        ...(badge ? { badge: 'var(--ws-focus-backing)' } : {}),
      }),
    }}
  />
)

export function Identity() {
  const night = { backgroundColor: valueOf(NIGHT) }
  return (
    <ul className="fd-cases fd-cases--identity">
      <li>
        <div className="fd-ground">
          <img src={logo.src} alt="Webisport, Solutions digitales" width={128} height={128} />
        </div>
        <p>Le logo, sur un fond clair.</p>
      </li>
      <li>
        <div className="fd-ground" style={night}>
          <img src={logoDark.src} alt="" width={128} height={128} />
        </div>
        <p>Le logo, sur un fond foncé : son liseré blanc détache le disque.</p>
      </li>
      <li>
        <div className="fd-ground">
          <Emblem size={EMBLEM_MIN} />
          <Emblem size={64} />
        </div>
        <p>
          L’Emblème : {EMBLEM_MIN} px au moins, avec autour de lui un quart de sa taille, ici en
          pointillé.
        </p>
      </li>
      <li>
        <div className="fd-ground" style={night}>
          <Emblem size={EMBLEM_MIN} badge />
          <Emblem size={64} badge />
        </div>
        <p>L’Emblème, sur un fond foncé ou une photo : une pastille blanche le porte.</p>
      </li>
      <li>
        <div className="fd-ground">
          <img src={neoNight.src} alt="Néo" width={NEO_MIN} />
        </div>
        <p>Néo, sur un fond clair : ses membres sont bleu nuit. {NEO_MIN} px de large au moins.</p>
      </li>
      <li>
        <div className="fd-ground" style={night}>
          <img src={neoLight.src} alt="" width={NEO_MIN} />
        </div>
        <p>Néo, sur un fond foncé : ses membres sont clairs.</p>
      </li>
    </ul>
  )
}
