// `pnpm dart` : le paquet Dart `webisport_design` passe `flutter analyze` (les constantes générées
// compilent) puis `flutter test` (les formats de nombre, récit 36). Une étape de `pnpm verifier`.
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'

const PAQUET = join(import.meta.dirname, '..', 'packages', 'webisport_design')
const flutter = (args: string[]) => execFileSync('flutter', args, { cwd: PAQUET, stdio: 'inherit' })

try {
  flutter(['pub', 'get'])
  flutter(['analyze'])
  flutter(['test'])
} catch {
  process.exit(1)
}
