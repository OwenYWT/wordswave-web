import { HeadingText } from './HeadingText'
import { useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { VideoCover } from './VideoCover'
import { publicUrl } from '../config'

const assemblies = ['bearing', 'coupling'] as const
type Assembly = (typeof assemblies)[number]

// Stop after each group of components has finished moving.
const stages = [
  { start: 0, stop: 0.08 },
  { start: 0.48, stop: 2.25 },
  { start: 2.65, stop: 4.55 },
  { start: 4.82, stop: 7.2 },
]

function AssemblyFilm({ assembly }: { assembly: Assembly }) {
  const { copy } = useLanguage()
  const gallery = copy.home.gallery
  const example = gallery[assembly]
  const video = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const [covered, setCovered] = useState(true)
  const [unavailable, setUnavailable] = useState(false)
  const poster = publicUrl(`media/exploded-${assembly}.webp`)

  function inspect(index: number) {
    const player = video.current
    if (!player) return
    setCovered(false)
    player.pause()
    player.currentTime = stages[index].stop
    setActive(index)
  }

  return (
    <div className="assembly-example">
      <figure className="assembly-film">
        {unavailable ? (
          <img alt={example.title} src={poster} width={1120} height={740} />
        ) : (
          <div className="video-stage">
            <video
              id="assembly-film"
              ref={video}
              aria-label={example.title}
              src={publicUrl(`media/exploded-${assembly}.mp4`)}
              poster={poster}
              preload="metadata"
              playsInline
              controls={!covered}
              onPlay={() => setCovered(false)}
              onError={() => setUnavailable(true)}
              onTimeUpdate={(event) => {
                const t = event.currentTarget.currentTime
                setActive(stages.filter((stage) => t >= stage.start).length - 1)
              }}
            />
            {covered && (
              <VideoCover
                poster={poster}
                label={gallery.play}
                title={example.title}
                onPlay={() => {
                  setCovered(false)
                  void video.current?.play().catch(() => {
                    // Native playback controls remain available.
                  })
                }}
              />
            )}
          </div>
        )}
        <figcaption>{example.note}</figcaption>
      </figure>
      <div className="assembly-inspection">
        <h3>{example.title}</h3>
        <p>{example.description}</p>
        <ol className="assembly-stages" aria-label={gallery.inspect}>
          {example.steps.map((step, index) => (
            <li key={step.title}>
              <button
                type="button"
                aria-controls={unavailable ? undefined : 'assembly-film'}
                aria-current={active === index ? 'step' : undefined}
                disabled={unavailable}
                onClick={() => inspect(index)}
              >
                <strong>{step.title}</strong>
                <span>{step.description}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export function AssemblyGallery() {
  const { copy } = useLanguage()
  const gallery = copy.home.gallery
  const [assembly, setAssembly] = useState<Assembly>('bearing')

  return (
    <section className="section-pad assembly-gallery" id="assemblies" aria-labelledby="assemblies-title">
      <div className="page-shell">
        <div className="workflow-heading-row">
          <h2 id="assemblies-title"><HeadingText>{gallery.title}</HeadingText></h2>
        </div>
        <div className="assembly-picker" role="group" aria-label={gallery.choose}>
          {assemblies.map((id) => (
            <button key={id} type="button" aria-pressed={id === assembly} onClick={() => setAssembly(id)}>
              {gallery[id].name}
            </button>
          ))}
        </div>
        <AssemblyFilm key={assembly} assembly={assembly} />
      </div>
    </section>
  )
}
