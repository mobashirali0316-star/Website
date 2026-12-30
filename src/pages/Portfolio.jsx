import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL } from '../constants.js'
import { PROJECTS } from '../data/siteData.js'
import { CaseStudyDrawer, DitherGhostButton, RollButton } from '../components/MotionPrimitives.jsx'
import { getPageMeta } from '../seo/site.js'

const EASE_CINEMA = [0.2, 0.7, 0.1, 1]

export default function Portfolio() {
  const reduce = useReducedMotion()
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeProject, setActiveProject] = useState(null)

  useEffect(() => {
    const slug = searchParams.get('project')
    if (!slug) return
    const found = PROJECTS.find((p) => p.slug === slug)
    if (found) setActiveProject(found)
  }, [searchParams])

  const closeCaseStudy = () => {
    setActiveProject(null)
    if (searchParams.has('project')) {
      setSearchParams({}, { replace: true })
    }
  }

  const featured = PROJECTS.find((p) => p.slug === 'rentdivider')
  const localSeoBuilds = PROJECTS.filter((p) => p.group === 'local-seo')
  const meta = getPageMeta('/portfolio')

  return (
    <>
      <SEO title={meta.title} description={meta.description} />

      <section className="relative min-h-[calc(100dvh-4rem)] bg-[#030305] pt-14 pb-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[1240px]">
          <div className="max-w-[52ch] mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              Portfolio
            </p>
            <h1 className="display-section text-white text-balance">
              Built for search visibility, technical structure, and conversion.
            </h1>
            <p className="mt-4 text-base md:text-lg text-white/75 leading-relaxed">
              Focused real work only: product-led SEO, GEO, and AEO on my own live product, plus local SEO case studies for clinics.
            </p>
          </div>

          {/* Featured Case Study: RentDivider */}
          {featured && (
            <motion.article
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_CINEMA }}
              className="mb-20 rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12 items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                    {featured.type}
                  </span>
                  <span className="rounded-full border border-white/20 px-3 py-0.5 text-xs text-white/80">
                    {featured.workTag}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.035em] text-white">
                  {featured.name}
                </h2>
                <p className="mt-4 text-sm md:text-base text-white/80 leading-relaxed">
                  {featured.description}
                </p>
                <div className="mt-6 space-y-3 text-sm text-white/75 border-t border-white/10 pt-5">
                  <p>
                    <strong className="font-medium text-white">Problem: </strong>
                    {featured.problem}
                  </p>
                  <p>
                    <strong className="font-medium text-white">Approach: </strong>
                    {featured.solution}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {featured.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/12 font-mono text-[11px] text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={featured.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90 transition-colors"
                  >
                    <span>Visit {featured.linkText}</span>
                    <ArrowUpRight size={13} weight="bold" />
                  </a>
                  <Link
                    to="/portfolio/rentdivider-case-study"
                    className="text-sm font-medium text-white/85 hover:text-accent transition-colors"
                  >
                    Read the case study
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveProject(featured)}
                    className="text-sm font-medium text-white/85 hover:text-accent transition-colors"
                  >
                    Inspect details
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(featured)}
                aria-label={`Inspect ${featured.name} case study`}
                className="group overflow-hidden rounded-[6px] border border-white/12 bg-black text-left"
              >
                <picture>
                  <source srcSet={featured.imageWebp} type="image/webp" />
                  <img
                    src={featured.imagePng}
                    alt={`${featured.name} product preview`}
                    width={featured.imageWidth}
                    height={featured.imageHeight}
                    className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-cinema"
                  />
                </picture>
              </button>
            </motion.article>
          )}

          {/* Secondary Section: Local SEO Case Studies */}
          <div>
            <div className="mb-8 pb-5 border-b border-white/12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-2">
                Local Search &amp; Performance
              </p>
              <h2 className="text-2xl md:text-3xl font-medium tracking-[-0.03em] text-white">
                Local SEO Case Studies
              </h2>
              <p className="mt-2 text-sm md:text-base text-white/70 max-w-[60ch]">
                Structured service pages, local search setup, fast Astro and React performance, and clean metadata across three dental clinic builds.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {localSeoBuilds.map((project) => (
                <article
                  key={project.slug}
                  className="group flex flex-col justify-between rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] p-6 hover:bg-white/[0.06] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                        {project.workTag}
                      </span>
                      <span className="tabular-nums text-[11px] text-white/65">
                        {project.focusLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Inspect ${project.name} details`}
                      className="block w-full overflow-hidden rounded-[6px] border border-white/10 bg-black mb-4 text-left"
                    >
                      <picture>
                        <source srcSet={project.imageWebp} type="image/webp" />
                        <img
                          src={project.imagePng}
                          alt={`${project.name} local SEO case study preview`}
                          loading="lazy"
                          width={project.imageWidth}
                          height={project.imageHeight}
                          className="h-44 w-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-cinema"
                        />
                      </picture>
                    </button>

                    <h3 className="text-xl font-medium tracking-[-0.025em] text-white">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm text-white/75 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/12 font-mono text-[10px] text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-xs font-medium text-white hover:text-accent transition-colors"
                    >
                      Inspect details
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-white/80 hover:text-white transition-colors truncate"
                    >
                      <span className="truncate">{project.linkText}</span>
                      <ArrowUpRight size={13} className="shrink-0" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-20 pt-14 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-medium tracking-[-0.03em] text-white">
                Want me to review your site&apos;s technical SEO and AI visibility?
              </h2>
              <p className="mt-2 text-sm md:text-base text-white/70">
                Drop your URL for a free 3-point teardown covering crawlability, schema, and AI citations.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <RollButton label="Get a Free 3-Point Audit" to="/contact" />
              <DitherGhostButton label="Book a 15-Min Call" href={CALENDLY_URL} />
            </div>
          </div>
        </div>
      </section>

      <CaseStudyDrawer
        project={activeProject}
        onClose={closeCaseStudy}
        backLabel="All work"
      />
    </>
  )
}
