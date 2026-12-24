// Le Glossaire (récit 16), généré depuis le `GLOSSARY.md` du dépôt : chaque terme a son ancre.
import type { Metadata } from 'next'
import { anchorOf } from '../../../coherence/doc.ts'
import { PageSection, PageTitle, ReadingPage } from '../../components/reading-page.tsx'
import { TERMS } from '../../lib/data.ts'

export const metadata: Metadata = { title: 'Glossaire' }

export default function Glossary() {
  const sections = [...new Set(TERMS.map((t) => t.section))].map((title) => ({
    title,
    // Un terme et une section peuvent porter le même nom : le préfixe les sépare.
    anchor: `section-${anchorOf(title)}`,
  }))
  return (
    <ReadingPage
      current="/glossaire/"
      toc={sections.map((s) => [s.anchor, s.title])}
      head={
        <PageTitle
          title="Glossaire"
          summary="Les mots du design system, et ceux qu’ils remplacent. Le site, les Fiches et le code emploient ceux-ci."
        />
      }
    >
      {sections.map((s) => (
        <PageSection key={s.anchor} section={s}>
          <dl className="site-glossary">
            {TERMS.filter((t) => t.section === s.title).map((t) => (
              <div key={t.anchor}>
                <dt id={t.anchor}>{t.name}</dt>
                <dd className="site-prose" dangerouslySetInnerHTML={{ __html: t.definition }} />
                {t.avoid && <dd className="site-glossary__avoid">À éviter : {t.avoid}</dd>}
              </div>
            ))}
          </dl>
        </PageSection>
      ))}
    </ReadingPage>
  )
}
