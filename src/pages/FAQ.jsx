import { useMemo, useState } from 'react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL } from '../constants.js'
import { FAQS } from '../data/siteData.js'
import { DitherGhostButton, RollButton } from '../components/MotionPrimitives.jsx'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const faqSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    }),
    []
  )

  return (
    <>
      <SEO
        title="FAQ | SEO, GEO, AEO & Pricing"
        description="Answers to common questions about Technical SEO, GEO, AEO, ChatGPT and Perplexity citation tracking, white-label agency partnerships, first 30 days, and pricing."
        jsonLd={faqSchema}
        jsonLdId="faq-page-jsonld"
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px] grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-12 md:gap-16 items-start">
          <div className="md:sticky md:top-24">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              FAQ
            </p>
            <h1 className="display-section text-white max-w-[12ch] text-balance">
              Questions before we <em className="not-italic text-accent">start.</em>
            </h1>
            <p className="mt-5 max-w-[38ch] text-base text-white/75 leading-relaxed">
              Direct answers on how Technical SEO, GEO, and AEO work, what happens in Month 1, and how pricing and agency partnerships are structured.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <RollButton label="Get a Free 3-Point Audit" to="/contact" />
              <DitherGhostButton label="Book a 15-Min Call" href={CALENDLY_URL} />
            </div>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index
              const panelId = `faq-panel-${index}`
              const triggerId = `faq-trigger-${index}`
              return (
                <div
                  key={faq.question}
                  className={`rounded-xl transition-colors ${
                    isOpen
                      ? 'bg-white/[0.07] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16),inset_3px_0_0_#4d6bff]'
                      : 'bg-white/[0.035] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] hover:bg-white/[0.055]'
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="w-full grid grid-cols-[auto_1fr_auto] items-center gap-4 p-5 md:p-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded-xl"
                  >
                    <span className="tabular-nums text-xs font-semibold tracking-[0.08em] text-accent">
                      0{index + 1}
                    </span>
                    <span className="text-base md:text-lg font-medium tracking-[-0.02em] text-white">
                      {faq.question}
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
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="px-5 md:px-6 pb-6 pl-[52px] md:pl-[58px]"
                    >
                      <p className="text-sm md:text-base text-white/75 leading-relaxed max-w-[60ch]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
