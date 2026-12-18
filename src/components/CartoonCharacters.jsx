import { motion } from 'framer-motion'

export default function CartoonCharacters({ compact = false }) {
  return (
    <motion.div className={`friends-scene${compact ? ' friends-compact' : ''}`} aria-label="A playful original cartoon cat and mouse">
      <motion.div className="cat-friend" animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}>
        <span className="cat-ear cat-ear-left" /><span className="cat-ear cat-ear-right" />
        <span className="cat-face"><i className="cat-eye eye-left" /><i className="cat-eye eye-right" /><i className="cat-nose" /><i className="cat-mouth" /><i className="cat-whisker whisker-left" /><i className="cat-whisker whisker-right" /></span>
        <span className="cat-body" /><span className="cat-tail" />
      </motion.div>
      <motion.div className="mouse-friend" animate={{ y: [0, -5, 0], rotate: [0, -3, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}>
        <span className="mouse-ear mouse-ear-left" /><span className="mouse-ear mouse-ear-right" />
        <span className="mouse-face"><i className="mouse-eye eye-left" /><i className="mouse-eye eye-right" /><i className="mouse-nose" /><i className="mouse-smile" /></span>
        <span className="mouse-body" /><span className="mouse-tail" />
      </motion.div>
      {!compact && <span className="friends-sparkle sparkle-one">✦</span>}
      {!compact && <span className="friends-sparkle sparkle-two">♡</span>}
    </motion.div>
  )
}
