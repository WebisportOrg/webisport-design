// PROTOTYPE. Les Thèmes viennent de la vraie règle de dérivation ; les teintes ajoutées ici sont PROVISOIRES (Question #61).
import { Hct, argbFromHex, hexFromArgb } from '../../packages/design/node_modules/@material/material-color-utilities/index.js'
import fs from 'node:fs'
import { deriveTheme } from '../../packages/design/src/theme/index.ts'
import { contrast } from '../../packages/design/src/theme/contrast.ts'
const T = {
  jaune: ['Jaune et bleu nuit', '#eec21b', '#162657'],
  rouge: ['Rouge proche de l’erreur', '#d81b3f', '#f2c14e'],
  vert: ['Vert et blanc', '#0e7c3a', '#f4f4f4'],
  grenat: ['Rouge foncé et blanc (fictif, à ajouter)', '#8f1a24', '#ffffff'],
}
const tone = (hex, t, cmax = 200) => { const h = Hct.fromInt(argbFromHex(hex)); return hexFromArgb(Hct.from(h.hue, Math.min(h.chroma, cmax), t).toInt()) }
const inkOn = (hex, bg, min = 5) => { const h = Hct.fromInt(argbFromHex(hex)); for (let t = Math.min(h.tone, 45); t > 0; t -= 0.5) { const x = hexFromArgb(Hct.from(h.hue, h.chroma, t).toInt()); if (contrast(x, bg) >= min) return x } return '#15191e' }
const out = {}
for (const [id, [name, a, b]] of Object.entries(T)) {
  const r = deriveTheme(a, b)
  const tint = tone(r.chrome, 92, 16), tint2 = tone(r.chrome, 86, 24)
  out[id] = { name, vars: { chrome: r.chrome, 'on-chrome': r.onChrome, accent: r.accent, 'on-accent': r.onAccent, 'colored-text': r.coloredText,
    'club-tint': tint, 'club-tint-strong': tint2, 'club-ink': inkOn(r.chrome, tint2),
    'chart-1': r.chrome, 'chart-2': tone(r.chrome, 58, 60), 'chart-3': tone(r.chrome, 78, 40) } }
}
fs.writeFileSync(new URL('./themes.js', import.meta.url), `// Généré par themes.mjs. PROTOTYPE.\nwindow.THEMES=${JSON.stringify(out, null, 1)}\n`)
console.log(JSON.stringify(out, null, 1))
