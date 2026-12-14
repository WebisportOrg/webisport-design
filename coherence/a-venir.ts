// Ce que la doc annonce sans l'avoir encore livré. Chaque ticket qui livre une Fiche retire son
// entrée, et les tests échouent si une entrée livrée y reste, ou si une P1 manquante n'y est pas.
// Repris de Katalyx (`coherence/a-venir.ts`). Vide à `v1.0.0` : chaque Fiche P1 y est Prête.

/**
 * Les P1 d'un inventaire dont la Fiche n'est pas encore écrite, dans l'ordre des rangs. Une P2
 * promue en P1 s'y inscrit le temps d'écrire sa Fiche.
 */
export const UPCOMING_SHEETS: Record<'outils' | 'publication', string[]> = {
  outils: [
    'Bouton',
    'Champ',
    'Liste de choix',
    'Case à cocher',
    'Choix unique',
    'Interrupteur',
    'Statut',
    'Étiquette',
    'Compteur',
    'Barre latérale',
    'En-tête de page',
    'Titre de section',
    'Onglets',
    'Menu',
    'Portrait',
    'Table',
    'Barre de filtres',
    'Puces de filtre',
    'Pagination',
    'Liste de définitions',
    'Carte',
    'Boîte de chiffres',
    'Bande de chiffres',
    'Fenêtre',
    'Confirmation',
    'Annonce',
    'Avis',
    'État vide',
    'Squelette',
    'Étapes',
    "Envoi d'image",
    'Enveloppe',
    'Liste et sa fiche',
    'Formulaire en sections',
    "Écran d'accès",
  ],
  publication: [
    'Bandes',
    'Boîte de chiffres',
    'Titre de section',
    'Surtitre',
    'Mention « Propulsé par Webisport »',
    'Carte de match',
    'Tableau',
    'Carton de titre',
    'Carton de fin',
    "Cadre d'appareil",
    'Sous-titres',
    'Mention de démonstration',
    'Enveloppe du Club',
    'Affiche',
    'Page Journal',
  ],
}
