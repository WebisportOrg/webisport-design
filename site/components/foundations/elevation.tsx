// Les visuels de l'Élévation (récit 47) : les plans tels qu'un écran des Outils les empile, un par case.
// Le relief, le filet et le voile sont les rôles du paquet.
import { Icon } from '../icon.tsx'

export function Planes() {
  return (
    <ul className="fd-planes" aria-label="Les plans, du fond au modal">
      <li>
        <div className="fd-plane" aria-hidden="true">
          <span className="fd-plane__card">Une Carte</span>
        </div>
        <p>
          <strong>La surface sur le fond</strong> : une Carte, au relief doux, sans filet.
        </p>
      </li>
      <li>
        <div className="fd-plane" aria-hidden="true">
          <span className="fd-plane__card">Une Carte</span>
          <span className="fd-plane__floating">
            <span>Modifier</span>
            <span>Dupliquer</span>
          </span>
        </div>
        <p>
          <strong>Ce qui flotte</strong> : un Menu, au même relief, avec un filet sur un fond clair.
        </p>
      </li>
      <li>
        <div className="fd-plane" aria-hidden="true">
          <span className="fd-plane__card fd-plane__card--focal">
            <Icon name="event" />
            Une Carte Mise en avant
          </span>
        </div>
        <p>
          <strong>Le point focal</strong> : une couleur de filet, jamais un relief plus fort.
        </p>
      </li>
      <li>
        <div className="fd-plane" aria-hidden="true">
          <span className="fd-plane__card">Une Carte</span>
          <span className="fd-plane__scrim">
            <span>Une Fenêtre</span>
          </span>
        </div>
        <p>
          <strong>Le modal</strong> : une Fenêtre sur le voile, avec son filet et sans relief.
        </p>
      </li>
    </ul>
  )
}
