import { useState } from 'react'
import SEO from '../components/SEO.jsx'
import { BRAND, CALENDLY_URL } from '../constants.js'
import { FAQS } from '../data/siteData.js'
import { RollButton } from '../components/MotionPrimitives.jsx'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <>
      <SEO
        title={`Frequently Asked Questions | ${BRAND}`}
        description="Answers to common questions about AI voice receptionists, custom websites, CRM integrations, pricing, and delivery timelines."
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px] grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-12 md:gap-16 items-start">
          <div className="md:sticky md:top-24">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              FAQ
            </p>
            <h1 className="display-section text-white max-w-[11ch] text-balance">
              Before you <em className="not-italic text-accent">book a call.</em>
            </h1>
            <p className="mt-5 max-w-[38ch] text-base text-white/65 leading-relaxed">
              Direct answers on how our voice agents connect, how fast custom sites launch, and how pricing works.
            </p>
            <div className="mt-8">
              <RollButton label="Book a call" href={CALENDLY_URL} />
            </div>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index
              return (
                <div
                  key={faq.question}
                  className={`rounded-xl transition-colors ${
                    isOpen
                      ? 'bg-white/[0.07] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14),inset_3px_0_0_#4d6bff]'
                      : 'bg-white/[0.035] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] hover:bg-white/[0.055]'
                  }`}
                >
                  <button
                    type="button"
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
                          : 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)] text-white'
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
                    <div className="px-5 md:px-6 pb-6 pl-[52px] md:pl-[58px]">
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
