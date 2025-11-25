import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import AboutUs from './components/AboutUs'
import Process from './components/Process'
import Loyalty from './components/Loyalty'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import DownloadBar from './components/DownloadBar'
import SEO from './components/SEO'
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import FAQPage from './pages/FAQ';
import Career from './pages/Career';
import Community from './pages/Community';

function App() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    // Handle scroll for header styling
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 1)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <Router>
      <div className="min-h-screen bg-white text-gray-900">
        <SEO />
        <Header />
        <Routes>
          <Route path="/" element={
            <main className={isScrolled ? 'pt-20' : 'pt-24'}>
              <Hero />
              <Features />
              <AboutUs />
              <Process />
              <Loyalty />
              <FAQ />
              <CTA />
            </main>
          } />
          <Route path="/terms&condition" element={<Terms />} />
          <Route path="/privicy policy" element={<Privacy />} />
          <Route path="/hydrant/faq" element={<FAQPage />} />
          <Route path="/hydrant/career" element={<Career />} />
          <Route path="/hydrant/community" element={<Community />} />
        </Routes>
        <Footer />
        <DownloadBar />
      </div>
    </Router>
  )
}

export default App