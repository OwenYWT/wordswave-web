import { Link, useSearchParams } from 'react-router-dom'
import { publicUrl } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import { interior } from '../i18n/interior'

const parts = [
  { id: 'bracket', image: 'case-bracket.webp', example: 'mounting-bracket' },
  { id: 'jig', image: 'case-jig.webp', example: 'alignment-jig' },
  { id: 'enclosure', image: 'case-enclosure.webp', example: 'electronics-enclosure' },
  { id: 'coupling', image: 'exploded-coupling.webp', example: '' },
]

export function UseCasesPage() {
  const { copy, language } = useLanguage()
  const text = interior[language]
  const [params, setParams] = useSearchParams()
  const active = Math.max(0, parts.findIndex(part => part.id === params.get('part')))
  const part = parts[active]
  const example = copy.cadExamples.find(item => item.id === part.example)
  return (
    <section className="page-shell case-catalog">
      <header className="inner-intro"><h1>{text.caseTitle}</h1></header>
      <div className="catalog-switch" role="group" aria-label={copy.nav.useCases}>
        {parts.map((entry, index) => <button key={entry.id} type="button" aria-pressed={index === active}
          onClick={() => setParams({ part: entry.id }, { replace: true, preventScrollReset: true })}>{text.cases[index]}</button>)}
      </div>
      <article className="catalog-sheet" aria-labelledby="case-heading">
        <figure className="catalog-figure">
          <img src={publicUrl('media/' + part.image)} alt={text.cases[active]} width={1120} height={740} />
          <figcaption><span>{text.sketch}</span><span>{example?.envelope ?? copy.home.gallery.coupling.name}</span></figcaption>
        </figure>
        <div className="catalog-details">
          <h2 id="case-heading">{text.cases[active]}</h2><p>{text.briefs[active]}</p>
          <h3>{text.dimensions}</h3>
          {example ? <dl className="case-parameters">{example.parameters.map(row =>
            <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl> : <p>{text.couplingDimensions}</p>}
          <h3>{text.review}</h3><p>{copy.useCases.items[active].description}</p>
        </div>
        <div className="catalog-request"><h3>{text.request}</h3><blockquote>{example?.prompt ?? text.couplingRequest}</blockquote>
          {example ? <Link className="text-link" to={`/product?part=${example.id}#preview`}>{text.related}</Link> :
            <a className="text-link" href={publicUrl('media/exploded-coupling.mp4')}>{text.teardown}</a>}
        </div>
      </article>
    </section>
  )
}
