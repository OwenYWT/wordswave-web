import { HeadingText } from './HeadingText'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

export function EvidenceGrid() {
  const { copy } = useLanguage()
  const evidence = copy.product.evidence
  return (
    <section className="section-pad handoff" id="evidence" aria-labelledby="evidence-title">
      <div className="page-shell handoff-inner">
        <div><h2 id="evidence-title"><HeadingText>{evidence.title}</HeadingText></h2>
          <Link className="text-link" to="/docs#files">{copy.docs.files.title}</Link></div>
        <div>{evidence.items.map((item, index) => (
          <details key={index} open={index === 0}>
            <summary>{item.title}</summary><p>{item.description}</p>
            <ul>{item.rows.map(row => <li key={row}>{row}</li>)}</ul>
          </details>
        ))}</div>
      </div>
    </section>
  )
}
