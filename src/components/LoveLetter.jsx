import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Heart } from 'lucide-react'

export default function LoveLetter({ text, onBack, onNext }) {
  const [opened, setOpened] = useState(false)
  const [typed, setTyped] = useState('')

  useEffect(() => {
    if (!opened || typed.length >= text.length) return undefined
    const timer = window.setTimeout(() => setTyped(text.slice(0, typed.length + 2)), 18)
    return () => window.clearTimeout(timer)
  }, [opened, text, typed])

  return (
    <motion.section className="letter-screen screen" key="letter" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.35 }}>
      <div className="section-heading">
        <span className="eyebrow">A LITTLE NOTE FROM THE HEART</span>
        <h1>A letter for <span>you</span></h1>
        <p>Some things are nicer when they arrive in an envelope.</p>
      </div>
      <div className={`letter-stage${opened ? ' letter-is-open' : ''}`}>
        {!opened ? (
          <motion.button className="envelope" onClick={() => setOpened(true)} whileHover={{ y: -5, scale: 1.025 }} whileTap={{ scale: 0.98 }} aria-label="Open your letter">
            <span className="envelope-paper"><Heart size={30} fill="currentColor" /></span>
            <span className="envelope-flap" />
            <span className="envelope-seal">♥</span>
            <span className="envelope-instruction">tap to open your letter</span>
          </motion.button>
        ) : (
          <motion.article className="letter-paper" initial={{ opacity: 0, y: 28, rotateX: -8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
            <div className="letter-paper-top">A NOTE FOR YOU <span>♡</span></div>
            <p className="letter-copy">{typed}<span className="typing-cursor">▍</span></p>
            <motion.span className="letter-heart-float" animate={{ y: [-3, -17, -3], opacity: [0.45, 1, 0.45] }} transition={{ duration: 2.4, repeat: Infinity }}>♡</motion.span>
          </motion.article>
        )}
      </div>
      <div className="screen-actions"><button className="button button-quiet" onClick={onBack}><ArrowLeft size={16} /> Gifts</button><button className="button button-primary" onClick={onNext}>Next little moment <ArrowRight size={16} /></button></div>
    </motion.section>
  )
}
