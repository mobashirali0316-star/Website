import SEO from '../components/SEO.jsx'
import { BRAND, EMAIL } from '../constants.js'

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms & Conditions"
        description="Terms and Conditions governing use of the Mobashir Ali portfolio website, project collaborations, intellectual property, and external services."
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[760px]">
          <div className="mb-12 pb-8 border-b border-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">
              Legal
            </p>
            <h1 className="display-section text-white">Terms &amp; Conditions</h1>
            <p className="mt-3 font-mono text-xs text-white/70">Last updated: December 26, 2026</p>
          </div>

          <div className="space-y-9 text-[15px] md:text-base text-white/75 leading-relaxed">
            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">1. Acceptance of Terms</h2>
              <p>
                By accessing {BRAND} (mobashirali.in) or contacting me regarding Technical SEO, GEO, AEO, or white-label agency services, you agree to comply with these Terms &amp; Conditions and applicable laws.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">2. Project Scope &amp; Deliverables</h2>
              <p>
                All Technical SEO, GEO, AEO, and white-label agency engagements are scoped individually. Exact deliverables, schedules, and payment terms are confirmed in writing before any work commences.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">3. Intellectual Property</h2>
              <p>
                Unless agreed otherwise in writing, completed client deliverables belong to the commissioning client upon agreed settlement. All branding, source code, copy, and visual assets published on this portfolio remain the property of {BRAND}.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">4. Acceptable Use</h2>
              <p>
                You agree not to misuse the contact forms, attempt automated scraping or denial-of-service requests, or distribute misleading communications using content hosted on this site.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">5. External Links &amp; Third-Party Services</h2>
              <p>
                This website integrates or links to third-party services including Vercel hosting, Formspree form handling, Calendly scheduling, and showcased project deployments. Third-party platforms operate under their own terms and availability guarantees.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">6. Contact</h2>
              <p>
                Questions regarding these terms may be sent to{' '}
                <a href={`mailto:${EMAIL}`} className="text-accent hover:underline">
                  {EMAIL}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
