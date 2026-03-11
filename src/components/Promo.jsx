import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Promo() {
  return (
    <section className="py-20 bg-[#111111] relative overflow-hidden">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1472220625704-91e1462799b2?w=1200&q=80)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/60 to-[#111111]" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-10 bg-[#FF6B35]" />
            <span className="text-[#FF6B35] text-sm font-semibold tracking-[0.3em] uppercase">
              Promociones
            </span>
            <span className="h-px w-10 bg-[#FF6B35]" />
          </div>
          <h2
            className="text-5xl md:text-6xl font-heading text-[#F5F0EB] leading-none"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            OFERTAS <span className="text-[#FF6B35]">ESPECIALES</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {siteConfig.promotions.map((promo, i) => (
            <motion.div
              key={promo.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-[#0A0A0A] border border-[#FF6B35]/20 hover:border-[#FF6B35]/60 rounded-2xl p-8 transition-all duration-300 group"
            >
              <div className="text-[#FF6B35] text-3xl mb-4">✦</div>
              <h3
                className="text-2xl font-heading text-[#F5F0EB] mb-3"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                {promo.title}
              </h3>
              <p className="text-[#C8C8C8] text-sm mb-6 leading-relaxed">{promo.description}</p>
              <a
                href={siteConfig.business.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#FF6B35] hover:bg-[#D72638] text-white font-semibold px-6 py-3 rounded-full text-sm tracking-wide transition-all duration-300"
              >
                {promo.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
