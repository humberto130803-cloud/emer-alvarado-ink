import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#111111] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D72638]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FF6B35]/5 rounded-full blur-[80px] pointer-events-none" />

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
              Especialidades
            </span>
            <span className="h-px w-10 bg-[#D72638]" />
          </div>
          <h2
            className="text-5xl md:text-7xl font-heading text-[#F5F0EB] leading-none"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            NUESTROS <span className="text-[#D72638]">SERVICIOS</span>
          </h2>
          <p className="text-[#C8C8C8] mt-4 max-w-xl mx-auto">
            Cada estilo tiene su técnica. Cada tatuaje tiene su historia. Encuentra el arte que buscas.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-[#0A0A0A] border border-white/5 hover:border-[#D72638]/40 rounded-2xl p-7 transition-all duration-300 cursor-default overflow-hidden"
            >
              {/* Hover bg */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#D72638]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

              <div className="relative">
                {/* Icon */}
                <div className="text-3xl text-[#D72638] mb-5 group-hover:text-[#FF6B35] transition-colors duration-300">
                  {service.icon}
                </div>

                <h3
                  className="text-xl font-heading text-[#F5F0EB] mb-3 tracking-wide"
                  style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                >
                  {service.title}
                </h3>

                <p className="text-[#C8C8C8] text-sm leading-relaxed">{service.description}</p>

                {/* Bottom accent */}
                <div className="mt-6 flex items-center gap-2">
                  <div className="h-px flex-1 bg-gradient-to-r from-[#D72638]/40 to-transparent" />
                  <a
                    href={siteConfig.business.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D72638] text-xs tracking-widest uppercase hover:text-[#FF6B35] transition-colors"
                  >
                    Consultar →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
