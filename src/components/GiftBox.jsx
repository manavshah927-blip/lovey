import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export default function GiftBox({ gift, index, opened, onClick }) {
  return (
    <motion.button className={`gift-card${opened ? ' gift-opened' : ''}`} onClick={onClick} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07 }} whileHover={{ y: -7, scale: 1.025 }} whileTap={{ scale: 0.96 }}>
      <span className="gift-number">{String(index + 1).padStart(2, '0')}</span>
      <motion.span className="gift-emoji" animate={{ rotate: opened ? [0, -8, 8, 0] : [0, -3, 3, 0] }} transition={{ duration: opened ? 0.6 : 3.5, repeat: opened ? 0 : Infinity, repeatDelay: 1.5 }}>{gift.emoji}</motion.span>
      <span className="gift-title">{gift.title}</span>
      <span className="gift-hint">{opened ? 'Open again' : 'Tap to unwrap'} <span>↗</span></span>
      {opened && <span className="gift-check"><Check size={12} /></span>}
    </motion.button>
  )
}
