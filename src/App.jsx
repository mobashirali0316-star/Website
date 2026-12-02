import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { Suspense, lazy, useEffect } from 'react'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import CookieConsent from './components/CookieConsent.jsx'
import { trackPageView } from './utils/analytics.js'
import Home from './pages/Home.jsx'

const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx'))
const Portfolio = lazy(() => import('./pages/Portfolio.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'))
const FAQ = lazy(() => import('./pages/FAQ.jsx'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy.jsx'))
const Terms = lazy(() => import('./pages/Terms.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const ErrorPage = lazy(() => import('./pages/ErrorPage.jsx'))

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

function PageLoader() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="min-h-[calc(100dvh-4rem)] bg-black px-5 sm:px-8 py-20"
    >
      <div className="mx-auto max-w-[1240px] space-y-6 animate-pulse">
        <div className="h-3 w-28 rounded bg-white/10" />
        <div className="h-12 w-3/4 max-w-xl rounded bg-white/10" />
        <div className="h-5 w-2/3 max-w-lg rounded bg-white/10" />
      </div>
    </div>
  )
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
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/500" element={<ErrorPage code={500} />} />
            <Route path="/505" element={<ErrorPage code={505} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CookieConsent />
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ScrollAndTrack />
        <AppShell />
      </Router>
    </ErrorBoundary>
  )
}
