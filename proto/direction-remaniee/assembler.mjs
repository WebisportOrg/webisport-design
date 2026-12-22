// PROTOTYPE. Assemble tout en un seul fichier à ouvrir d'un double-clic : node assembler.mjs
import fs from 'node:fs'
const d = new URL('./', import.meta.url), lis = (f, e) => fs.readFileSync(new URL(f, d), e)
const css = lis('style.css', 'utf8').replace(/url\("(polices\/[^"]+)"\)/g, (_, f) => `url("data:font/woff2;base64,${lis(f, 'base64')}")`)
const js = lis('app.js', 'utf8').replace(/reference\/icone-inscriptions\.png/, () => `data:image/png;base64,${lis('reference/icone-inscriptions.png', 'base64')}`)
fs.writeFileSync(new URL('direction-remaniee.html', d), `<!doctype html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Prototype : direction remaniée des Outils</title><style>${css}</style></head><body><div id="app"></div><script>${lis('themes.js', 'utf8')}</script><script>${js}</script></body></html>\n`)
