import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import AboutDoctor from './sections/AboutDoctor'
import Services from './sections/Services'
import Blog from './sections/Blog'
import Gallery from './sections/Gallery'
import Installment from './sections/Installment'
import Footer from './sections/Footer'

function App() {
  return (
    <div className="min-h-screen bg-brand-dark">
      <Navbar />
      <main>
        <Hero />
        <AboutDoctor />
        <Services />
        <Blog />
        <Gallery />
        <Installment />
      </main>
      <Footer />
    </div>
  )
}

export default App
