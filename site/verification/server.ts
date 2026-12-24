// Le serveur du site construit : les fichiers de `site/out/`, comme GitHub Pages les sert
// (`/socle/couleur/` donne `socle/couleur/index.html`, une adresse inconnue la 404). Il sert à la
// vérification du site et à la comparaison des habillages.
import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { extname, join, normalize } from 'node:path'

export const OUTPUT = join(import.meta.dirname, '../out')

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
}

/** Le fichier que sert une adresse du site, ou `undefined`. */
export function fileOf(address: string, root = OUTPUT): string | undefined {
  const relative = normalize(decodeURIComponent(address)).replace(/^(\.\.[/\\])+/, '')
  const target = join(root, relative)
  if (existsSync(target) && statSync(target).isFile()) return target
  const index = join(target, 'index.html')
  return existsSync(index) ? index : undefined
}

/** Sert le site construit, ou un autre dossier. Sans `port`, le système en donne un libre. */
export async function serve(
  port = 0,
  root = OUTPUT,
): Promise<{ origin: string; close: () => void }> {
  const server = createServer((request, response) => {
    const file = fileOf(new URL(request.url ?? '/', 'http://x').pathname, root)
    response.writeHead(file ? 200 : 404, {
      'content-type': file
        ? (TYPES[extname(file)] ?? 'application/octet-stream')
        : (TYPES['.html'] ?? ''),
    })
    if (file) createReadStream(file).pipe(response)
    else if (existsSync(join(root, '404.html')))
      createReadStream(join(root, '404.html')).pipe(response)
    else response.end()
  })
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject)
    server.listen(port, '127.0.0.1', resolve)
  })
  return {
    origin: `http://127.0.0.1:${(server.address() as AddressInfo).port}`,
    close: () => server.close(),
  }
}
