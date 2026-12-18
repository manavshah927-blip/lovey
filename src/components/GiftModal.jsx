import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ImagePlus, X } from 'lucide-react'
import { compliments } from '../data/gifts.js'

export default function GiftModal({ gift, onClose, photos, onUpload }) {
  const [complimentIndex, setComplimentIndex] = useState(Math.floor(Math.random() * compliments.length))
  if (!gift) return null

  return (
    <AnimatePresence>
      <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
        <motion.div className="gift-modal glass-card" role="dialog" aria-modal="true" aria-labelledby="gift-modal-title" initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.96 }} onClick={(event) => event.stopPropagation()}>
          <button className="icon-button modal-close" aria-label="Close gift" onClick={onClose}><X size={19} /></button>
          <span className="modal-sparkle">✦ &nbsp; a little gift for you &nbsp; ✦</span>
          <motion.div className="modal-emoji" initial={{ scale: 0.5, rotate: -12 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 230, damping: 12 }}>{gift.emoji}</motion.div>
          <h2 id="gift-modal-title">{gift.title}</h2>
          <p className="modal-message">{gift.message}</p>
          {gift.id === 'compliment' ? (
            <div className="compliment-note">
              <p>{compliments[complimentIndex]}</p>
              <button className="text-button" onClick={() => setComplimentIndex((complimentIndex + 1) % compliments.length)}>Another little note ✨</button>
            </div>
          ) : (
            <p className="modal-note">{gift.note}</p>
          )}
          {gift.id === 'memory' && (
            <div className="memory-upload">
              <label className="button button-soft upload-button"><ImagePlus size={16} /> Add a favourite photo<input type="file" accept="image/*" multiple onChange={onUpload} /></label>
              <span>{photos.length ? `${photos.length} ${photos.length === 1 ? 'memory' : 'memories'} tucked away 💗` : 'Your photos stay on this device.'}</span>
            </div>
          )}
          <button className="button button-primary modal-done" onClick={onClose}>That made me smile <span>♡</span></button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
