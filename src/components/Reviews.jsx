import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Reviews() {
  const [current, setCurrent] = useState(0)
  const reviews = siteConfig.reviews

  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length)
  const next = () => setCurrent((c) => (c + 1) % reviews.length)

  return (
    <section className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Red glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#D72638]/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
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
              Testimonios
            </span>
            <span className="h-px w-10 bg-[#D72638]" />
          </div>
          <h2
            className="text-5xl md:text-7xl font-heading text-[#F5F0EB] leading-none mb-4"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            LO QUE DICEN <span className="text-[#D72638]">NUESTROS CLIENTES</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            {'★★★★★'.split('').map((s, i) => (
              <span key={i} className="text-[#FF6B35] text-2xl">{s}</span>
            ))}
            <span className="text-[#C8C8C8] ml-3 text-sm">5.0 · Google Reviews</span>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4 }}
                className="bg-[#111111] border border-white/5 p-10 rounded-2xl"
              >
                {/* Quote mark */}
                <div
                  className="text-7xl text-[#D72638]/30 font-heading leading-none mb-4 select-none"
                  style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                >
                  "
                </div>

                <p
                  className="text-[#F5F0EB] text-lg md:text-xl leading-relaxed mb-8 italic"
                  style={{ fontFamily: 'Raleway, sans-serif' }}
                >
                  {reviews[current].text}
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <div className="text-[#F5F0EB] font-semibold">{reviews[current].name}</div>
                    <div className="text-[#C8C8C8] text-sm">{reviews[current].date}</div>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: reviews[current].rating }).map((_, i) => (
                      <span key={i} className="text-[#FF6B35] text-lg">★</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-[#D72638]/40 hover:border-[#D72638] hover:bg-[#D72638]/10 text-[#D72638] flex items-center justify-center transition-all duration-200"
            >
              ←
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-6 h-2 bg-[#D72638]'
                      : 'w-2 h-2 bg-[#C8C8C8]/30 hover:bg-[#C8C8C8]/60'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-[#D72638]/40 hover:border-[#D72638] hover:bg-[#D72638]/10 text-[#D72638] flex items-center justify-center transition-all duration-200"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
