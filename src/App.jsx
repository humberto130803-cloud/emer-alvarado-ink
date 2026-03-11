import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Promo from './components/Promo'
import Reviews from './components/Reviews'
import Location from './components/Location'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <Gallery />
      <Promo />
      <Reviews />
      <Location />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
