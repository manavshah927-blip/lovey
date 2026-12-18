import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import CartoonCharacters from './CartoonCharacters.jsx'

export default function WelcomeScreen({ onStart }) {
  return (
    <motion.section className="welcome-screen screen" key="welcome" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.45 }}>
      <div className="welcome-copy">
        <motion.span className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><Sparkles size={14} /> A LITTLE SOMETHING JUST FOR YOU</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>Hey Beautiful! <span>💗</span></motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.18 }}>Someone has created a little magical world just for you...</motion.p>
        <motion.button className="button button-primary welcome-button" onClick={onStart} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
          Open Your Surprise <span aria-hidden="true">🎁</span><ArrowRight size={17} />
        </motion.button>
        <div className="welcome-footnote"><span>made with</span> <span className="tiny-heart">♥</span> <span>and a little bit of magic</span></div>
      </div>
      <div className="welcome-art">
        <div className="art-halo" />
        <span className="art-flower flower-a">✿</span><span className="art-flower flower-b">✿</span><span className="art-star star-a">✦</span><span className="art-star star-b">✧</span>
        <CartoonCharacters />
        <motion.div className="hero-gift" animate={{ y: [0, -7, 0], rotate: [0, 1, 0] }} transition={{ duration: 3, repeat: Infinity }}>
          <div className="hero-gift-lid"><span /></div><div className="hero-gift-box"><i /></div>
        </motion.div>
        <span className="art-caption">a tiny gift for you</span>
      </div>
    </motion.section>
  )
}
