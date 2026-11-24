import { useRef, useState } from 'react'
import { publicUrl, workspaceUrl } from '../config'
import { VideoCover } from './VideoCover'
import { useLanguage } from '../i18n/LanguageContext'

const recordingUrl = publicUrl('media/bearing-section.mp4')
const poster = publicUrl('media/bearing-workspace.webp')
const chapterStarts = [0, 4, 6] as const

export function Hero() {
  const { copy } = useLanguage()
  const hero = copy.home.hero
  const player = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const [covered, setCovered] = useState(true)
  const [unavailable, setUnavailable] = useState(false)

  function playChapter(start: number) {
    const video = player.current
    if (!video) return
    setCovered(false)
    video.currentTime = start
    void video.play().catch(() => {
      // Native controls can resume playback if the browser interrupts a seek.
    })
  }

  return (
    <section aria-labelledby="hero-title" className="page-shell hero-stage">
      <div className="hero-intro">
        <h1 className="hero-title" id="hero-title">
          {hero.lines.map((line) => <span key={line}>{line}</span>)}
        </h1>
        <p>{hero.support}</p>
        <div className="hero-actions">
          <a className="ghost-cta" href={workspaceUrl}>{copy.actions.workspace}</a>
          <a className="text-link" href="#assemblies">{hero.action}</a>
        </div>
      </div>
      <figure className="demo-reel">
        <figcaption>{hero.filmTitle}</figcaption>
        <div className="video-stage">
          <video
            ref={player}
            id="workspace-reel"
            aria-label={hero.filmTitle}
            poster={poster}
            controls={!covered}
            playsInline
            preload="metadata"
            src={recordingUrl}
            onPlay={() => setCovered(false)}
            onError={() => setUnavailable(true)}
            onTimeUpdate={(event) => {
              const time = event.currentTarget.currentTime
              setActive(chapterStarts.filter((start) => start <= time).length - 1)
            }}
          />
          {covered && !unavailable && (
            <VideoCover poster={poster} label={hero.play} title={hero.filmTitle} onPlay={() => playChapter(0)} />
          )}
        </div>
        {unavailable ? (
          <a className="reel-fallback" href={recordingUrl}>{hero.openVideo}</a>
        ) : (
          <div className="reel-chapters" role="group" aria-label={hero.chaptersLabel}>
            {chapterStarts.map((start, index) => (
              <button
                key={start}
                type="button"
                aria-controls="workspace-reel"
                aria-current={active === index ? 'true' : undefined}
                onClick={() => playChapter(start)}
              >
                <time dateTime={`PT${start}S`}>0:{String(start).padStart(2, '0')}</time>
                {hero.chapters[index]}
              </button>
            ))}
          </div>
        )}
      </figure>
    </section>
  )
}
