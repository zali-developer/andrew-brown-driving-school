import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Pricing from '../components/Pricing'
import Areas from '../components/Areas'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Pricing />
        <Areas />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
