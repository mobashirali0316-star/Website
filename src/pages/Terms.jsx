import SEO from '../components/SEO.jsx'
import { BRAND } from '../constants.js'

export default function Terms() {
  return (
    <>
      <SEO
        title={`Terms & Conditions | ${BRAND}`}
        description="Straightforward service scope guidelines, milestone payments, intellectual property terms, and liability disclaimers."
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[760px]">
          <div className="mb-12 pb-8 border-b border-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">
              Legal
            </p>
            <h1 className="display-section text-white">Terms & Conditions</h1>
            <p className="mt-3 font-mono text-xs text-white/45">Last updated: December 2, 2026</p>
          </div>

          <div className="space-y-9 text-[15px] md:text-base text-white/70 leading-relaxed">
            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">1. Agreement to Terms</h2>
              <p>
                By accessing this website ({BRAND}) or engaging my services, you agree to these straightforward terms focused on clear scope and mutual respect.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">2. Service Scope</h2>
              <p>
                Services cover custom React and Astro websites, AI voice and chat receptionists, and CRM or calendar integrations. Exact deliverables and timelines are agreed in writing before kickoff.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">3. Payments & Milestones</h2>
              <p>Client builds follow flat-rate project billing:</p>
              <ul className="list-disc list-inside space-y-1.5 mt-2">
                <li>
                  <strong className="font-medium text-white">50% Deposit:</strong> Due upfront to reserve build capacity and initialize development.
                </li>
                <li>
                  <strong className="font-medium text-white">50% Final Payment:</strong> Due upon demo signoff prior to repository handoff or production domain deployment.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">4. Intellectual Property</h2>
              <p>
                Upon final payment, you receive full ownership of all custom frontend code, components, and deliverables produced for your project. The design and codebase of this portfolio remain my intellectual property.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">5. Third-Party Infrastructure</h2>
              <p>
                Deployed sites and AI voice pipelines depend on third-party providers such as Vercel, Twilio, Vapi, and model APIs. While every integration is tested for resilience, 100% external vendor uptime cannot be guaranteed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
