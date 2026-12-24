// Une commande, un extrait de code ou une demande, à copier tel quel, dans les pages écrites à la main.
import { typeset } from '../lib/typeset.ts'
import { Copy } from './example-frame.tsx'

/** Une commande se replie sans couper une option après son premier tiret. */
const unbroken = (code: string) =>
  code
    .split(/((?<= )--?\w[\w-]*)/)
    .map((part, i) => (i % 2 === 1 ? <span key={i}>{part}</span> : part))

export function Command({ code, label }: { code: string; label: string }) {
  return (
    <div className="site-command" data-copy>
      <pre className="site-code" role="group" aria-label={typeset(label)}>
        <code>{unbroken(code)}</code>
      </pre>
      <Copy what="Code" label={label} />
    </div>
  )
}
