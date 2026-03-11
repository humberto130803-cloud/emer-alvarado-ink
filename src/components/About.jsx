import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function About() {
  return (
    <section id="sobre-mi" className="py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#D72638]/30 rounded-2xl" />
            <div className="relative overflow-hidden rounded-2xl" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src={siteConfig.images.about}
                alt="Emer Alvarado — Tatuador"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span
                  className="text-5xl text-[#F5F0EB] font-heading leading-none"
                  style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                >
                  EMER ALVARADO
                </span>
                <p className="text-[#D72638] text-sm tracking-widest uppercase mt-1">Tatuador · Artista</p>
              </div>
            </div>

            {/* Floating accent badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -right-6 top-1/3 bg-[#D72638] text-white px-4 py-3 rounded-xl shadow-xl shadow-[#D72638]/30 hidden md:block"
            >
              <div className="text-2xl font-heading" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>5.0 ★</div>
              <div className="text-xs tracking-wider">Google</div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-[#D72638]" />
              <span className="text-[#D72638] text-sm font-semibold tracking-[0.3em] uppercase">
                Sobre el Artista
              </span>
            </div>

            <h2
              className="text-5xl md:text-6xl font-heading text-[#F5F0EB] leading-tight mb-6"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              ARTE DE AUTOR.<br />
              <span className="text-[#D72638]">IDENTIDAD PROPIA.</span>
            </h2>

            <p className="text-[#C8C8C8] text-base leading-relaxed mb-5">
              Emer Alvarado no es solo un tatuador — es un artista que plasma su visión en cada trabajo.
              Con un estilo propio y una pasión genuina por el arte corporal, cada tatuaje es una pieza
              única diseñada especialmente para ti.
            </p>

            <p className="text-[#C8C8C8] text-base leading-relaxed mb-8">
              Basado en Panamá City, Emer trabaja con clientes que buscan más que un tatuaje:
              buscan una experiencia artística. Desde diseños minimalistas hasta composiciones
              complejas, cada sesión comienza con una consulta profunda para entender tu historia.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {['Arte Personalizado', 'Máxima Higiene', 'Diseño Previo', 'Retoques Incluidos'].map((v, i) => (
                <motion.div
                  key={v}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 bg-[#111111] rounded-xl px-4 py-3"
                >
                  <span className="text-[#D72638] text-lg">◆</span>
                  <span className="text-[#F5F0EB] text-sm font-medium">{v}</span>
                </motion.div>
              ))}
            </div>

            <a
              href={siteConfig.business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#D72638] hover:bg-[#FF6B35] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 tracking-wide"
            >
              Consulta Gratuita por WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
