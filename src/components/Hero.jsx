import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative w-full overflow-hidden isolate"
      style={{
        height: '100dvh',
        WebkitTransform: 'translateZ(0)',
      }}
    >
      {/* Background image with parallax effect */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${siteConfig.images.hero})`,
        }}
      />

      {/* Multi-layer overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/70 via-[#0A0A0A]/40 to-[#0A0A0A]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/60 via-transparent to-transparent" />

      {/* Red glow accent */}
      <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-[#D72638]/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6 pt-16">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-px w-10 bg-[#D72638]" />
          <span className="text-[#D72638] text-sm font-semibold tracking-[0.3em] uppercase">
            Estudio de Tatuajes · Panamá
          </span>
          <span className="h-px w-10 bg-[#D72638]" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-7xl md:text-[10rem] lg:text-[12rem] leading-none font-heading text-[#F5F0EB] tracking-tight mb-2"
          style={{ fontFamily: 'Bebas Neue, sans-serif' }}
        >
          EMER
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-7xl md:text-[10rem] lg:text-[12rem] leading-none font-heading tracking-tight mb-2"
          style={{
            fontFamily: 'Bebas Neue, sans-serif',
            WebkitTextStroke: '2px #D72638',
            color: 'transparent',
          }}
        >
          ALVARADO
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-7xl md:text-[10rem] lg:text-[12rem] leading-none font-heading text-[#FF6B35] tracking-tight mb-8"
          style={{ fontFamily: 'Bebas Neue, sans-serif' }}
        >
          INK
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-[#C8C8C8] text-lg md:text-xl max-w-lg font-light tracking-wide mb-10"
          style={{ fontFamily: 'Raleway, sans-serif', fontStyle: 'italic' }}
        >
          Arte en tu piel. Diseños que duran para siempre.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href={siteConfig.business.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-[#D72638] hover:bg-[#FF6B35] text-white font-semibold px-8 py-4 rounded-full tracking-wide transition-all duration-300 text-base overflow-hidden"
          >
            <span className="relative z-10">¡Agenda tu tatuaje por WhatsApp!</span>
          </a>
          <a
            href="#galeria"
            className="border border-[#F5F0EB]/30 hover:border-[#D72638] text-[#F5F0EB] hover:text-[#D72638] font-semibold px-8 py-4 rounded-full tracking-wide transition-all duration-300 text-base"
          >
            Ver Galería
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#C8C8C8]/60 text-xs tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-[#D72638] to-transparent"
        />
      </motion.div>
    </section>
  )
}
