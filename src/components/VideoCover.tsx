import { Play } from 'lucide-react'

interface VideoCoverProps {
  poster: string
  label: string
  title: string
  onPlay: () => void
}

export function VideoCover({ poster, label, title, onPlay }: VideoCoverProps) {
  return (
    <button className="video-cover" type="button" onClick={onPlay} aria-label={`${label} · ${title}`}>
      <img src={poster} alt="" />
      <span><Play size={16} fill="currentColor" aria-hidden="true" />{label}</span>
    </button>
  )
}
