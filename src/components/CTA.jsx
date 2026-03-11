import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=1920&q=80)`,
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0A0A0A]/85" />
      {/* Red gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#D72638]/40 via-transparent to-[#D72638]/20" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-10 bg-[#FF6B35]" />
            <span className="text-[#FF6B35] text-sm font-semibold tracking-[0.3em] uppercase">
              Tu Arte Te Espera
            </span>
            <span className="h-px w-10 bg-[#FF6B35]" />
          </div>

          <h2
            className="text-6xl md:text-8xl font-heading text-[#F5F0EB] leading-none mb-6"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            CONVIERTE TU IDEA<br />
            <span className="text-[#D72638]">EN ARTE ETERNO</span>
          </h2>

          <p
            className="text-[#C8C8C8] text-lg md:text-xl max-w-xl mx-auto mb-10 italic"
            style={{ fontFamily: 'Raleway, sans-serif' }}
          >
            "Un tatuaje es la única forma de arte que llevas contigo a todas partes, para siempre."
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href={siteConfig.business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#D72638] hover:bg-[#FF6B35] text-white font-bold px-10 py-5 rounded-full text-lg tracking-wide transition-colors duration-300 shadow-2xl shadow-[#D72638]/40"
            >
              ¡Agenda tu tatuaje por WhatsApp!
            </motion.a>
          </div>

          <p className="text-[#C8C8C8]/50 text-sm mt-6">
            Consulta inicial gratuita · Diseño personalizado · Retoques incluidos 60 días
          </p>
        </motion.div>
      </div>
    </section>
  )
}
