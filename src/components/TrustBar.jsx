import { motion } from 'framer-motion'

const stats = [
  { value: '5.0', label: 'Calificación Google', suffix: '★' },
  { value: '100%', label: 'Clientes satisfechos', suffix: '' },
  { value: '60', label: 'Días de retoque gratis', suffix: 'días' },
  { value: '∞', label: 'Diseños posibles', suffix: '' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#111111] border-y border-[#D72638]/20 py-6 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div
                className="text-3xl md:text-4xl font-heading text-[#D72638] leading-none mb-1"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                {stat.value}
                <span className="text-[#FF6B35] ml-1 text-2xl">{stat.suffix}</span>
              </div>
              <div className="text-[#C8C8C8] text-xs tracking-widest uppercase">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
