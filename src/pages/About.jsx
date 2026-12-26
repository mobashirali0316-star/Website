import { ArrowUpRight } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL, GITHUB_URL, LINKEDIN_URL, X_URL } from '../constants.js'
import { RollButton, DitherGhostButton } from '../components/MotionPrimitives.jsx'

export default function About() {
  return (
    <>
      <SEO
        title="About | Technical SEO, GEO & AEO Specialist"
        description="Meet Mobashir Ali, a Computer Science student and hands-on Technical SEO, GEO, and AEO specialist working with international SaaS founders and digital agencies."
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[960px]">
          <div className="pb-12 border-b border-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              About
            </p>
            <h1 className="display-section text-white max-w-[19ch] text-balance">
              SEO strategy backed by actual code implementation.
            </h1>
          </div>

          <div className="py-12 space-y-6 text-base md:text-lg text-white/80 leading-relaxed max-w-[65ch]">
            <p>
              I am Mobashir Ali, a{' '}
              <strong className="font-medium text-white">Computer Science student</strong>{' '}
              and hands-on{' '}
              <strong className="font-medium text-white">Technical SEO, GEO, and AEO specialist</strong>{' '}
              working with international B2B SaaS founders, AI tool builders, and digital agencies.
            </p>
            <p>
              Most SEO work stalls between the audit and engineering. Because I write code (React, Astro, Tailwind, Python, JSON-LD schema, and semantic HTML), I bridge that gap directly. Instead of handing over vague slide decks, I ship changes that search engines and LLMs can actually read, index, and cite.
            </p>
            <p>
              Whether you need a clean technical foundation before scaling content, stronger citation readiness across ChatGPT and Perplexity, or a quiet white-label partner to handle post-launch SEO for agency clients, the focus stays practical and measurable.
            </p>
          </div>

          {/* Technical Focus */}
          <div className="pt-12 border-t border-white/10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70 mb-8">
              What I work with
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  num: '01',
                  title: 'Technical SEO',
                  desc: 'Crawlability, canonicals, XML sitemaps, internal linking, robots.txt, Core Web Vitals, and Search Console debugging.',
                },
                {
                  num: '02',
                  title: 'GEO & AEO',
                  desc: 'Entity clarity, JSON-LD structured data, llms.txt, AI crawler access, and answer-first page copy for LLM citations.',
                },
                {
                  num: '03',
                  title: 'Code Implementation',
                  desc: 'Hands-on shipping in React, Astro, Next.js, Tailwind, HTML, and Python scripts so fixes go live cleanly.',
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
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full border border-white/20 hover:border-white text-sm text-white/85 hover:text-white transition-colors"
              >
                <span>X</span>
                <ArrowUpRight size={13} />
              </a>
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
                Want a quick review of your site?
              </h2>
              <p className="mt-1.5 text-sm text-white/70">
                Send your URL for a free 3-point SEO and GEO teardown, or book a 15-minute call.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <RollButton label="Get a Free 3-Point Audit" to="/contact" />
              <DitherGhostButton label="Book a 15-Min Call" href={CALENDLY_URL} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
