import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Play, X } from '@phosphor-icons/react'
import { BRAND, CALENDLY_URL } from '../constants.js'
import { PROJECTS, SERVICES } from '../data/siteData.js'
import { CaseStudyDrawer, LoomTheaterModal, RollButton } from './MotionPrimitives.jsx'

const EASE_CINEMA = [0.2, 0.7, 0.1, 1]
const TYPED_LINE_1 = 'Modern web engineering.'
const TYPED_LINE_2 = 'Practical AI workflows.'

export default function ExploreOverlay({
  open,
  initialTab = 'services',
  initialServiceIndex = null,
  onClose,
}) {
  const reduce = useReducedMotion()
  const [tab, setTab] = useState(initialTab)
  const [showIntro, setShowIntro] = useState(false)
  const [typedCount, setTypedCount] = useState(0)
  const [activeCut, setActiveCut] = useState(-1)
  const [openService, setOpenService] = useState(initialServiceIndex)
  const [hotProject, setHotProject] = useState(-1)
  const [activeCaseStudy, setActiveCaseStudy] = useState(null)
  const [videoOpen, setVideoOpen] = useState(false)

  const servicesTabRef = useRef(null)
  const workTabRef = useRef(null)
  const [pillRect, setPillRect] = useState({ left: 4, width: 100 })

  useEffect(() => {
    if (!open) return
    setTab(initialTab)
    setOpenService(initialServiceIndex)
    setActiveCaseStudy(null)
    setActiveCut(-1)
    setHotProject(-1)

    if (initialTab === 'services' && initialServiceIndex === null && !reduce) {
      setShowIntro(true)
      setTypedCount(0)
    } else {
      setShowIntro(false)
    }
  }, [open, initialTab, initialServiceIndex, reduce])

  useEffect(() => {
    if (!open) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => {
    if (!open || !showIntro) return undefined
    const totalChars = TYPED_LINE_1.length + TYPED_LINE_2.length
    if (typedCount >= totalChars) {
      const doneTimer = setTimeout(() => setShowIntro(false), 700)
      return () => clearTimeout(doneTimer)
    }
    const delay = typedCount === TYPED_LINE_1.length ? 260 : 28 + (typedCount % 3) * 12
    const t = setTimeout(() => setTypedCount((c) => c + 1), delay)
    return () => clearTimeout(t)
  }, [open, showIntro, typedCount])

  useEffect(() => {
    if (!open) return undefined
    const measure = () => {
      const targetEl = tab === 'services' ? servicesTabRef.current : workTabRef.current
      if (targetEl) {
        setPillRect({ left: targetEl.offsetLeft, width: targetEl.offsetWidth })
      }
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [open, tab])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (videoOpen) return
      if (activeCaseStudy) {
        setActiveCaseStudy(null)
        return
      }
      if (openService !== null) {
        setOpenService(null)
        return
      }
      if (showIntro) {
        setShowIntro(false)
        return
      }
      onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, videoOpen, activeCaseStudy, openService, showIntro, onClose])

  if (!open) return null

  const line1Shown = TYPED_LINE_1.slice(0, Math.min(typedCount, TYPED_LINE_1.length))
  const line2Shown =
    typedCount > TYPED_LINE_1.length
      ? TYPED_LINE_2.slice(0, typedCount - TYPED_LINE_1.length)
      : ''

  const selectedService = openService !== null ? SERVICES[openService] : null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Explore Mobashir Ali Systems and Work"
      className="fixed inset-0 z-[65] flex flex-col bg-[#030305] text-white overflow-hidden"
    >
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_CINEMA }}
            onClick={() => setShowIntro(false)}
            className="fixed inset-0 z-[72] flex items-center bg-[#030305] px-6 sm:px-10 cursor-pointer"
          >
            <div className="mx-auto w-full max-w-[1320px]">
              <p className="font-medium text-[clamp(2.1rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.045em] text-white text-left">
                <span>{line1Shown}</span>
                {typedCount >= TYPED_LINE_1.length && <br />}
                {typedCount > TYPED_LINE_1.length && (
                  <span className="text-white/55">{line2Shown}</span>
                )}
                <span
                  aria-hidden="true"
                  className="inline-block w-[0.06em] h-[0.86em] ml-[0.04em] align-[-0.06em] bg-white animate-pulse"
                />
              </p>
            </div>
            <div className="absolute right-6 sm:right-10 bottom-8 inline-flex items-center gap-2 text-sm text-white/65">
              <span>Click to skip</span>
              <ArrowRight size={14} weight="regular" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="relative z-30 shrink-0 h-20 flex items-center bg-gradient-to-b from-black/95 via-black/75 to-transparent">
        <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.015em] text-white hover:opacity-80 transition-opacity"
          >
            <img
              src="/favicon-96x96.png"
              alt="Mobashir Ali logo"
              width={20}
              height={20}
              className="h-5 w-5 rounded-[4px] object-contain"
            />
            <span className="hidden sm:inline">{BRAND}</span>
          </button>

          <div
            role="tablist"
            aria-label="Explore sections"
            className="relative inline-flex p-1 rounded-full bg-white/[0.06] backdrop-blur-xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]"
          >
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 rounded-full bg-white transition-[left,width] duration-500 ease-cinema"
              style={{ left: pillRect.left, width: pillRect.width }}
            />
            <button
              ref={servicesTabRef}
              type="button"
              role="tab"
              aria-selected={tab === 'services'}
              onClick={() => {
                setTab('services')
                setOpenService(null)
              }}
              className={`relative z-10 h-10 px-5 sm:px-6 rounded-full text-sm font-medium transition-colors duration-300 ${
                tab === 'services' ? 'text-black' : 'text-white/75 hover:text-white'
              }`}
            >
              Focus Areas
            </button>
            <button
              ref={workTabRef}
              type="button"
              role="tab"
              aria-selected={tab === 'work'}
              onClick={() => {
                setTab('work')
                setOpenService(null)
              }}
              className={`relative z-10 h-10 px-5 sm:px-6 rounded-full text-sm font-medium transition-colors duration-300 ${
                tab === 'work' ? 'text-black' : 'text-white/75 hover:text-white'
              }`}
            >
              Work
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden md:block">
              <RollButton label="Book a call" href={CALENDLY_URL} size="sm" />
            </div>
            <button
              type="button"
              onClick={() => {
                if (openService !== null) {
                  setOpenService(null)
                } else {
                  onClose()
                }
              }}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-white/40 hover:border-white hover:bg-white/[0.06] text-sm font-medium text-white transition-colors whitespace-nowrap"
            >
              <span>{openService !== null ? 'Back' : 'Close'}</span>
              <X size={13} weight="bold" />
            </button>
          </div>
        </div>
      </header>

      <div className="relative flex-1 min-h-0 overflow-hidden">
        {tab === 'services' && !selectedService && (
          <div
            className={`mmh-cuts flex flex-col md:flex-row h-full w-full ${
              activeCut >= 0 ? 'has-active' : ''
            }`}
            onPointerLeave={() => setActiveCut(-1)}
          >
            {SERVICES.map((svc, idx) => {
              const active = activeCut === idx
              return (
                <button
                  key={svc.id}
                  type="button"
                  onPointerEnter={() => setActiveCut(idx)}
                  onFocus={() => setActiveCut(idx)}
                  onClick={() => setOpenService(idx)}
                  className={`mmh-cut group text-left flex-1 border-t md:border-t-0 md:border-l first:border-0 border-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                    active ? 'is-active' : ''
                  }`}
                >
                  <picture>
                    <source srcSet={svc.image} type="image/webp" />
                    <img
                      src={svc.imageFallback}
                      alt={svc.shortTitle}
                      loading="lazy"
                      decoding="async"
                      className="mmh-cut-img absolute inset-0 h-full w-full object-cover"
                    />
                  </picture>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-black/95"
                  />
                  <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8 lg:p-10">
                    <div className="flex items-center gap-2.5 mb-3">
                      <span className="tabular-nums text-xs font-medium tracking-[0.1em] text-accent">
                        {svc.index} / 03
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                        {svc.ghost}
                      </span>
                    </div>
                    <h2 className="font-medium text-white tracking-[-0.045em] leading-[0.96] text-[clamp(1.75rem,3.6vw,4rem)] transition-all duration-700 ease-cinema">
                      {svc.shortTitle}
                    </h2>
                    <p
                      className={`mt-3 max-w-[34ch] text-sm md:text-base text-white/80 leading-relaxed transition-all duration-500 ${
                        active ? 'opacity-100 translate-y-0' : 'md:opacity-0 md:translate-y-2'
                      }`}
                    >
                      {svc.line}
                    </p>
                    <div
                      className={`mt-5 inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-accent text-white text-xs font-medium transition-all duration-500 ${
                        active ? 'opacity-100 translate-y-0' : 'md:opacity-0 md:translate-y-2'
                      }`}
                    >
                      <span>View details</span>
                      <ArrowRight size={13} weight="bold" />
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        )}

        {tab === 'services' && selectedService && (
          <div className="relative h-full overflow-y-auto">
            <div className="pointer-events-none fixed inset-0 z-0 opacity-30">
              <picture>
                <source srcSet={selectedService.image} type="image/webp" />
                <img
                  src={selectedService.imageFallback}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/80 to-black" />
            </div>

            <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-10 py-10 md:py-16">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                <span className="tabular-nums text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {selectedService.index} / 03 &nbsp; {selectedService.ghost}
                </span>
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/25 px-4 py-2 text-sm font-medium text-white transition-colors"
                >
                  <span className="w-5 h-5 rounded-full bg-accent text-white inline-flex items-center justify-center">
                    <Play size={10} weight="fill" />
                  </span>
                  <span>Watch walkthrough</span>
                </button>
              </div>

              <h2 className="display-section text-white max-w-[18ch] text-balance">
                {selectedService.heroClaim}
              </h2>
              <p className="mt-5 max-w-[54ch] text-lg text-white/75 leading-relaxed">
                {selectedService.heroSub}
              </p>

              <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/12 pt-10">
                {selectedService.specs.map((spec) => (
                  <div key={spec.code}>
                    <span className="tabular-nums text-lg font-medium text-accent">{spec.code}</span>
                    <h3 className="mt-3 text-xl font-medium tracking-[-0.025em] text-white">
                      {spec.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/70 leading-relaxed">{spec.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-14 border-t border-white/12 pt-10 flex flex-wrap gap-10 md:gap-16">
                {selectedService.highlights.map((hl) => (
                  <div key={hl.label}>
                    <p className="text-xl md:text-2xl font-medium tracking-[-0.03em] text-white">
                      {hl.value}
                    </p>
                    <p className="mt-1.5 text-sm text-white/65">{hl.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-14 pt-8 border-t border-white/12 flex flex-wrap items-center gap-4">
                <RollButton label="Book a call" href={CALENDLY_URL} />
                <button
                  type="button"
                  onClick={() => setOpenService(null)}
                  className="h-[52px] px-6 rounded-full border border-white/25 hover:border-white/70 text-sm font-medium text-white transition-colors"
                >
                  All focus areas
                </button>
              </div>
            </div>
          </div>
        )}

        {tab === 'work' && (
          <div className="relative h-full overflow-y-auto">
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
              {PROJECTS.map((proj, idx) => (
                <div
                  key={proj.slug}
                  className={`absolute inset-0 transition-opacity duration-700 ease-cinema ${
                    hotProject === idx ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <picture>
                    <source srcSet={proj.imageWebp} type="image/webp" />
                    <img
                      src={proj.imagePng}
                      alt=""
                      aria-hidden="true"
                      className={`absolute top-0 right-0 h-full w-full md:w-[72%] object-cover object-top brightness-50 saturate-[0.85] mmh-scene-img ${
                        hotProject === idx ? 'scale-100' : 'scale-[1.06]'
                      }`}
                    />
                  </picture>
                </div>
              ))}
            </div>

            <div
              className="relative z-10 mx-auto max-w-[1180px] px-5 sm:px-8 py-8 md:py-14"
              onPointerLeave={() => setHotProject(-1)}
            >
              <p className="font-medium text-[clamp(1.4rem,2.4vw,2.4rem)] leading-[1.12] tracking-[-0.035em] max-w-[26ch] text-white mb-10 text-balance">
                Websites, practical AI tools, and full-stack software projects.
              </p>

              <ul className="border-t border-white/12">
                {PROJECTS.map((proj, idx) => (
                  <li key={proj.slug} className="border-b border-white/12">
                    <button
                      type="button"
                      onPointerEnter={() => setHotProject(idx)}
                      onFocus={() => setHotProject(idx)}
                      onClick={() => setActiveCaseStudy(proj)}
                      className="group w-full py-4 md:py-5 flex items-baseline justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <span className="display-row text-white/85 group-hover:text-white group-hover:translate-x-2 transition-all duration-300 ease-cinema">
                        {proj.name}
                      </span>
                      <span className="shrink-0 flex items-center gap-3">
                        <span className="hidden sm:inline-block px-3 py-1 rounded-full border border-white/20 text-xs text-white/85">
                          {proj.workTag}
                        </span>
                        <span className="text-xs sm:text-sm text-white/70 inline-flex items-center gap-1">
                          <span>{proj.focusLabel}</span>
                          <ArrowUpRight size={13} className="opacity-75 group-hover:opacity-100" />
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <CaseStudyDrawer
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        backLabel="All work"
      />
      <LoomTheaterModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  )
}
