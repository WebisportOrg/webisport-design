// Les variantes et les pages où elles s'appliquent, lues par le site et par `pnpm site:habillages`.
export const SKINS = [
  ['tableau-de-bord', 'Tableau de bord'],
  ['grand-chrome', 'Grand chrome'],
] as const

export const SKINNED_PAGES = [
  ['accueil', '/', 'Accueil'],
  ['bouton', '/outils/bouton/', 'Bouton'],
  ['couleur', '/socle/couleur/', 'Couleur'],
] as const
