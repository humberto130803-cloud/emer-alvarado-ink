import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Sobre Mí', href: '#sobre-mi' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <img src="/logo.jpg" alt="Emer Alvarado Ink" className="h-9 w-9 rounded-full object-cover ring-2 ring-[#D72638]/60" />
          <span
            className="text-[#F5F0EB] font-heading text-xl tracking-widest uppercase group-hover:text-[#D72638] transition-colors"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            Emer Alvarado Ink
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[#C8C8C8] hover:text-[#D72638] text-sm font-medium tracking-wider uppercase transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={siteConfig.business.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#D72638] hover:bg-[#FF6B35] text-white text-sm font-semibold px-5 py-2 rounded-full tracking-wide transition-all duration-300"
            >
              ¡Agenda!
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block h-[2px] w-6 bg-[#F5F0EB] transition-all duration-300 ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block h-[2px] w-6 bg-[#F5F0EB] transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-[2px] w-6 bg-[#F5F0EB] transition-all duration-300 ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0A0A0A]/98 backdrop-blur-sm border-t border-white/10 overflow-hidden"
          >
            <ul className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-[#C8C8C8] hover:text-[#D72638] font-medium tracking-wider uppercase block transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.business.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-[#D72638] text-white text-center font-semibold px-5 py-3 rounded-full mt-2"
                >
                  ¡Agenda tu tatuaje por WhatsApp!
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
