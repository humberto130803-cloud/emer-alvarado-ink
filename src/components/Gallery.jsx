import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  // Add client's own photo as first item
  const allItems = [
    { url: '/logo.jpg', style: 'Arte Original' },
    ...siteConfig.gallery,
  ]

  return (
    <section id="galeria" className="py-24 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-10 bg-[#D72638]" />
            <span className="text-[#D72638] text-sm font-semibold tracking-[0.3em] uppercase">
              Portafolio
            </span>
            <span className="h-px w-10 bg-[#D72638]" />
          </div>
          <h2
            className="text-5xl md:text-7xl font-heading text-[#F5F0EB] leading-none"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            NUESTRA <span className="text-[#D72638]">GALERÍA</span>
          </h2>
          <p className="text-[#C8C8C8] mt-4 max-w-xl mx-auto">
            Cada pieza cuenta una historia. Explora nuestro trabajo y encuentra inspiración para tu próximo tatuaje.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {allItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              className="break-inside-avoid"
            >
              <div
                className="relative group cursor-pointer overflow-hidden rounded-xl"
                style={{ WebkitTransform: 'translateZ(0)' }}
                onClick={() => setSelected(item)}
              >
                <img
                  src={item.url}
                  alt={item.style}
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  style={{ display: 'block' }}
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#D72638]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span
                    className="text-sm font-heading text-white tracking-wider bg-[#D72638] px-3 py-1 rounded-full"
                    style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                  >
                    {item.style}
                  </span>
                </div>
                {/* Zoom icon */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/10 backdrop-blur-sm rounded-full p-2 text-white text-sm">⊕</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-[#C8C8C8] mb-4">¿Quieres tu propio diseño personalizado?</p>
          <a
            href={siteConfig.business.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#D72638] hover:bg-[#FF6B35] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 tracking-wide"
          >
            ¡Agenda tu consulta gratis!
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.url}
                alt={selected.style}
                className="w-full rounded-2xl object-contain max-h-[80vh]"
              />
              <div className="absolute bottom-4 left-4 bg-[#D72638] text-white px-4 py-2 rounded-full font-heading tracking-wider" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                {selected.style}
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full w-10 h-10 flex items-center justify-center backdrop-blur-sm transition-colors text-lg"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
