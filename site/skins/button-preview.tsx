// L'aperçu provisoire du Bouton, pour juger les deux habillages sur une page complète. #81 le
// remplace par le vrai exemple, dans son cadre isolé.
import { Icon } from '../components/icon.tsx'

export function ButtonPreview() {
  return (
    <section className="site-preview" aria-label="Aperçu">
      <button type="button" className="site-button" data-variant="primary">
        <Icon name="add" />
        Ajouter un Club
      </button>
      <button type="button" className="site-button">
        Modifier l’action
      </button>
      <button type="button" className="site-button" data-variant="quiet">
        Effacer les filtres
      </button>
      <button type="button" className="site-button" data-variant="danger">
        Supprimer le Club
      </button>
    </section>
  )
}
