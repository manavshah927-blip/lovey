import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import WelcomeScreen from './components/WelcomeScreen.jsx'
import GiftBox from './components/GiftBox.jsx'
import GiftModal from './components/GiftModal.jsx'
import LoveLetter from './components/LoveLetter.jsx'
import PhotoGallery from './components/PhotoGallery.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import FinalSurprise from './components/FinalSurprise.jsx'
import FloatingHearts from './components/FloatingHearts.jsx'
import Confetti from './components/Confetti.jsx'
import { gifts } from './data/gifts.js'
import { loveLetter } from './data/letter.js'

const steps = ['Welcome', 'Surprises', 'Love letter', 'Memories', 'Finale']

function playGiftChime() {
  const AudioContext = window.AudioContext || window.webkitAudioContext
  if (!AudioContext) return
  const context = new AudioContext()
  const now = context.currentTime
  ;[659.25, 830.61, 987.77].forEach((frequency, index) => {
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.value = frequency
    gain.gain.setValueAtTime(0.0001, now + index * 0.09)
    gain.gain.exponentialRampToValueAtTime(0.12, now + index * 0.09 + 0.025)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.09 + 0.32)
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start(now + index * 0.09)
    oscillator.stop(now + index * 0.09 + 0.34)
  })
  window.setTimeout(() => context.close(), 900)
}

export default function App() {
  const [step, setStep] = useState(0)
  const [openedGifts, setOpenedGifts] = useState([])
  const [activeGift, setActiveGift] = useState(null)
  const [photos, setPhotos] = useState([])
  const [confetti, setConfetti] = useState(false)
  const uploadedUrls = useRef([])

  useEffect(() => () => uploadedUrls.current.forEach((url) => URL.revokeObjectURL(url)), [])

  const uploadPhotos = (event) => {
    const files = Array.from(event.target.files || [])
      .filter((file) => file.type.startsWith('image/'))
      .slice(0, Math.max(0, 6 - photos.length))
    const additions = files.map((file) => {
      const url = URL.createObjectURL(file)
      uploadedUrls.current.push(url)
      return { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, url, caption: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ') }
    })
    if (additions.length) setPhotos((current) => [...current, ...additions].slice(0, 6))
    event.target.value = ''
  }

  const openGift = (gift) => {
    setActiveGift(gift)
    playGiftChime()
    if (!openedGifts.includes(gift.id)) {
      const updated = [...openedGifts, gift.id]
      setOpenedGifts(updated)
      if (updated.length === gifts.length) {
        setConfetti(true)
        window.setTimeout(() => setConfetti(false), 3500)
      }
    }
  }

  return (
    <main className="app-shell">
      <FloatingHearts />
      <div className="page-glow glow-left" /><div className="page-glow glow-right" />
      <header className="site-header">
        <button className="brand-mark" onClick={() => setStep(0)} aria-label="Back to welcome"><span><Heart size={16} fill="currentColor" /></span> little pink dream</button>
        <nav className="step-nav" aria-label="Surprise navigation">
          {steps.map((label, index) => (
            <button className={`step-link${step === index ? ' active' : ''}${step > index ? ' completed' : ''}`} key={label} onClick={() => setStep(index)} aria-current={step === index ? 'step' : undefined}>
              <span className="step-dot">{step > index ? '✓' : String(index + 1)}</span><span className="step-label">{label}</span>
            </button>
          ))}
        </nav>
        <MusicPlayer />
      </header>
      <div className="progress-track"><motion.span animate={{ width: `${(step / (steps.length - 1)) * 100}%` }} transition={{ duration: 0.45 }} /></div>
      <div className="content-wrap">
        <AnimatePresence mode="wait">
          {step === 0 && <WelcomeScreen onStart={() => setStep(1)} />}
          {step === 1 && <motion.section className="dashboard-screen screen" key="dashboard" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.35 }}>
            <div className="section-heading dashboard-heading">
              <span className="eyebrow"><Sparkles size={13} /> YOUR LITTLE SURPRISE BOXES</span>
              <h1>Yayyy! You are here! <span>💕</span></h1>
              <p>Six tiny reasons to smile. Pick whichever one is calling your name.</p>
            </div>
            <div className="gift-progress"><span className="progress-hearts">{Array.from({ length: gifts.length }, (_, i) => <Heart key={i} size={14} fill={i < openedGifts.length ? 'currentColor' : 'none'} />)}</span><span>{openedGifts.length} of {gifts.length} little gifts opened</span><div className="mini-progress"><i style={{ width: `${openedGifts.length / gifts.length * 100}%` }} /></div></div>
            <div className="gift-grid">{gifts.map((gift, index) => <GiftBox key={gift.id} gift={gift} index={index} opened={openedGifts.includes(gift.id)} onClick={() => openGift(gift)} />)}</div>
            <div className="dashboard-footer"><span>Good things are meant to be unwrapped slowly <span>♡</span></span><button className="button button-primary" onClick={() => setStep(2)}>A letter for you <span>→</span></button></div>
          </motion.section>}
          {step === 2 && <LoveLetter text={loveLetter} onBack={() => setStep(1)} onNext={() => setStep(3)} />}
          {step === 3 && <PhotoGallery photos={photos} onUpload={uploadPhotos} onCaptionChange={(id, caption) => setPhotos((current) => current.map((photo) => photo.id === id ? { ...photo, caption } : photo))} onBack={() => setStep(2)} onNext={() => setStep(4)} />}
          {step === 4 && <FinalSurprise onBack={() => setStep(3)} />}
        </AnimatePresence>
      </div>
      <footer className="site-footer"><span>made with <span>♥</span> just for you</span><span className="footer-divider">·</span><span>a little pink dream <span>✦</span></span></footer>
      <GiftModal gift={activeGift} onClose={() => setActiveGift(null)} photos={photos} onUpload={uploadPhotos} />
      {confetti && <Confetti />}
    </main>
  )
}
