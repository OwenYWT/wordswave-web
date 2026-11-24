import { ZoomIn } from 'lucide-react'
import { publicUrl } from '../config'
import { useLanguage } from '../i18n/LanguageContext'

export function Workflow() {
  const { copy } = useLanguage()
  const workflow = copy.home.workflow
  const imageUrl = publicUrl('media/bearing-section-desktop.webp')
  const desktop = workflow.desktop

  return (
    <section className="section-pad workflow-section" id="workflow" aria-labelledby="workflow-title">
      <div className="page-shell">
        <div className="workflow-heading-row">
          <h2 id="workflow-title">{workflow.title}</h2>
        </div>
        <figure className="workspace-capture">
          <a className="workspace-image" href={imageUrl} aria-label={desktop.enlarge}>
            <img alt={desktop.alt} width={1360} height={840} loading="lazy" src={imageUrl} />
            <ZoomIn aria-hidden="true" size={20} />
          </a>
          <figcaption>
            <h3>{desktop.title}</h3>
            <p>{desktop.description}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
