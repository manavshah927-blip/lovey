import { motion } from 'framer-motion'

const hearts = Array.from({ length: 14 }, (_, index) => ({
  left: `${(index * 37 + 8) % 100}%`,
  delay: `${(index % 7) * -1.7}s`,
  duration: `${12 + (index % 5) * 2}s`,
  size: `${12 + (index % 4) * 7}px`,
}))

export default function FloatingHearts() {
  return (
    <div className="ambient-hearts" aria-hidden="true">
      {hearts.map((heart, index) => (
        <motion.span
          key={index}
          className="ambient-heart"
          style={{ left: heart.left, fontSize: heart.size }}
          initial={{ y: '110vh', opacity: 0 }}
          animate={{ y: '-12vh', opacity: [0, 0.62, 0.62, 0] }}
          transition={{ duration: Number.parseFloat(heart.duration), delay: Number.parseFloat(heart.delay), repeat: Infinity, ease: 'linear' }}
        >{index % 3 === 0 ? '✿' : '♡'}</motion.span>
      ))}
    </div>
  )
}
