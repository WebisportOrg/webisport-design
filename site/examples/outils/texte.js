// Un texte sans accents ni capitales : ce que comparent les recherches des Composants.
export const plain = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
