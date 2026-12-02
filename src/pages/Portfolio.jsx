import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL } from '../constants.js'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/siteData.js'
import { CaseStudyDrawer, DitherGhostButton, RollButton } from '../components/MotionPrimitives.jsx'

const EASE_CINEMA = [0.2, 0.7, 0.1, 1]

export default function Portfolio() {
  const reduce = useReducedMotion()
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [hoveredIdx, setHoveredIdx] = useState(-1)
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

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory)

  return (
    <>
      <SEO
        title="Portfolio & Case Studies"
        description="Browse modern websites, web applications, and practical AI workflow builds by Mobashir Ali."
      />

      {/* Interactive Ruled Directory + Ambient Preview */}
      <section className="relative min-h-[calc(100dvh-4rem)] overflow-hidden bg-[#030305] pt-14 pb-24 px-5 sm:px-8">
        {/* Background hover scene */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          {filteredProjects.map((proj, idx) => (
            <div
              key={proj.slug}
              className={`absolute inset-0 transition-opacity duration-700 ease-cinema ${
                hoveredIdx === idx ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <picture>
                <source srcSet={proj.imageWebp} type="image/webp" />
                <img
                  src={proj.imagePng}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className={`absolute top-0 right-0 h-full w-full md:w-[70%] object-cover object-top brightness-[0.34] saturate-[0.8] mmh-scene-img ${
                    hoveredIdx === idx ? 'scale-100' : 'scale-[1.06]'
                  }`}
                />
              </picture>
            </div>
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-[1240px]">
          <div className="max-w-[46ch] mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              Work
            </p>
            <h1 className="display-section text-white text-balance">
              Web builds and AI workflow projects.
            </h1>
            <p className="mt-4 text-base md:text-lg text-white/75 leading-relaxed">
              Web applications, practice interfaces, and AI automation prototypes built to solve real workflow problems.
            </p>
          </div>

          {/* Category Pill Filters */}
          <div className="flex flex-wrap gap-2 pb-8">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(category)
                    setHoveredIdx(-1)
                  }}
                  className={`h-9 px-4 rounded-full text-xs font-medium tracking-[-0.01em] transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-black'
                      : 'bg-white/[0.05] text-white/75 hover:text-white border border-white/15'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          {/* Interactive Ruled List */}
          <ul
            className="border-t border-white/12 mb-16"
            onPointerLeave={() => setHoveredIdx(-1)}
          >
            {filteredProjects.map((proj, idx) => (
              <li key={proj.slug} className="border-b border-white/12">
                <button
                  type="button"
                  onPointerEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onClick={() => setActiveProject(proj)}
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

          {/* Visual Cards Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.slug}
                  layout
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: EASE_CINEMA }}
                  className="group relative flex flex-col justify-between rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] p-6 md:p-7 hover:bg-white/[0.06] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                        {project.type}
                      </span>
                      <span className="tabular-nums text-xs text-white/70">{project.focusLabel}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      aria-label={`Inspect ${project.name} project details`}
                      className="block w-full overflow-hidden rounded-[6px] border border-white/10 bg-black mb-5 text-left"
                    >
                      <picture>
                        <source srcSet={project.imageWebp} type="image/webp" />
                        <img
                          src={project.imagePng}
                          alt={`${project.name} interface preview`}
                          loading="lazy"
                          className="h-52 w-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-cinema"
                        />
                      </picture>
                    </button>

                    <h2 className="text-xl md:text-2xl font-medium tracking-[-0.03em] text-white">
                      {project.name}
                    </h2>
                    <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/12 font-mono text-[11px] text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-sm font-medium text-white hover:text-accent transition-colors"
                    >
                      Inspect details
                    </button>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-white/80 hover:text-white transition-colors truncate"
                    >
                      <span className="truncate">{project.linkText}</span>
                      <ArrowUpRight size={14} className="shrink-0" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Bottom Call to Action */}
          <div className="mt-20 pt-14 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-medium tracking-[-0.03em] text-white">
                Interested in collaborating on a build?
              </h2>
              <p className="mt-2 text-sm md:text-base text-white/70">
                Send a message to discuss your website goals or practical AI workflow idea.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <RollButton label="Let's Connect" to="/contact" />
              <DitherGhostButton label="Book a call" href={CALENDLY_URL} />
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
