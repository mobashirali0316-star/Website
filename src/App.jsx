import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import CookieConsent from './components/CookieConsent.jsx'
import { trackPageView } from './utils/analytics.js'
import Home from './pages/Home.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import Portfolio from './pages/Portfolio.jsx'
import RentDividerCaseStudy from './pages/RentDividerCaseStudy.jsx'
import About from './pages/About.jsx'
import ContactPage from './pages/ContactPage.jsx'
import FAQ from './pages/FAQ.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import Terms from './pages/Terms.jsx'
import NotFound from './pages/NotFound.jsx'
import ErrorPage from './pages/ErrorPage.jsx'

function ScrollAndTrack() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
    }
    trackPageView(pathname)
  }, [pathname, hash])
  return null
}

function AppShell() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <div className="min-h-[100dvh] bg-black text-white flex flex-col font-sans relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-white focus:text-black focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Subtle fixed film grain */}
      <div className="mmh-grain" aria-hidden="true" />
      <Navbar />
      <main id="main-content" className={`flex-grow ${isHome ? '' : 'pt-16'}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/rentdivider-case-study" element={<RentDividerCaseStudy />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/500" element={<ErrorPage code={500} />} />
          <Route path="/505" element={<ErrorPage code={505} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CookieConsent />
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <ScrollAndTrack />
      <AppShell />
    </ErrorBoundary>
  )
}
