import { HeadingText } from '../components/HeadingText'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { publicUrl } from '../config'
import { useLanguage } from '../i18n/LanguageContext'
import { interior } from '../i18n/interior'

export function AboutPage() {
  const { copy, language } = useLanguage()
  const text = interior[language]
  const [view, setView] = useState(0)
  return (
    <article className="about-feature">
      <header className="about-opening page-shell">
        <div className="inner-intro"><h1>{text.aboutTitle}</h1><p>{text.aboutIntro}</p></div>
        <figure className="about-object">
          <img width={1120} height={740} src={publicUrl('media/exploded-bearing.webp')} alt={copy.home.gallery.bearing.name} />
          <figcaption>{copy.home.gallery.bearing.note}</figcaption>
        </figure>
      </header>
      <section className="about-essay page-shell">
        <div><h2><HeadingText>{text.storyTitle}</HeadingText></h2><p>{text.aboutRead}</p></div>
        <div className="story-roles">{text.story.map(([role, body]) =>
          <section key={role}><h3>{role}</h3><p>{body}</p></section>)}</div>
      </section>
      <section className="about-comparison">
        <div className="page-shell">
          <div className="comparison-tools"><h2>{copy.home.workflow.title}</h2>
            <div role="group" aria-label={copy.home.workflow.title}>{text.views.map((label, i) =>
              <button type="button" key={label} aria-pressed={i === view} onClick={() => setView(i)}>{label}</button>)}</div>
          </div>
          <figure>
            <img src={publicUrl(view ? 'media/bearing-section-desktop.webp' : 'media/bearing-workspace.webp')} alt={text.captions[view]} />
            <figcaption>{text.captions[view]}</figcaption>
          </figure>
          <Link className="text-link section-link" to="/product">{copy.actions.viewProduct}</Link>
        </div>
      </section>
    </article>
  )
}
