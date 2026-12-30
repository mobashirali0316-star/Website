import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Check } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL } from '../constants.js'
import { ENGAGEMENT_OPTIONS, FAQS, SERVICES } from '../data/siteData.js'
import { DitherGhostButton, RollButton } from '../components/MotionPrimitives.jsx'
import { getPageMeta, servicesJsonLd } from '../seo/site.js'

const EASE_CINEMA = [0.2, 0.7, 0.1, 1]

export default function ServicesPage() {
  const reduce = useReducedMotion()
  const { hash } = useLocation()
  const [openFaq, setOpenFaq] = useState(0)
  const meta = getPageMeta('/services')

  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.replace('#', ''))
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80)
    }
  }, [hash])

  return (
    <>
      <SEO
        fullTitleOverride={meta.fullTitleOverride}
        description={meta.description}
        jsonLd={servicesJsonLd()}
        jsonLdId="services-jsonld"
      />

      {/* Header */}
      <section className="bg-black pt-16 pb-14 md:pt-24 md:pb-20 px-5 sm:px-8 border-b border-white/10">
        <div className="mx-auto max-w-[1240px]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
            Services
          </p>
          <h1 className="display-section text-white max-w-[18ch] text-balance">
            Technical SEO, GEO &amp; AEO shipped directly in code.
          </h1>
          <p className="mt-5 max-w-[56ch] text-base md:text-lg text-white/75 leading-relaxed">
            Built for B2B SaaS teams, AI startups, and white-label agencies that want clean crawl architecture and real AI citation readiness without bloated slide decks.
          </p>
        </div>
      </section>

      {/* 3 Core Offers */}
      <section className="bg-[#030305] px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px] divide-y divide-white/10">
          {SERVICES.map((svc, idx) => (
            <motion.article
              key={svc.id}
              id={svc.id}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: EASE_CINEMA }}
              className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-center scroll-mt-20"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="tabular-nums text-xs font-semibold tracking-[0.12em] text-accent">
                    {svc.index} / 03
                  </span>
                  <span className="text-xs font-medium tracking-[0.06em] text-white/70">
                    {svc.ghost}
                  </span>
                </div>

                <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.04em] leading-[1.02] text-white">
                  {svc.title}
                </h2>
                <p className="mt-4 max-w-[54ch] text-base md:text-lg text-white/75 leading-relaxed">
                  {svc.heroSub}
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/10 pt-7">
                  {svc.specs.map((spec) => (
                    <div key={spec.code}>
                      <span className="tabular-nums text-sm font-medium text-accent">
                        {spec.code}
                      </span>
                      <h3 className="mt-2 text-base font-medium text-white">{spec.title}</h3>
                      <p className="mt-1.5 text-sm text-white/70 leading-relaxed">{spec.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-8 pt-6 border-t border-white/10">
                  {svc.highlights.map((st) => (
                    <div key={st.label}>
                      <p className="tabular-nums text-xl md:text-2xl font-medium tracking-[-0.03em] text-white">
                        {st.value}
                      </p>
                      <p className="mt-1 text-xs text-white/70">{st.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[6px] border border-white/12 bg-black aspect-[4/3] lg:aspect-[4/4.4]">
                <picture>
                  <source srcSet={svc.image} type="image/webp" />
                  <img
                    src={svc.imageFallback}
                    alt={`${svc.title} overview visual`}
                    loading="lazy"
                    width={svc.imageWidth}
                    height={svc.imageHeight}
                    className="h-full w-full object-cover opacity-90"
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/25"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-white/80">
                    {idx === 0
                      ? 'focus: crawl-and-indexing'
                      : idx === 1
                        ? 'focus: geo-aeo-citations'
                        : 'mode: white-label-agency'}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Engagement Options */}
      <section className="bg-black border-t border-white/10 py-20 md:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="max-w-[44ch] mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              Engagement Options
            </p>
            <h2 className="display-section text-white text-balance">
              Simple ways to work together.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ENGAGEMENT_OPTIONS.map((option) => (
              <div
                key={option.name}
                className="rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] p-7 md:p-9 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.03em] text-white">
                    {option.name}
                  </h3>
                  <p className="mt-2 font-mono text-sm text-accent">{option.price}</p>
                  <p className="mt-4 text-sm md:text-base text-white/75 leading-relaxed">
                    {option.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-white/80">
                    {option.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <Check size={16} weight="bold" className="text-accent mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-3">
                  <RollButton label="Get a Free 3-Point Audit" to="/contact" />
                  <DitherGhostButton label="Book a 15-Min Call" href={CALENDLY_URL} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky FAQ Block */}
      <section className="bg-[#030305] border-t border-white/10 py-20 md:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px] grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-16 items-start">
          <div className="md:sticky md:top-24">
            <h2 className="display-section text-white max-w-[12ch] text-balance">
              Questions before we <em className="not-italic text-accent">start.</em>
            </h2>
            <div className="mt-7 flex flex-wrap gap-3">
              <RollButton label="Get a Free 3-Point Audit" to="/contact" />
              <DitherGhostButton label="Book a 15-Min Call" href={CALENDLY_URL} />
            </div>
          </div>

          <div className="space-y-2.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              const panelId = `services-faq-panel-${idx}`
              const headingId = `services-faq-trigger-${idx}`
              return (
                <div
                  key={item.question}
                  className={`rounded-xl transition-colors ${
                    isOpen
                      ? 'bg-white/[0.07] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16),inset_3px_0_0_#4d6bff]'
                      : 'bg-white/[0.035] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] hover:bg-white/[0.055]'
                  }`}
                >
                  <button
                    id={headingId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full grid grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-4 text-left"
                  >
                    <span className="tabular-nums text-xs font-semibold tracking-[0.08em] text-accent">
                      0{idx + 1}
                    </span>
                    <span className="text-base md:text-lg font-medium tracking-[-0.02em] text-white">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative h-8 w-8 rounded-full transition-all duration-300 ${
                        isOpen
                          ? 'bg-accent text-white rotate-180'
                          : 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.32)] text-white'
                      }`}
                    >
                      <span className="absolute left-2.5 top-[15px] h-[2px] w-3 bg-current rounded-full" />
                      <span
                        className={`absolute left-2.5 top-[15px] h-[2px] w-3 bg-current rounded-full transition-transform duration-300 ${
                          isOpen ? 'rotate-0' : 'rotate-90'
                        }`}
                      />
                    </span>
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headingId}
                    hidden={!isOpen}
                    className="px-5 pb-5 pl-[52px]"
                  >
                    <p className="text-sm md:text-base text-white/75 leading-relaxed max-w-[58ch]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
