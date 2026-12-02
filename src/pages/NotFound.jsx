import { Warning } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { DitherGhostButton, RollButton } from '../components/MotionPrimitives.jsx'

export default function NotFound() {
  return (
    <>
      <SEO
        title="404: Page Not Found"
        description="The page you are looking for does not exist or has moved."
        noIndex={true}
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white flex items-center justify-center px-5 py-20 text-center">
        <div className="max-w-md w-full flex flex-col items-center">
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.06] border border-white/20 text-accent">
            <Warning size={22} weight="regular" />
          </div>

          <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/70 mb-3">
            404 Not Found
          </span>
          <h1 className="text-3xl md:text-5xl font-medium tracking-[-0.04em] text-white mb-4">
            Page not found
          </h1>
          <p className="text-base text-white/75 leading-relaxed mb-8">
            The route you requested does not exist or has moved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <RollButton label="Back home" to="/" />
            <DitherGhostButton label="View portfolio" to="/portfolio" />
          </div>
        </div>
      </section>
    </>
  )
}
