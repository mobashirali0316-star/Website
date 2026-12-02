import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Play } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL } from '../constants.js'
import { FAQS, SERVICES } from '../data/siteData.js'
import { LoomTheaterModal, RollButton } from '../components/MotionPrimitives.jsx'

const EASE_CINEMA = [0.2, 0.7, 0.1, 1]

export default function ServicesPage() {
  const reduce = useReducedMotion()
  const { hash } = useLocation()
  const [openFaq, setOpenFaq] = useState(0)
  const [demoOpen, setDemoOpen] = useState(false)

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
        title="Services & Systems"
        description="Web development and practical AI workflow solutions built by Mobashir Ali to support modern businesses."
      />

      {/* Header */}
      <section className="bg-black pt-16 pb-14 md:pt-24 md:pb-20 px-5 sm:px-8 border-b border-white/10">
        <div className="mx-auto max-w-[1240px]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
            Systems
          </p>
          <h1 className="display-section text-white max-w-[16ch] text-balance">
            Practical web systems, thoughtfully built.
          </h1>
          <p className="mt-5 max-w-[54ch] text-base md:text-lg text-white/75 leading-relaxed">
            Modern web development and practical AI-powered workflows focused on helping businesses improve their digital presence and day-to-day responsiveness.
          </p>
        </div>
      </section>

      {/* Core Service Blocks */}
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
                <p className="mt-4 max-w-[52ch] text-base md:text-lg text-white/75 leading-relaxed">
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
                    alt={`${svc.title} interface visual`}
                    loading="lazy"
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
                      ? 'mode: voice-automation'
                      : idx === 1
                        ? 'stack: react-vite-static'
                        : 'focus: workflow-ops'}
                  </span>
                  {idx === 0 && (
                    <button
                      type="button"
                      onClick={() => setDemoOpen(true)}
                      className="inline-flex items-center gap-2 rounded-full bg-white text-black px-3.5 py-1.5 text-xs font-semibold hover:bg-white/90 transition-colors"
                    >
                      <Play size={11} weight="fill" />
                      <span>Watch demo</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Embedded Video Walkthrough */}
      <section className="bg-black border-t border-white/10 py-20 md:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-[1120px]">
          <div className="max-w-[44ch] mb-10">
            <h2 className="display-section text-white text-balance">
              AI Receptionist Walkthrough
            </h2>
            <p className="mt-4 text-base text-white/75 leading-relaxed">
              Watch how a voice agent answers calls, captures scheduling questions, and connects to a live booking flow.
            </p>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-[6px] border border-white/15 bg-black shadow-[0_32px_96px_rgba(0,0,0,0.75)]">
            <iframe
              src="https://www.loom.com/embed/c50c653d691f40cf863b8737ea336789"
              title="AI Receptionist Loom Walkthrough"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </section>

      {/* Architecture Notes */}
      <section className="bg-[#030305] border-t border-white/10 py-20 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <h2 className="text-2xl md:text-4xl font-medium tracking-[-0.035em] text-white max-w-[26ch] mb-12">
            How modern web builds and AI workflows fit together
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 text-[15px] text-white/75 leading-relaxed">
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-medium text-white mb-2">
                  Handling inquiries outside business hours
                </h3>
                <p>
                  When small teams or clinics are busy serving customers, unanswered calls often result in missed inquiries. An AI voice agent can greet callers promptly, answer routine service questions, and log follow-up details.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-white mb-2">
                  Direct scheduling and confirmation workflows
                </h3>
                <p>
                  Automation pipelines can connect directly via webhooks and APIs into tools such as Calendly or CRM calendars, checking open slots and sending structured confirmation notifications.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-medium text-white mb-2">
                  Why custom React and Astro stay lightweight
                </h3>
                <p>
                  Heavy page-builder templates often bundle unnecessary runtime scripts and plugins. Hand-coded static and modular frontend builds keep markup cleaner, improve perceived speed, and make technical SEO straightforward.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-medium text-white mb-2">
                  Clean source ownership
                </h3>
                <ul className="mt-3 space-y-2">
                  {[
                    'Custom React, Astro, and Tailwind interfaces built for clarity',
                    'Practical AI voice and workflow integrations tailored to real use cases',
                    'Full source repository handover with no page-builder lock-in',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-white/75">
                      <Check size={16} weight="bold" className="text-accent mt-1 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky FAQ Block (MMH sp-faq-grid pattern) */}
      <section className="bg-black border-t border-white/10 py-20 md:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px] grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-16 items-start">
          <div className="md:sticky md:top-24">
            <h2 className="display-section text-white max-w-[12ch] text-balance">
              Questions before we <em className="not-italic text-accent">connect.</em>
            </h2>
            <div className="mt-7 flex flex-wrap gap-3">
              <RollButton label="Let's Connect" to="/contact" />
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
                  {isOpen && (
                    <div id={panelId} role="region" aria-labelledby={headingId} className="px-5 pb-5 pl-[52px]">
                      <p className="text-sm md:text-base text-white/75 leading-relaxed max-w-[58ch]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <LoomTheaterModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  )
}
