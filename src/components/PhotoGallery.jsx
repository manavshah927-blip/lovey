import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Heart, ImagePlus, X } from 'lucide-react'

const colors = ['photo-peach', 'photo-lilac', 'photo-rose', 'photo-cream']

export default function PhotoGallery({ photos, onUpload, onCaptionChange, onBack, onNext }) {
  const [selected, setSelected] = useState(null)
  const inputRef = useRef(null)

  return (
    <motion.section className="gallery-screen screen" key="gallery" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.35 }}>
      <div className="section-heading gallery-heading">
        <span className="eyebrow">LITTLE MOMENTS, BIG SMILES</span>
        <h1>Your memory <span>garden</span></h1>
        <p>A cosy corner for the moments you want to keep close.</p>
      </div>
      <input ref={inputRef} className="visually-hidden" type="file" accept="image/*" multiple onChange={onUpload} />
      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <motion.article className={`photo-card ${colors[index % colors.length]}`} key={photo.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} whileHover={{ y: -6, rotate: index % 2 ? 1 : -1 }}>
            <button className="photo-open" onClick={() => setSelected(photo)} aria-label={`Enlarge ${photo.caption || 'photo'}`}>
              <img src={photo.url} alt={photo.caption || 'A happy memory'} />
              <span className="photo-heart">♡</span>
            </button>
            <label className="caption-field"><Heart size={12} /> <input value={photo.caption} maxLength={70} onChange={(event) => onCaptionChange(photo.id, event.target.value)} aria-label="Photo caption" placeholder="Add a little caption..." /></label>
          </motion.article>
        ))}
        {Array.from({ length: Math.max(0, 3 - photos.length) }, (_, index) => (
          <motion.button className={`photo-placeholder ${colors[(photos.length + index) % colors.length]}`} key={`placeholder-${index}`} onClick={() => inputRef.current?.click()} whileHover={{ y: -5, rotate: index % 2 ? 1 : -1 }}>
            <span className="placeholder-art" aria-hidden="true">{['🌷', '☁️', '🦋'][index]}</span>
            <strong>{['A happy little moment', 'Your favourite place', 'A day to remember'][index]}</strong>
            <span>tap to add your photo <ImagePlus size={12} /></span>
          </motion.button>
        ))}
        {photos.length < 6 && (
          <motion.button className="photo-add-card" onClick={() => inputRef.current?.click()} whileHover={{ scale: 1.035 }} whileTap={{ scale: 0.97 }}>
            <span className="photo-add-icon"><ImagePlus size={21} /></span><strong>Add a memory</strong><span>Choose a photo from your device</span>
          </motion.button>
        )}
      </div>
      <div className="screen-actions"><button className="button button-quiet" onClick={onBack}><ArrowLeft size={16} /> Love letter</button><button className="button button-primary" onClick={onNext}>One last thing <ArrowRight size={16} /></button></div>
      <AnimatePresence>
        {selected && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
          <button className="icon-button lightbox-close" aria-label="Close photo" onClick={() => setSelected(null)}><X size={20} /></button>
          <motion.img src={selected.url} alt={selected.caption || 'A happy memory'} initial={{ scale: 0.92 }} animate={{ scale: 1 }} onClick={(event) => event.stopPropagation()} />
          {selected.caption && <p>{selected.caption}</p>}
        </motion.div>}
      </AnimatePresence>
    </motion.section>
  )
}
