import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Heart, Sparkles } from 'lucide-react'

export default function FinalSurprise({ onBack }) {
  const [smiled, setSmiled] = useState(false)
  return (
    <motion.section className="final-screen screen" key="final" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: 18 }} transition={{ duration: 0.4 }}>
      <div className="final-sparkles" aria-hidden="true"><span>✦</span><span>✧</span><span>♡</span><span>✦</span><span>✿</span></div>
      <span className="eyebrow"><Sparkles size={14} /> THE VERY LAST LITTLE SURPRISE</span>
      <h1>{smiled ? 'You did it! ' : 'One Last Thing... '}<span>💗</span></h1>
      <motion.div className="big-heart" animate={{ scale: [1, 1.09, 1], rotate: [0, -3, 3, 0] }} transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}><Heart size={74} fill="currentColor" strokeWidth={1.2} /></motion.div>
      <motion.p className="final-message" key={smiled ? 'smile' : 'message'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{smiled ? 'Your smile is my favourite gift! 💗' : 'You are one of the most beautiful reasons to smile. Keep smiling always! 💕'}</motion.p>
      <motion.button className="button button-primary final-button" onClick={() => setSmiled(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>{smiled ? 'You made my day 💖' : 'Send Me A Smile 😊'} {!smiled && <span>♡</span>}</motion.button>
      <button className="button button-quiet final-back" onClick={onBack}><ArrowLeft size={16} /> Back to the memories</button>
    </motion.section>
  )
}
