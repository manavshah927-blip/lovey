import { useEffect, useRef, useState } from 'react'
import { Music2, VolumeX } from 'lucide-react'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    const handleError = () => { setUnavailable(true); setPlaying(false) }
    audio?.addEventListener('error', handleError)
    return () => audio?.removeEventListener('error', handleError)
  }, [])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    try {
      await audio.play()
      setUnavailable(false)
      setPlaying(true)
    } catch {
      setUnavailable(true)
      setPlaying(false)
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/audio/romantic.wav" loop preload="none" />
      <button className={`music-toggle${playing ? ' is-playing' : ''}`} onClick={toggle} aria-label={playing ? 'Turn music off' : 'Turn music on'} title={unavailable ? 'Add your music file at public/audio/romantic.wav' : playing ? 'Turn music off' : 'Turn music on'}>
        {playing ? <Music2 size={16} /> : <VolumeX size={16} />}<span>{playing ? 'Music on' : unavailable ? 'Add music' : 'Music off'}</span>
      </button>
    </>
  )
}
