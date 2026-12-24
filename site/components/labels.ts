// Les noms des parties et des sortes de Fiche, tels que le Glossaire les écrit.
import type { Kind, Part } from '../lib/sheet.ts'

export const PART_NAMES: Record<Part, string> = {
  socle: 'Socle',
  outils: 'Outils',
  publication: 'Publication',
}

export const KIND_NAMES: Record<Kind, { one: string; many: string }> = {
  fondation: { one: 'Fondation', many: 'Fondations' },
  composant: { one: 'Composant', many: 'Composants' },
  modele: { one: 'Modèle', many: 'Modèles' },
}

const PLATFORM_NAMES: Record<string, string> = { flutter: 'Flutter', php: 'PHP', react: 'React' }
export const platformName = (platform: string) => PLATFORM_NAMES[platform] ?? platform
