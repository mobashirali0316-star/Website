import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Play } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL } from '../constants.js'
import { PROJECTS, SERVICES } from '../data/siteData.js'
import {
  AmbientFieldCanvas,
  CaseStudyDrawer,
  DitherGhostButton,
  LoomTheaterModal,
  RollButton,
  SpiralRevealIntro,
} from '../components/MotionPrimitives.jsx'
import ExploreOverlay from '../components/ExploreOverlay.jsx'

const EASE_CINEMA = [0.2, 0.7, 0.1, 1]

export default function Home() {
  const reduce = useReducedMotion()
  const [introDone, setIntroDone] = useState(() => {
    if (typeof window === 'undefined') return true
    return Boolean(sessionStorage.getItem('mmh_intro_seen') || window.location.hash)
  })
  const [exploreState, setExploreState] = useState({
    open: false,
    tab: 'services',
    serviceIndex: null,
  })
  const [activeCut, setActiveCut] = useState(0)
  const [hoveredWork, setHoveredWork] = useState(-1)
  const [activeCaseStudy, setActiveCaseStudy] = useState(null)
  const [demoModalOpen, setDemoModalOpen] = useState(false)

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (!hash) return
    if (hash === 'explore' || hash === 'services') {
      setExploreState({ open: true, tab: 'services', serviceIndex: null })
    } else if (hash === 'clients' || hash === 'work') {
      setExploreState({ open: true, tab: 'work', serviceIndex: null })
    }
  }, [])

  const finishIntro = () => {
    setIntroDone(true)
    try {
      sessionStorage.setItem('mmh_intro_seen', '1')
    } catch {
      // ignore storage failures
    }
  }

  const featuredWork = PROJECTS.slice(0, 7)

  return (
    <>
      <SEO
        title="AI Receptionists & Custom Websites"
        description="24/7 AI voice receptionists and sub-second custom websites built for US dental clinics and local businesses."
      />

      {!introDone && <SpiralRevealIntro onComplete={finishIntro} />}

      {/* 1. FIRST SCREEN: FULL-VIEWPORT CINEMA HERO + CLIENT BELT */}
      <div className="relative min-h-[100dvh] grid grid-rows-[1fr_auto] overflow-hidden bg-black">
        {/* Ambient Halftone Telemetry Canvas + Dark Radial Grade */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <AmbientFieldCanvas />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(120% 90% at 50% 45%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.68) 100%), linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.22) 34%, rgba(0,0,0,0.34) 64%, rgba(0,0,0,0.94) 100%)',
            }}
          />
        </div>

        {/* Hero Center Stage */}
        <section className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-col items-center justify-center px-5 sm:px-8 pt-24 pb-10 text-center">
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: introDone ? 0.05 : 0.45, ease: EASE_CINEMA }}
            className="display-hero text-white text-balance max-w-[12ch]"
          >
            Your Business
            <br />
            on <em className="not-italic text-accent">Autopilot</em>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: introDone ? 0.14 : 0.55, ease: EASE_CINEMA }}
            className="mt-6 max-w-[44ch] text-base md:text-lg text-white/70 leading-relaxed text-pretty"
          >
            24/7 AI voice receptionists and sub-second websites for dental clinics and local businesses.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: introDone ? 0.22 : 0.65, ease: EASE_CINEMA }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <RollButton label="Book a call" href={CALENDLY_URL} />
            <DitherGhostButton
              label="Explore"
              onClick={() => setExploreState({ open: true, tab: 'services', serviceIndex: null })}
            />
          </motion.div>
        </section>

        {/* Hero Bottom Marquee Belt (Clients & Shipped Systems) */}
        <section
          aria-label="Shipped client work"
          className="relative z-10 w-full pb-7 pt-3"
        >
          <div className="mmh-marquee-mask w-full">
            <div className="mmh-belt-track">
              {[0, 1].map((dup) => (
                <ul
                  key={dup}
                  aria-hidden={dup === 1 ? 'true' : undefined}
                  className="flex items-center m-0 p-0 list-none"
                >
                  {PROJECTS.map((proj) => (
                    <li key={`${dup}-${proj.slug}`} className="pr-10 md:pr-14">
                      <button
                        type="button"
                        onClick={() => setActiveCaseStudy(proj)}
                        tabIndex={dup === 1 ? -1 : 0}
                        className="group inline-flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded-full py-1"
                      >
                        <img
                          src={proj.imagePng}
                          alt=""
                          aria-hidden="true"
                          className="h-7 w-7 rounded-full object-cover grayscale group-hover:grayscale-0 ring-1 ring-white/25 transition-all"
                        />
                        <span className="text-[17px] md:text-[20px] font-semibold tracking-[-0.03em] text-white whitespace-nowrap">
                          {proj.name}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 2. EXPANDING THREE-COLUMN SERVICE CUTS */}
      <section className="relative bg-[#030305] border-t border-white/10">
        <div
          className={`mmh-cuts flex flex-col md:flex-row min-h-[620px] md:h-[78dvh] w-full ${
            activeCut >= 0 ? 'has-active' : ''
          }`}
        >
          {SERVICES.map((svc, idx) => {
            const active = activeCut === idx
            return (
              <div
                key={svc.id}
                onPointerEnter={() => setActiveCut(idx)}
                className={`mmh-cut flex-1 border-b md:border-b-0 md:border-l first:border-l-0 border-white/10 ${
                  active ? 'is-active' : ''
                }`}
              >
                <img
                  src={svc.image}
                  alt={svc.shortTitle}
                  loading="lazy"
                  className="mmh-cut-img absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black/95"
                />

                <div className="relative z-10 flex h-full min-h-[280px] flex-col justify-end p-6 sm:p-8 lg:p-11">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="tabular-nums text-xs font-medium tracking-[0.08em] text-accent">
                      {svc.index} / 03
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                      {svc.ghost}
                    </span>
                  </div>

                  <h2 className="font-medium text-white tracking-[-0.045em] leading-[0.98] text-[clamp(1.85rem,3.4vw,3.6rem)]">
                    {svc.shortTitle}
                  </h2>

                  <p
                    className={`mt-3 max-w-[34ch] text-sm md:text-base text-white/75 leading-relaxed transition-all duration-500 ${
                      active ? 'opacity-100 translate-y-0' : 'md:opacity-70'
                    }`}
                  >
                    {svc.line}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExploreState({ open: true, tab: 'services', serviceIndex: idx })
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-white text-black px-4 py-2 text-xs font-semibold hover:bg-white/90 transition-colors whitespace-nowrap"
                    >
                      <span>Open system</span>
                      <ArrowRight size={13} weight="bold" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 3. DEMO THEATER & AUTOMATION PIPELINE */}
      <section className="relative bg-black border-t border-white/10 py-20 md:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_CINEMA }}
            className="max-w-[42ch]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              Live walkthrough
            </p>
            <h2 className="display-section text-white text-balance">
              See the receptionist <em className="not-italic text-accent">book a patient.</em>
            </h2>
            <p className="mt-5 text-base md:text-lg text-white/65 leading-relaxed max-w-[54ch]">
              Watch a real call flow from first ring to live calendar confirmation and automated SMS follow-up.
            </p>
          </motion.div>

          {/* 4-Step Pipeline (MMH cs-flow style) */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { step: '01', title: 'Patient dials practice', active: false },
              { step: '02', title: 'AI answers in natural voice', active: false },
              { step: '03', title: 'Checks live calendar slots', active: false },
              { step: '04', title: 'Books slot + sends SMS', active: true },
            ].map((item) => (
              <div
                key={item.step}
                className={`rounded-[6px] p-5 min-h-[116px] flex flex-col justify-between transition-colors ${
                  item.active
                    ? 'bg-accent text-white'
                    : 'bg-white/[0.05] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)] text-white'
                }`}
              >
                <span
                  className={`tabular-nums text-xs tracking-[0.08em] ${
                    item.active ? 'text-white/85' : 'text-white/45'
                  }`}
                >
                  {item.step}
                </span>
                <p className="text-lg md:text-xl font-medium tracking-[-0.025em] leading-snug">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

          {/* Embedded Cinema Loom Video Frame */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_CINEMA }}
            className="mt-12 grid grid-cols-1 lg:grid-cols-[1.5fr_0.9fr] gap-8 lg:gap-12 items-center"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_28px_80px_rgba(0,0,0,0.65)]">
              <iframe
                src="https://www.loom.com/embed/c50c653d691f40cf863b8737ea336789"
                title="AI Voice Receptionist Demo"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            <div className="space-y-6">
              <div>
                <p className="tabular-nums text-4xl md:text-5xl font-medium tracking-[-0.04em] text-white">
                  &lt; 2 sec
                </p>
                <p className="mt-1.5 text-sm text-white/55">
                  Calendar check, slot confirmation, and SMS dispatch in real time.
                </p>
              </div>
              <div className="border-t border-white/10 pt-6">
                <p className="tabular-nums text-4xl md:text-5xl font-medium tracking-[-0.04em] text-white">
                  99 / 100
                </p>
                <p className="mt-1.5 text-sm text-white/55">
                  Hand-coded static websites without WordPress or page-builder bloat.
                </p>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(true)}
                  className="inline-flex items-center gap-2.5 h-11 px-5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 text-sm font-medium text-white transition-colors"
                >
                  <Play size={13} weight="fill" className="text-accent" />
                  <span>Expand player</span>
                </button>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full border border-white/15 hover:border-white/50 text-sm font-medium text-white/80 hover:text-white transition-colors"
                >
                  <span>Full specs</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. SELECTED WORK RULED INDEX WITH BACKGROUND HOVER PREVIEW */}
      <section className="relative overflow-hidden bg-[#030305] border-t border-white/10 py-20 md:py-28 px-5 sm:px-8">
        {/* Background scene image fading in from the right */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {featuredWork.map((proj, idx) => (
            <div
              key={proj.slug}
              className={`absolute inset-0 transition-opacity duration-700 ease-cinema ${
                hoveredWork === idx ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={proj.imagePng}
                alt=""
                aria-hidden="true"
                className={`absolute top-0 right-0 h-full w-full md:w-[70%] object-cover object-top brightness-[0.38] saturate-[0.8] mmh-scene-img ${
                  hoveredWork === idx ? 'scale-100' : 'scale-[1.06]'
                }`}
              />
            </div>
          ))}
        </div>

        <div
          className="relative z-10 mx-auto max-w-[1240px]"
          onPointerLeave={() => setHoveredWork(-1)}
        >
          <div className="mb-12 max-w-[40ch]">
            <h2 className="display-section text-white text-balance">
              Systems and sites shipped for real clients.
            </h2>
            <p className="mt-4 text-base text-white/60 leading-relaxed">
              Hover any row to preview. Click to inspect the case study.
            </p>
          </div>

          <ul className="border-t border-white/12">
            {featuredWork.map((proj, idx) => (
              <li key={proj.slug} className="border-b border-white/12">
                <button
                  type="button"
                  onPointerEnter={() => setHoveredWork(idx)}
                  onFocus={() => setHoveredWork(idx)}
                  onClick={() => setActiveCaseStudy(proj)}
                  className="group w-full py-4 md:py-5 flex items-baseline justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="display-row text-white/85 group-hover:text-white group-hover:translate-x-2 transition-all duration-300 ease-cinema">
                    {proj.name}
                  </span>
                  <span className="shrink-0 flex items-center gap-3">
                    <span className="hidden sm:inline-block px-3 py-1 rounded-full border border-white/20 text-xs text-white/80">
                      {proj.workTag}
                    </span>
                    <span className="text-xs sm:text-sm text-white/55 inline-flex items-center gap-1 tabular-nums">
                      <span>{proj.metric}</span>
                      <ArrowUpRight size={13} className="opacity-70 group-hover:opacity-100" />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-white/25 hover:border-white text-sm font-medium text-white transition-colors"
            >
              <span>All 10 projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. MINIMAL CLOSING CALL TO ACTION */}
      <section className="relative bg-black border-t border-white/10 py-24 md:py-32 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px] flex flex-col items-start">
          <h2 className="display-section text-white max-w-[15ch] text-balance">
            Ready to stop missing calls?
          </h2>
          <p className="mt-5 max-w-[46ch] text-base md:text-lg text-white/65 leading-relaxed">
            Book a 20-minute call to test the AI voice agent and review your current site speed.
          </p>
          <div className="mt-8">
            <RollButton label="Book a call" href={CALENDLY_URL} />
          </div>
        </div>
      </section>

      <ExploreOverlay
        open={exploreState.open}
        initialTab={exploreState.tab}
        initialServiceIndex={exploreState.serviceIndex}
        onClose={() => setExploreState((s) => ({ ...s, open: false }))}
      />
      <CaseStudyDrawer
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        backLabel="Back home"
      />
      <LoomTheaterModal open={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
    </>
  )
}
