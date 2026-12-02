import { WarningCircle } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { RollButton } from '../components/MotionPrimitives.jsx'

export default function ErrorPage({ code = 500 }) {
  const is505 = code === 505
  const errorTitle = is505 ? 'HTTP Version Not Supported' : 'Something went wrong'
  const errorDesc = is505
    ? 'The server does not support the HTTP protocol version used in this request.'
    : 'We encountered a runtime application error. Reload the page or return home.'

  return (
    <>
      <SEO title={`${code}: ${errorTitle}`} description={errorDesc} noIndex={true} />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white flex items-center justify-center px-5 py-20 text-center">
        <div className="max-w-md w-full flex flex-col items-center">
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 border border-red-500/25 text-red-400">
            <WarningCircle size={22} weight="regular" />
          </div>

          <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/70 mb-3">
            Error {code}
          </span>
          <h1 className="text-3xl md:text-4xl font-medium tracking-[-0.04em] text-white mb-4">
            {errorTitle}
          </h1>
          <p className="text-base text-white/75 leading-relaxed mb-8">{errorDesc}</p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <RollButton label="Reload page" onClick={() => window.location.reload()} />
            <RollButton label="Back home" to="/" />
          </div>
        </div>
      </section>
    </>
  )
}
