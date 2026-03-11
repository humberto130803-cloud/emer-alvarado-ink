import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Sobre Mí', href: '#sobre-mi' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Emer Alvarado Ink" className="h-10 w-10 rounded-full object-cover ring-2 ring-[#D72638]/50" />
              <span
                className="text-[#F5F0EB] font-heading text-xl tracking-widest"
                style={{ fontFamily: 'Bebas Neue, sans-serif' }}
              >
                Emer Alvarado Ink
              </span>
            </div>
            <p className="text-[#C8C8C8] text-sm leading-relaxed max-w-xs">
              Arte de autor en Panamá. Cada tatuaje es una pieza única diseñada para contar tu historia.
            </p>
            <div className="mt-5 flex gap-1">
              {'★★★★★'.split('').map((s, i) => (
                <span key={i} className="text-[#FF6B35]">{s}</span>
              ))}
              <span className="text-[#C8C8C8]/60 text-xs ml-2 self-center">5.0 Google</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4
              className="text-[#F5F0EB] font-heading text-lg tracking-wider mb-4"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              NAVEGACIÓN
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#C8C8C8] hover:text-[#D72638] text-sm tracking-wide transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-[#F5F0EB] font-heading text-lg tracking-wider mb-4"
              style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            >
              CONTACTO
            </h4>
            <div className="space-y-3 text-sm text-[#C8C8C8]">
              <div>
                <span className="text-[#D72638]">📍</span>{' '}
                {siteConfig.business.location}
              </div>
              <div>
                <span className="text-[#D72638]">📱</span>{' '}
                <a href={`tel:${siteConfig.business.phone}`} className="hover:text-[#D72638] transition-colors">
                  {siteConfig.business.phone}
                </a>
              </div>
              <div>
                <span className="text-[#D72638]">📸</span>{' '}
                {siteConfig.business.instagram}
              </div>
              <div className="pt-2">
                <a
                  href={siteConfig.business.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#D72638] hover:bg-[#FF6B35] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all duration-300 tracking-wider"
                >
                  WhatsApp →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#C8C8C8]/40">
          <span>© {new Date().getFullYear()} Emer Alvarado Ink. Todos los derechos reservados.</span>
          <span>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D72638]/60 hover:text-[#D72638] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
