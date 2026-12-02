import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { getConsentChoice, loadGoogleAnalytics, setConsentChoice } from '../utils/analytics.js'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const existing = getConsentChoice()
    if (existing === 'accepted') {
      loadGoogleAnalytics()
      setVisible(false)
    } else if (existing === 'rejected') {
      setVisible(false)
    } else {
      setVisible(true)
    }

    const onOpenSettings = () => setVisible(true)
    window.addEventListener('open-cookie-settings', onOpenSettings)
    return () => window.removeEventListener('open-cookie-settings', onOpenSettings)
  }, [])

  const handleChoice = (choice) => {
    setConsentChoice(choice)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="region"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.3, ease: [0.2, 0.7, 0.1, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-[70] sm:max-w-[440px] rounded-xl bg-[#0b0c10]/95 backdrop-blur-xl border border-white/15 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
        >
          <p className="text-sm font-medium text-white">Cookie preferences</p>
          <p className="mt-1.5 text-xs leading-relaxed text-white/75">
            This site uses optional Google Analytics cookies to understand traffic. Non-essential tracking does not load unless you accept. Read our{' '}
            <Link to="/privacy-policy" className="text-accent hover:underline">
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice('accepted')}
              className="h-9 px-4 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              Accept analytics
            </button>
            <button
              type="button"
              onClick={() => handleChoice('rejected')}
              className="h-9 px-4 rounded-full border border-white/25 hover:border-white/60 text-xs font-medium text-white/90 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              Essential only
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
