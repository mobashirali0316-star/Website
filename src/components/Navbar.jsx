import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BRAND, CALENDLY_URL } from '../constants.js'
import { RollButton } from './MotionPrimitives.jsx'

const navLinks = [
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'FAQ', to: '/faq' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solidHeader = !isHome || scrolled || mobileOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solidHeader
          ? 'bg-black/85 backdrop-blur-xl border-b border-white/10'
          : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.015em] text-white hover:opacity-85 transition-opacity whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 rounded"
        >
          <img
            src="/favicon-96x96.png"
            alt="Mobashir Ali logo"
            width={20}
            height={20}
            className="h-5 w-5 rounded-[4px] object-contain"
          />
          <span>{BRAND}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-full text-[14px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-white/70 hover:text-white hover:bg-white/[0.08]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <RollButton label="Book a call" href={CALENDLY_URL} size="sm" />
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <span
              className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ease-cinema ${
                mobileOpen ? 'rotate-45 translate-y-0' : '-translate-y-[3.5px]'
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ease-cinema ${
                mobileOpen ? '-rotate-45 translate-y-0' : 'translate-y-[3.5px]'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Fullscreen Staggered Glass Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between bg-black/95 backdrop-blur-2xl px-6 py-8 md:hidden overflow-y-auto"
          >
            <nav className="flex flex-col border-t border-white/12" aria-label="Mobile navigation">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.04 * idx, ease: [0.2, 0.7, 0.1, 1] }}
                >
                  <NavLink
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-4 border-b border-white/12 text-2xl font-medium tracking-[-0.03em] transition-colors ${
                        isActive ? 'text-white' : 'text-white/75 hover:text-white'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-white/60">0{idx + 1}</span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="pt-8"
            >
              <RollButton label="Book a call" href={CALENDLY_URL} className="w-full" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
