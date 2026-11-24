import { Link, useSearchParams } from 'react-router-dom'
import { EvidenceGrid } from '../components/EvidenceGrid'
import { ProductDemo } from '../components/ProductDemo'
import { ProductVideo } from '../components/ProductVideo'
import { workspaceUrl } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import { interior } from '../i18n/interior'

export function ProductPage() {
  const { copy, language } = useLanguage()
  const [params] = useSearchParams()
  const text = interior[language]
  return (
    <>
      <section className="product-lead">
        <div className="page-shell product-lead-inner">
          <div className="inner-intro">
            <h1>{language === 'zh' ? copy.product.hero.title.split('，').map(line => <span key={line}>{line}</span>) : copy.product.hero.title}</h1>
            <p>{text.productIntro}</p>
            <a className="inner-button" href={workspaceUrl}>{text.workspace}</a>
          </div>
          <ProductVideo />
        </div>
      </section>
      <nav className="page-shell reading-nav" aria-label={text.contents}>
        <a href="#preview">{text.preview}</a><a href="#evidence">{text.inspect}</a>
        <Link to="/use-cases">{copy.actions.viewUseCases}</Link>
      </nav>
      <ProductDemo key={params.get('part')} initialId={params.get('part')} />
      <EvidenceGrid />
    </>
  )
}
