import { HeadingText } from '../components/HeadingText'
import { Link } from 'react-router-dom'
import { ClosingCta } from '../components/ClosingCta'
import { AssemblyGallery } from '../components/AssemblyGallery'
import { Hero } from '../components/Hero'
import { Workflow } from '../components/Workflow'
import { publicUrl } from '../config'
import { useLanguage } from '../i18n/LanguageContext'

export function HomePage() {
  const { copy } = useLanguage()
  const plate = copy.home.plate
  return (
    <>
      <Hero />
      <nav className="reading-nav page-shell" aria-label={plate.contents}>
        <a href="#motor-mount">{plate.nav}</a>
        <a href="#assemblies">{copy.home.hero.action}</a>
        <a href="#workflow">{copy.home.workflow.title}</a>
        <Link to="/docs#files">{copy.docs.files.title}</Link>
      </nav>
      <section id="motor-mount" className="section-pad case-study" aria-labelledby="plate-title">
        <div className="page-shell">
          <div className="section-heading-row">
            <h2 id="plate-title"><HeadingText>{plate.title}</HeadingText></h2>
          </div>
          <div className="plate-spread">
            <div>
              <h3>{plate.requestLabel}</h3>
              <blockquote>{plate.request}</blockquote>
              <h3>{plate.checkLabel}</h3>
              <dl className="inspection-notes">
                {plate.checks.map(item => (
                  <div key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>
                ))}
              </dl>
            </div>
            <figure>
              <img loading="lazy" width={1440} height={858} src={publicUrl('media/motor-mount-autocad.webp')} alt={plate.alt} />
              <figcaption>{plate.caption}</figcaption>
              <Link className="text-link" to="/product#product-video">{plate.watch}</Link>
            </figure>
          </div>
        </div>
      </section>
      <AssemblyGallery />
      <Workflow />
      <ClosingCta />
    </>
  )
}
