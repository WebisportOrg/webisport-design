// Les types de Next pour les images et les feuilles importées. `next-env.d.ts` les donne aussi, mais
// Next l'écrit au premier build : `pnpm typecheck` ne l'attend pas.
/// <reference types="next" />
/// <reference types="next/image-types/global" />
declare module '*.css'
