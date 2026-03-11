import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 bg-[#111111] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-[#D72638]" />
              <span className="text-[#D72638] text-sm font-semibold tracking-[0.3em] uppercase">
                Ubicación &amp; Contacto
              </span>
            </div>
            <h2
              className="text-5xl md:text-6xl font-heading text-[#F5F0EB] leading-none mb-8"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              ENCUÉNTRANOS<br />
              <span className="text-[#D72638]">EN PANAMÁ</span>
            </h2>

            {/* Contact info */}
            <div className="space-y-5 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#D72638]/10 border border-[#D72638]/20 flex items-center justify-center flex-shrink-0 text-[#D72638]">
                  📍
                </div>
                <div>
                  <div className="text-[#F5F0EB] font-semibold mb-1">Dirección</div>
                  <div className="text-[#C8C8C8] text-sm">{siteConfig.business.location}</div>
                  <div className="text-[#C8C8C8] text-xs mt-1">Agenda tu cita para confirmar la ubicación exacta</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#D72638]/10 border border-[#D72638]/20 flex items-center justify-center flex-shrink-0 text-[#D72638]">
                  📱
                </div>
                <div>
                  <div className="text-[#F5F0EB] font-semibold mb-1">Teléfono / WhatsApp</div>
                  <a href={`tel:${siteConfig.business.phone}`} className="text-[#C8C8C8] hover:text-[#D72638] transition-colors text-sm">
                    {siteConfig.business.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#D72638]/10 border border-[#D72638]/20 flex items-center justify-center flex-shrink-0 text-[#D72638]">
                  📸
                </div>
                <div>
                  <div className="text-[#F5F0EB] font-semibold mb-1">Instagram</div>
                  <div className="text-[#C8C8C8] text-sm">{siteConfig.business.instagram}</div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#0A0A0A] rounded-2xl p-6 border border-white/5">
              <h3
                className="text-xl font-heading text-[#F5F0EB] mb-4 tracking-wide"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                HORARIO DE ATENCIÓN
              </h3>
              <div className="space-y-2">
                {siteConfig.hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-center text-sm border-b border-white/5 pb-2 last:border-0">
                    <span className="text-[#C8C8C8]">{h.day}</span>
                    <span className={h.time === 'Por confirmar' ? 'text-[#C8C8C8]/40' : 'text-[#F5F0EB] font-medium'}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[#C8C8C8]/50 text-xs mt-4">* Horario sujeto a confirmación. Contáctanos por WhatsApp.</p>
            </div>
          </motion.div>

          {/* Right — Map placeholder + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Map embed placeholder */}
            <div className="relative rounded-2xl overflow-hidden" style={{ height: 350 }}>
              <iframe
                title="Ubicación Emer Alvarado Ink"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d502082.5888388296!2d-80.21176774394682!3d8.99393308694736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca6f75e866c9d%3A0x22f4fef0c3a96dac!2sPanam%C3%A1!5e0!3m2!1ses!2spa!4v1699900000000!5m2!1ses!2spa"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* WhatsApp CTA card */}
            <div className="bg-gradient-to-br from-[#D72638] to-[#a81d2a] rounded-2xl p-8 text-center">
              <div className="text-4xl mb-3">💬</div>
              <h3
                className="text-3xl font-heading text-white mb-2"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                ¿LISTO PARA TU TATUAJE?
              </h3>
              <p className="text-white/80 text-sm mb-5">Escríbenos por WhatsApp y agenda tu consulta gratuita hoy mismo.</p>
              <a
                href={siteConfig.business.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-[#D72638] font-bold px-8 py-3 rounded-full hover:bg-[#F5F0EB] transition-all duration-300 tracking-wide"
              >
                ¡Agenda por WhatsApp!
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
