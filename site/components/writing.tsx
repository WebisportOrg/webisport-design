// Une commande, un extrait de code ou une demande, à copier tel quel, dans les pages écrites à la main.
import { typeset } from '../lib/typeset.ts'
import { Copy } from './example-frame.tsx'

export function Command({ code, label }: { code: string; label: string }) {
  return (
    <div className="site-command" data-copy>
      <pre className="site-code" tabIndex={0} role="group" aria-label={typeset(label)}>
        <code>{code}</code>
      </pre>
      <Copy what="Code" label={label} />
    </div>
  )
}
