import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL } from '../constants.js'
import { HOME_QA, PROJECTS, SERVICES } from '../data/siteData.js'
import { getPageMeta, homeFaqJsonLd } from '../seo/site.js'
import {
  AmbientFieldCanvas,
  CaseStudyDrawer,
  DitherGhostButton,
  RollButton,
  SpiralRevealIntro,
} from '../components/MotionPrimitives.jsx'
import ExploreOverlay from '../components/ExploreOverlay.jsx'

const EASE_CINEMA = [0.2, 0.7, 0.1, 1]

const MONTH_ONE_STEPS = [
  {
    step: '01',
    title: 'Baseline & Technical Audit',
    detail:
      'Full technical SEO and AI visibility baseline across Google, ChatGPT, and Perplexity so we know exactly what is blocked, missing, or uncited.',
  },
  {
    step: '02',
    title: 'Direct Code Implementation',
    detail:
      'Shipping technical fixes directly: crawlability, canonicals, sitemaps, JSON-LD schema, llms.txt, AI crawler rules, and internal linking.',
  },
  {
    step: '03',
    title: 'Answer-First Pages & Tracking',
    detail:
      'Rewriting key commercial pages for direct answers alongside monthly citation and ranking checks to measure what moves.',
  },
]

export default function Home() {
  const reduce = useReducedMotion()
  const [introDone, setIntroDone] = useState(true)
  const [exploreState, setExploreState] = useState({
    open: false,
    tab: 'services',
    serviceIndex: null,
  })
  const [activeCut, setActiveCut] = useState(0)
  const [hoveredWork, setHoveredWork] = useState(-1)
  const [activeCaseStudy, setActiveCaseStudy] = useState(null)

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem('mmh_intro_seen')
      if (!seen && !window.location.hash) {
        setIntroDone(false)
      }
    } catch {
      // ignore storage failures
    }
  }, [])

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (!hash) return
    if (hash === 'explore' || hash === 'services') {
      setExploreState({ open: true, tab: 'services', serviceIndex: null })
    } else if (hash === 'work') {
      document.getElementById('work')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    } else if (hash === 'clients') {
      setExploreState({ open: true, tab: 'work', serviceIndex: null })
    }
  }, [reduce])

  const finishIntro = () => {
    setIntroDone(true)
    try {
      sessionStorage.setItem('mmh_intro_seen', '1')
    } catch {
      // ignore storage failures
    }
  }

  const rentDivider = PROJECTS[0]
  const meta = getPageMeta('/')

  return (
    <>
      <SEO
        fullTitleOverride={meta.fullTitleOverride}
        description={meta.description}
        jsonLd={homeFaqJsonLd()}
        jsonLdId="home-faq-jsonld"
      />

      {!introDone && <SpiralRevealIntro onComplete={finishIntro} />}

      {/* 1. HERO */}
      <div className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-black">
        <div className="pointer-events-none absolute inset-0 z-0">
          <AmbientFieldCanvas />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[34%] h-[440px] w-[760px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.14] blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(120% 90% at 50% 45%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.68) 100%), linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.22) 34%, rgba(0,0,0,0.34) 64%, rgba(0,0,0,0.94) 100%)',
            }}
          />
        </div>

        <section
          aria-labelledby="hero-heading"
          className="relative z-10 mx-auto flex w-full min-w-0 max-w-[1240px] flex-1 flex-col items-center justify-center px-5 sm:px-8 pt-28 pb-10 text-center"
        >
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: introDone ? 0.02 : 0.35, ease: EASE_CINEMA }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-white/90"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>TECHNICAL SEO, GEO &amp; AEO SPECIALIST</span>
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: introDone ? 0.06 : 0.42, ease: EASE_CINEMA }}
            className="font-medium text-white tracking-[-0.042em] leading-[1.04] text-[clamp(2.2rem,5vw,4.6rem)] text-balance max-w-[19ch]"
          >
            Get Found in Google and Cited in{' '}
            <em className="not-italic text-accent">ChatGPT, Perplexity &amp; AI Overviews.</em>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: introDone ? 0.12 : 0.5, ease: EASE_CINEMA }}
            className="mt-6 max-w-[58ch] text-base md:text-lg text-white/80 leading-relaxed text-pretty"
          >
            Most SEO freelancers hand over a bloated audit PDF and disappear. I help B2B SaaS teams, AI tools, and white-label agencies find the technical, schema, and content gaps, and with a computer science and code background, I actually ship the fixes.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: introDone ? 0.18 : 0.56, ease: EASE_CINEMA }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <RollButton label="Get a Free 3-Point Audit" to="/contact" />
            <DitherGhostButton label="Book a 15-Min Call" href={CALENDLY_URL} />
          </motion.div>
        </section>

        {/* Bottom Selected Builds Belt */}
        <section
          aria-label="Selected SEO, GEO, and AEO case studies"
          className="relative z-10 w-full min-w-0 shrink-0 overflow-hidden pb-7 pt-3"
        >
          <div className="mmh-marquee-mask w-full">
            <div className="mmh-belt-track">
              {[0, 1].map((dup) => (
                <ul
                  key={dup}
                  aria-hidden={dup === 1 ? 'true' : undefined}
                  className="flex items-center m-0 p-0 list-none"
                >
                  {[...PROJECTS, ...PROJECTS].map((proj, idx) => (
                    <li key={`${dup}-${proj.slug}-${idx}`} className="pr-10 md:pr-14">
                      <button
                        type="button"
                        onClick={() => setActiveCaseStudy(proj)}
                        tabIndex={dup === 1 ? -1 : 0}
                        className="group inline-flex items-center gap-3 opacity-75 hover:opacity-100 transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded-full py-1"
                      >
                        <picture>
                          <source srcSet={proj.imageWebp} type="image/webp" />
                          <img
                            src={proj.imagePng}
                            alt=""
                            aria-hidden="true"
                            width={28}
                            height={28}
                            className="h-7 w-7 rounded-full object-cover grayscale group-hover:grayscale-0 ring-1 ring-white/25 transition-all"
                          />
                        </picture>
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

      {/* 2. WHAT I FIX (3-CARD SECTION) */}
      <section aria-labelledby="what-i-fix-heading" className="relative bg-[#030305] border-t border-white/10 py-20 md:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="max-w-[44ch] mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              What I Fix
            </p>
            <h2 id="what-i-fix-heading" className="display-section text-white text-balance">
              Technical clarity for search engines and AI answers.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                index: '01',
                title: 'Technical SEO & Indexing',
                detail:
                  'Crawlability, canonicals, XML sitemaps, internal links, page speed, and metadata fixed directly inside your codebase.',
                href: '/services#technical-seo',
              },
              {
                index: '02',
                title: 'GEO & AEO / AI Citations',
                detail:
                  'JSON-LD schema, llms.txt, AI crawler access, answer-first page structure, and entity clarity for ChatGPT, Perplexity, and AI Overviews.',
                href: '/services#geo-aeo',
              },
              {
                index: '03',
                title: 'White-Label Agency Delivery',
                detail:
                  'Silent backend SEO, GEO, and AEO partner for web design, Webflow, and paid-ads agencies retaining clients after launch.',
                href: '/services#white-label-agencies',
              },
            ].map((card, idx) => (
              <motion.article
                key={card.index}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_CINEMA }}
                className="flex flex-col justify-between rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] p-6 md:p-8"
              >
                <div>
                  <span className="tabular-nums text-xs font-semibold tracking-[0.1em] text-accent">
                    {card.index} / 03
                  </span>
                  <h3 className="mt-4 text-xl md:text-2xl font-medium tracking-[-0.03em] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm md:text-[15px] text-white/75 leading-relaxed">
                    {card.detail}
                  </p>
                </div>
                <div className="mt-7 pt-5 border-t border-white/10">
                  <Link
                    to={card.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-accent transition-colors"
                  >
                    <span>See details</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EXPANDING THREE-COLUMN SERVICE CUTS */}
      <section aria-label="Core capabilities" className="relative bg-[#030305] border-t border-white/10">
        <div
          className={`mmh-cuts flex flex-col md:flex-row min-h-[600px] md:h-[72dvh] w-full ${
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
                <picture>
                  <source srcSet={svc.image} type="image/webp" />
                  <img
                    src={svc.imageFallback}
                    alt={`${svc.shortTitle} service overview`}
                    loading="lazy"
                    width={svc.imageWidth}
                    height={svc.imageHeight}
                    className="mmh-cut-img absolute inset-0 h-full w-full object-cover"
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black/95"
                />

                <div className="relative z-10 flex h-full min-h-[260px] flex-col justify-end p-6 sm:p-8 lg:p-11">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="tabular-nums text-xs font-medium tracking-[0.08em] text-accent">
                      {svc.index} / 03
                    </span>
                    <span className="text-xs font-medium tracking-[0.06em] text-white/75">
                      {svc.ghost}
                    </span>
                  </div>

                  <h2 className="font-medium text-white tracking-[-0.045em] leading-[0.98] text-[clamp(1.8rem,3.3vw,3.4rem)]">
                    {svc.shortTitle}
                  </h2>

                  <p
                    className={`mt-3 max-w-[36ch] text-sm md:text-base text-white/80 leading-relaxed transition-all duration-500 ${
                      active ? 'opacity-100 translate-y-0' : 'md:opacity-75'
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
                      <span>Open details</span>
                      <ArrowRight size={13} weight="bold" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 4. PROOF OF WORK SPOTLIGHT: RENTDIVIDER */}
      <section className="relative bg-black border-t border-white/10 py-20 md:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_CINEMA }}
            className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
                Proof of Work
              </p>
              <h2 className="display-section text-white text-balance">
                RentDivider: built for search and AI answers from day one.
              </h2>
              <p className="mt-5 text-base md:text-lg text-white/75 leading-relaxed max-w-[54ch]">
                RentDivider is my own live product, structured from scratch for high-intent roommate rent-splitting queries and AI answer engines with clean technical architecture, structured data, and fast static pages.
              </p>

              <ul className="mt-7 space-y-2.5 text-sm text-white/80">
                <li>Clean semantic HTML and direct answer formatting for search intent</li>
                <li>Fast static page delivery with zero bloated plugin overhead</li>
                <li>Structured data and focused metadata built directly in code</li>
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={rentDivider.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors"
                >
                  <span>Visit rentdivider.com</span>
                  <ArrowUpRight size={14} weight="bold" />
                </a>
                <Link
                  to="/portfolio/rentdivider-case-study"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-white/25 hover:border-white text-sm font-medium text-white transition-colors"
                >
                  <span>Read the RentDivider case study</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-white/25 hover:border-white text-sm font-medium text-white transition-colors"
                >
                  <span>View full portfolio</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveCaseStudy(rentDivider)}
              aria-label="Inspect RentDivider case study"
              className="group relative overflow-hidden rounded-[6px] border border-white/15 bg-[#030305] text-left shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
            >
              <picture>
                <source srcSet={rentDivider.imageWebp} type="image/webp" />
                <img
                  src={rentDivider.imagePng}
                  alt="RentDivider live product interface built for SEO, GEO, and AEO"
                  loading="lazy"
                  width={rentDivider.imageWidth}
                  height={rentDivider.imageHeight}
                  className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-cinema"
                />
              </picture>
            </button>
          </motion.div>
        </div>
      </section>

      {/* 5. HOW MONTH 1 WORKS */}
      <section className="relative bg-[#030305] border-t border-white/10 py-20 md:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="max-w-[44ch] mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              Process
            </p>
            <h2 className="display-section text-white text-balance">
              How Month 1 works.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MONTH_ONE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] p-6 md:p-7 flex flex-col justify-between min-h-[190px]"
              >
                <span className="tabular-nums text-xs font-semibold tracking-[0.1em] text-accent">
                  STEP {item.step}
                </span>
                <div className="mt-6">
                  <h3 className="text-xl font-medium tracking-[-0.025em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SELECTED WORK INDEX */}
      <section
        id="work"
        className="relative overflow-hidden bg-black border-t border-white/10 py-20 md:py-28 px-5 sm:px-8 scroll-mt-20"
      >
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {PROJECTS.map((proj, idx) => (
            <div
              key={proj.slug}
              className={`absolute inset-0 transition-opacity duration-700 ease-cinema ${
                hoveredWork === idx ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <picture>
                <source srcSet={proj.imageWebp} type="image/webp" />
                <img
                  src={proj.imagePng}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  width={proj.imageWidth}
                  height={proj.imageHeight}
                  className={`absolute top-0 right-0 h-full w-full md:w-[70%] object-cover object-top brightness-[0.38] saturate-[0.8] mmh-scene-img ${
                    hoveredWork === idx ? 'scale-100' : 'scale-[1.06]'
                  }`}
                />
              </picture>
            </div>
          ))}
        </div>

        <div
          className="relative z-10 mx-auto max-w-[1240px]"
          onPointerLeave={() => setHoveredWork(-1)}
        >
          <div className="mb-12 max-w-[44ch]">
            <h2 className="display-section text-white text-balance">
              Selected SEO, GEO &amp; AEO case studies.
            </h2>
            <p className="mt-4 text-base text-white/75 leading-relaxed">
              Hover any project to preview. Select a row to inspect the build details, or open the{' '}
              <Link to="/portfolio/rentdivider-case-study" className="text-white underline decoration-white/30 hover:decoration-white">
                RentDivider case study
              </Link>
              .
            </p>
          </div>

          <ul className="border-t border-white/12">
            {PROJECTS.map((proj, idx) => (
              <li key={proj.slug} className="border-b border-white/12">
                <button
                  type="button"
                  onPointerEnter={() => setHoveredWork(idx)}
                  onFocus={() => setHoveredWork(idx)}
                  onClick={() => setActiveCaseStudy(proj)}
                  className="group w-full py-4 md:py-5 flex items-baseline justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span className="display-row text-white/90 group-hover:text-white group-hover:translate-x-2 transition-all duration-300 ease-cinema">
                    {proj.name}
                  </span>
                  <span className="shrink-0 flex items-center gap-3">
                    <span className="hidden sm:inline-block px-3 py-1 rounded-full border border-white/25 text-xs text-white/85">
                      {proj.workTag}
                    </span>
                    <span className="text-xs sm:text-sm text-white/70 inline-flex items-center gap-1 tabular-nums">
                      <span>{proj.focusLabel}</span>
                      <ArrowUpRight size={13} className="opacity-80 group-hover:opacity-100" />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-white/30 hover:border-white text-sm font-medium text-white transition-colors"
            >
              <span>View all projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. HOMEPAGE Q&A */}
      <section aria-labelledby="home-qa-heading" className="relative bg-black border-t border-white/10 py-20 md:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="max-w-[44ch] mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              Questions
            </p>
            <h2 id="home-qa-heading" className="display-section text-white text-balance">
              Direct answers before we start.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOME_QA.map((item) => (
              <article
                key={item.question}
                className="rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] p-6 md:p-8"
              >
                <h3 className="text-xl md:text-2xl font-medium tracking-[-0.03em] text-white">
                  {item.question}
                </h3>
                <p className="mt-3 text-sm md:text-[15px] text-white/75 leading-relaxed">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLOSING CTA */}
      <section className="relative bg-[#030305] border-t border-white/10 py-24 md:py-32 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px] flex flex-col items-start">
          <h2 className="display-section text-white max-w-[19ch] text-balance">
            Want a quick teardown of your site?
          </h2>
          <p className="mt-5 max-w-[54ch] text-base md:text-lg text-white/75 leading-relaxed">
            Send your URL and I will reply with three specific technical SEO, schema, or AI citation gaps you can fix right away.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <RollButton label="Get a Free 3-Point Audit" to="/contact" />
            <DitherGhostButton label="Book a 15-Min Call" href={CALENDLY_URL} />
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
    </>
  )
}
