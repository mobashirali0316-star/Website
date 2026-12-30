import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { PROJECTS } from '../data/siteData.js'
import { DitherGhostButton, RollButton } from '../components/MotionPrimitives.jsx'
import { caseStudyJsonLd, getPageMeta } from '../seo/site.js'

const project = PROJECTS.find((item) => item.slug === 'rentdivider')
const meta = getPageMeta('/portfolio/rentdivider-case-study')

export default function RentDividerCaseStudy() {
  return (
    <>
      <SEO
        title={meta.title}
        description={meta.description}
        jsonLd={caseStudyJsonLd()}
        jsonLdId="case-study-jsonld"
      />

      <article className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[960px]">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to portfolio</span>
          </Link>

          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
            Case study
          </p>
          <h1 className="display-section text-white max-w-[18ch] text-balance">
            RentDivider: SEO, GEO &amp; AEO from day one.
          </h1>
          <p className="mt-5 max-w-[62ch] text-base md:text-lg text-white/75 leading-relaxed">
            {project.description}
          </p>

          <div className="mt-8 overflow-hidden rounded-[6px] border border-white/12 bg-[#030305]">
            <picture>
              <source srcSet={project.imageWebp} type="image/webp" />
              <img
                src={project.imagePng}
                alt="RentDivider live product interface built for SEO, GEO, and AEO"
                width={project.imageWidth}
                height={project.imageHeight}
                className="w-full aspect-[16/10] object-cover object-top"
              />
            </picture>
          </div>

          <section className="mt-14 pt-10 border-t border-white/10">
            <h2 className="text-2xl md:text-3xl font-medium tracking-[-0.03em] text-white">Problem</h2>
            <p className="mt-4 text-base md:text-lg text-white/80 leading-relaxed max-w-[65ch]">
              {project.problem}
            </p>
          </section>

          <section className="mt-12 pt-10 border-t border-white/10">
            <h2 className="text-2xl md:text-3xl font-medium tracking-[-0.03em] text-white">
              What I changed
            </h2>
            <p className="mt-4 text-base md:text-lg text-white/80 leading-relaxed max-w-[65ch]">
              {project.solution}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm md:text-base text-white/80">
              <li>Clean semantic HTML and direct answer formatting for search intent</li>
              <li>Fast static page delivery with a React and Vite stack</li>
              <li>Structured data and focused metadata built directly in code</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/12 font-mono text-[11px] text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section className="mt-12 pt-10 border-t border-white/10">
            <h2 className="text-2xl md:text-3xl font-medium tracking-[-0.03em] text-white">Results</h2>
            <div
              hidden
              dangerouslySetInnerHTML={{
                __html:
                  '<!-- Mobashir: fill in the Results placeholders below with real Search Console, ranking, and AI citation numbers. Do not publish invented metrics. -->',
              }}
            />
            <p className="mt-4 text-base text-white/80 leading-relaxed max-w-[65ch]">
              The live product is published at{' '}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline decoration-white/30 hover:decoration-white"
              >
                {project.linkText}
              </a>
              . Search performance numbers are not listed here yet.
            </p>
            <ul className="mt-6 space-y-3 text-sm md:text-base text-white/80">
              <li>[Add Search Console clicks before/after]</li>
              <li>[Add Search Console impressions before/after]</li>
              <li>[Add ranking or query notes from Search Console]</li>
              <li>[Add AI citation notes from ChatGPT, Perplexity, or Google AI Overviews]</li>
            </ul>
          </section>

          <section className="mt-12 pt-10 border-t border-white/10">
            <h2 className="text-2xl md:text-3xl font-medium tracking-[-0.03em] text-white">
              Dates &amp; sources
            </h2>
            <div
              hidden
              dangerouslySetInnerHTML={{
                __html:
                  '<!-- Mobashir: add the real project start date, ship date, and any source links you want cited. Leave placeholders until those facts are confirmed. -->',
              }}
            />
            <ul className="mt-4 space-y-3 text-sm md:text-base text-white/80">
              <li>
                Live product:{' '}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-white/30 hover:decoration-white"
                >
                  {project.url}
                </a>
              </li>
              <li>
                Portfolio listing:{' '}
                <Link to="/portfolio?project=rentdivider" className="text-white underline decoration-white/30 hover:decoration-white">
                  /portfolio?project=rentdivider
                </Link>
              </li>
              <li>[Add project start date]</li>
              <li>[Add ship or launch date]</li>
              <li>[Add Search Console or analytics source links]</li>
            </ul>
          </section>

          <div className="mt-14 pt-10 border-t border-white/10 flex flex-wrap items-center gap-3.5">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors"
            >
              <span>Visit rentdivider.com</span>
              <ArrowUpRight size={14} weight="bold" />
            </a>
            <RollButton label="Get a Free 3-Point Audit" to="/contact" />
            <DitherGhostButton label="View portfolio" to="/portfolio" />
          </div>
        </div>
      </article>
    </>
  )
}
