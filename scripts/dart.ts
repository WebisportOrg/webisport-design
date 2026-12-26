// `pnpm dart` : le paquet Dart `webisport_design` passe `flutter analyze` (les constantes générées
// compilent) puis `flutter test` (les formats de nombre, récit 36), et les tests de l'app d'essai
// `consumer/` : ce que reçoit une app qui le tire, polices et glyphes compris (#99). Une étape de `pnpm verifier`.
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'

const PAQUET = join(import.meta.dirname, '..', 'packages', 'webisport_design')
const APP = join(PAQUET, 'consumer')
const flutter = (args: string[], cwd = PAQUET) =>
  execFileSync('flutter', args, { cwd, stdio: 'inherit' })

try {
  flutter(['pub', 'get'])
  flutter(['pub', 'get'], APP)
  flutter(['analyze'])
  flutter(['test'])
  flutter(['test'], APP)
} catch {
  process.exit(1)
}
