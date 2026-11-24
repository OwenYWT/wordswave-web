import { HeadingText } from '../components/HeadingText'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { interior } from '../i18n/interior'

export function DocsPage() {
  const { copy, language } = useLanguage()
  const docs = copy.docs
  const text = interior[language]
  const [copyState, setCopyState] = useState<'copy' | 'copied' | 'failed'>('copy')
  async function copyEdit() {
    try {
      await navigator.clipboard.writeText(text.edit)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }
  return (
    <div className="page-shell handbook">
      <header className="inner-intro"><h1>{docs.hero.title}</h1><p>{docs.hero.support}</p></header>
      <nav className="handbook-nav" aria-label={text.contents}>
        <strong>{text.contents}</strong>
        {docs.steps.map((step, i) => <a href={`#step-${i + 1}`} key={i}>{step.title}</a>)}
        <a href="#files">{docs.files.title}</a>
      </nav>
      <article className="handbook-body">
        <h2><HeadingText>{docs.title}</HeadingText></h2>
        <ol className="handbook-steps">
          {docs.steps.map((step, i) => <li id={`step-${i + 1}`} key={i}>
            <h3>{step.title}</h3><p>{step.description}</p>
            {i === 1 && <div className="request-slip">
              <div><strong>{text.sample}</strong><button type="button" onClick={copyEdit}>{text.copy}</button></div>
              <blockquote>{text.edit}</blockquote>
              <span role="status">{copyState !== 'copy' && text[copyState]}</span>
            </div>}
            {i === 2 && <figure className="thickness-change">
              <div><span>{text.before}</span><strong>2 mm</strong><i /></div>
              <div><span>{text.after}</span><strong>3 mm</strong><i /></div>
              <figcaption>{text.preserved}</figcaption>
            </figure>}
          </li>)}
        </ol>
        <section id="files"><h2>{docs.files.title}</h2><p>{docs.files.intro}</p>
          <dl className="inspection-notes">{docs.files.items.map(item =>
            <div key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>)}</dl>
        </section>
        <Link className="text-link section-link" to="/product#product-video">{copy.home.plate.watch}</Link>
      </article>
    </div>
  )
}
