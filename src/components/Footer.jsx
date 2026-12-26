import { Link } from 'react-router-dom'
import { ArrowUpRight } from '@phosphor-icons/react'
import {
  BRAND,
  CALENDLY_URL,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  X_URL,
} from '../constants.js'
import { PROJECTS, SERVICES } from '../data/siteData.js'
import { RollButton } from './MotionPrimitives.jsx'

export default function Footer() {
  const openCookieSettings = () => {
    window.dispatchEvent(new Event('open-cookie-settings'))
  }

  return (
    <footer className="relative bg-black text-white border-t border-white/12">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_auto_auto] gap-10 md:gap-x-16 lg:gap-x-24 items-start">
          {/* Brand & Summary */}
          <div className="pb-6 md:pb-0 border-b border-white/12 md:border-b-0">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-white hover:opacity-85 transition-opacity"
            >
              <img
                src="/favicon-96x96.png"
                alt="Mobashir Ali logo"
                width={24}
                height={24}
                className="h-6 w-6 rounded-[4px] object-contain"
              />
              <span>{BRAND}</span>
            </Link>
            <div className="mt-4 space-y-1 text-[15px] text-white/70 leading-snug">
              <p>Technical SEO, GEO &amp; AEO Specialist.</p>
              <p>For B2B SaaS, AI tools, and agencies.</p>
              <p className="hidden md:block pt-2">
                <a href={`mailto:${EMAIL}`} className="hover:text-white transition-colors">
                  {EMAIL}
                </a>
              </p>
            </div>
            <div className="mt-5 md:hidden">
              <RollButton label="Book a 15-Min Call" href={CALENDLY_URL} className="w-full" />
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Services footer links" className="pb-6 md:pb-0 border-b border-white/12 md:border-b-0">
            <h3 className="text-xs md:text-[15px] font-semibold md:font-medium uppercase md:normal-case tracking-[0.14em] md:tracking-[-0.01em] text-white/65 md:text-white mb-4 md:mb-6">
              Services
            </h3>
            <ul className="space-y-3 text-[15px] text-white/70">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link to={`/services#${svc.id}`} className="hover:text-white transition-colors">
                    {svc.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Work */}
          <nav aria-label="Selected work footer links" className="pb-6 md:pb-0 border-b border-white/12 md:border-b-0">
            <h3 className="text-xs md:text-[15px] font-semibold md:font-medium uppercase md:normal-case tracking-[0.14em] md:tracking-[-0.01em] text-white/65 md:text-white mb-4 md:mb-6">
              Selected Work
            </h3>
            <ul className="flex flex-wrap gap-2 md:flex-col md:gap-3 text-[14px] md:text-[15px] text-white/80 md:text-white/70">
              {PROJECTS.map((proj) => (
                <li key={proj.slug}>
                  <Link
                    to={`/portfolio?project=${proj.slug}`}
                    className="inline-block px-3.5 py-1.5 rounded-full border border-white/20 md:border-0 md:p-0 md:rounded-none hover:text-white transition-colors"
                  >
                    {proj.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/portfolio"
                  className="inline-block px-3.5 py-1.5 rounded-full border border-white/20 md:border-0 md:p-0 md:rounded-none text-white hover:text-accent transition-colors"
                >
                  All work
                </Link>
              </li>
            </ul>
          </nav>

          {/* Connect */}
          <nav aria-label="Connect footer links">
            <h3 className="text-xs md:text-[15px] font-semibold md:font-medium uppercase md:normal-case tracking-[0.14em] md:tracking-[-0.01em] text-white/65 md:text-white mb-4 md:mb-6">
              Connect
            </h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 md:flex-col md:gap-3 text-[15px] text-white/70">
              <li className="hidden md:block">
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>Book a call</span>
                  <ArrowUpRight size={13} className="opacity-80" />
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-white transition-colors">
                  Email
                </a>
              </li>
              <li>
                <a
                  href={X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>X</span>
                  <ArrowUpRight size={13} className="opacity-80" />
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} className="opacity-80" />
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} className="opacity-80" />
                </a>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Bottom Legal & Consent Row */}
        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
          <div className="flex flex-wrap gap-6 items-center">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="hover:text-white transition-colors text-left"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
