import { ArrowUpRight } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL, GITHUB_URL, LINKEDIN_URL } from '../constants.js'
import { RollButton } from '../components/MotionPrimitives.jsx'

export default function About() {
  return (
    <>
      <SEO
        title="About Mobashir Ali"
        description="Meet Mobashir Ali, B.Tech CSE (AI/ML) student and independent builder crafting AI receptionists and fast custom websites."
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[960px]">
          <div className="pb-12 border-b border-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              About
            </p>
            <h1 className="display-section text-white max-w-[16ch] text-balance">
              First-year student, full-time systems builder.
            </h1>
          </div>

          <div className="py-12 space-y-6 text-base md:text-lg text-white/75 leading-relaxed max-w-[65ch]">
            <p>
              I am Mobashir Ali, a first-year{' '}
              <strong className="font-medium text-white">B.Tech Computer Science Engineering</strong>{' '}
              student specializing in{' '}
              <strong className="font-medium text-white">Artificial Intelligence and Machine Learning</strong>.
            </p>
            <p>
              Alongside university coursework, I work independently designing and shipping production digital systems: voice-based AI receptionists and sub-second websites for dental clinics, real estate teams, and local businesses.
            </p>
            <p>
              I started building these systems after seeing small business owners lose high-intent customers to unanswered phones and bloated template websites. Clean code and trained voice agents let local offices run bookings around the clock.
            </p>
          </div>

          {/* Ruled Capabilities */}
          <div className="pt-12 border-t border-white/10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50 mb-8">
              Technical focus
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  num: '01',
                  title: 'Voice AI Pipelines',
                  desc: 'Low-latency conversational receptionists wired directly into live practice calendars and SMS confirmations.',
                },
                {
                  num: '02',
                  title: 'Sub-Second Web Builds',
                  desc: 'Hand-coded React, Astro, and Next.js frontends engineered for 99+ Lighthouse scores and local search.',
                },
                {
                  num: '03',
                  title: 'Custom Automation',
                  desc: 'Targeted Python OCR utilities, SaaS calculators, and real-time lead routing tailored to practice workflows.',
                },
              ].map((item) => (
                <div key={item.num} className="pt-5 border-t border-white/15">
                  <span className="tabular-nums text-xl font-medium text-accent">{item.num}</span>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/60 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full border border-white/20 hover:border-white text-sm text-white/85 hover:text-white transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full border border-white/20 hover:border-white text-sm text-white/85 hover:text-white transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Closing CTA */}
          <div className="mt-16 pt-12 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-medium tracking-[-0.03em] text-white">
                Want to collaborate?
              </h2>
              <p className="mt-1.5 text-sm text-white/60">
                Book a 20-minute session to review website performance or voice AI integration.
              </p>
            </div>
            <RollButton label="Book a call" href={CALENDLY_URL} />
          </div>
        </div>
      </section>
    </>
  )
}
