import { motion } from 'framer-motion'

const pieces = Array.from({ length: 32 }, (_, index) => ({
  left: `${(index * 53 + 7) % 100}%`,
  delay: (index % 8) * 0.045,
  rotation: index * 71,
  hue: [337, 354, 42, 284, 18][index % 5],
}))

export default function Confetti() {
  return <div className="confetti-layer" aria-hidden="true">{pieces.map((piece, index) => (
    <motion.i key={index} style={{ left: piece.left, backgroundColor: `hsl(${piece.hue} 78% 72%)` }} initial={{ y: -30, opacity: 0, rotate: 0 }} animate={{ y: '105vh', opacity: [0, 1, 1, 0], rotate: piece.rotation }} transition={{ duration: 2.7 + index % 5 * 0.2, delay: piece.delay, ease: 'easeIn' }} />
  ))}</div>
}
