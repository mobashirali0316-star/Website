import { ArrowUpRight } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL, GITHUB_URL, LINKEDIN_URL } from '../constants.js'
import { RollButton, DitherGhostButton } from '../components/MotionPrimitives.jsx'

export default function About() {
  return (
    <>
      <SEO
        title="About Mobashir Ali"
        description="Meet Mobashir Ali, a developer and B.Tech CSE (AI/ML) student building modern websites and exploring practical AI solutions."
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[960px]">
          <div className="pb-12 border-b border-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              About
            </p>
            <h1 className="display-section text-white max-w-[18ch] text-balance">
              Building on the web, exploring practical AI.
            </h1>
          </div>

          <div className="py-12 space-y-6 text-base md:text-lg text-white/80 leading-relaxed max-w-[65ch]">
            <p>
              I am Mobashir Ali, a{' '}
              <strong className="font-medium text-white">B.Tech Computer Science Engineering</strong>{' '}
              student specializing in{' '}
              <strong className="font-medium text-white">Artificial Intelligence and Machine Learning</strong>.
            </p>
            <p>
              Alongside my studies, I design and develop modern websites and build practical AI-powered solutions focused on improving digital presence, user clarity, and everyday business workflows.
            </p>
            <p>
              My focus is straightforward engineering: clean, responsive frontend interfaces paired with practical automation tools like conversational intake assistants, scheduling connections, and focused web utilities.
            </p>
          </div>

          {/* Ruled Capabilities */}
          <div className="pt-12 border-t border-white/10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70 mb-8">
              Technical focus
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  num: '01',
                  title: 'Voice & Workflow AI',
                  desc: 'Conversational intake flows and webhook automations connected to calendars and confirmation notifications.',
                },
                {
                  num: '02',
                  title: 'Modern Web Builds',
                  desc: 'Responsive React, Astro, and Tailwind interfaces crafted for readability, accessibility, and clean SEO structure.',
                },
                {
                  num: '03',
                  title: 'Practical Tooling',
                  desc: 'Focused Python OCR utilities, web calculators, and clean browser interfaces tailored to real user tasks.',
                },
              ].map((item) => (
                <div key={item.num} className="pt-5 border-t border-white/15">
                  <span className="tabular-nums text-xl font-medium text-accent">{item.num}</span>
                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">{item.desc}</p>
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
              <p className="mt-1.5 text-sm text-white/70">
                Send a message or schedule a quick call to discuss a website or AI workflow project.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <RollButton label="Let's Connect" to="/contact" />
              <DitherGhostButton label="Book a call" href={CALENDLY_URL} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
