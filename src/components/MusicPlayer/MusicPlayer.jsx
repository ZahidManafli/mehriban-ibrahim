import { useEffect, useRef, useState } from 'react'
import './MusicPlayer.css'

export default function MusicPlayer({ autoPlay = false }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!autoPlay) return
    const audio = audioRef.current
    if (!audio) return

    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => {
        // browser blocked autoplay (no recent user gesture) - the
        // visitor can still start it with the floating button
        setPlaying(false)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    return () => {
      audioRef.current?.pause()
    }
  }, [])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return

    try {
      if (playing) {
        audio.pause()
        setPlaying(false)
      } else {
        await audio.play()
        setPlaying(true)
      }
    } catch {
      // audio file missing or blocked by the browser - keep the UI usable
      setPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} loop src="/audio/background-music.mp3" />
      <button
        type="button"
        className={`music-player ${playing ? 'is-playing' : ''}`}
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
        </svg>
      </button>
    </>
  )
}
