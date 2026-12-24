import { defineConfig } from 'vitest/config'

// L'usine (la chaîne, ses scripts et les tests de la doc) est un projet ; le paquet npm en est un
// autre. Repris de Katalyx (`vitest.config.ts`) sans le projet React : le paquet n'a aucun
// Composant React (ADR 0007). Les délais de 15 s sont passés par le script `test`.
export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'usine',
          include: ['chaine/**/*.test.ts', 'scripts/**/*.test.ts', 'coherence/**/*.test.ts'],
        },
      },
      {
        test: {
          name: 'design',
          include: ['packages/design/src/**/*.test.ts'],
        },
      },
      // La lecture d'une Fiche par le site de documentation (spec #78). Le site construit, lui, se
      // vérifie par `pnpm site:verifier`.
      {
        test: {
          name: 'site',
          include: ['site/lib/**/*.test.ts'],
        },
      },
    ],
    passWithNoTests: true,
  },
})
