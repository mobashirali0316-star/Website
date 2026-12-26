import SEO from '../components/SEO.jsx'
import { BRAND, EMAIL } from '../constants.js'
import { GA_MEASUREMENT_ID } from '../utils/analytics.js'

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy Policy explaining how Mobashir Ali handles contact form inquiries, consent-gated analytics, cookies, and data requests."
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[760px]">
          <div className="mb-12 pb-8 border-b border-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">
              Legal
            </p>
            <h1 className="display-section text-white">Privacy Policy</h1>
            <p className="mt-3 font-mono text-xs text-white/70">Last updated: December 26, 2026</p>
          </div>

          <div className="space-y-9 text-[15px] md:text-base text-white/75 leading-relaxed">
            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">1. Overview</h2>
              <p>
                This Privacy Policy describes how personal information is handled on {BRAND} (mobashirali.in). Only the minimum information needed to respond to messages, coordinate calls, and measure aggregated site performance is processed.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">2. Information Collected</h2>
              <ul className="list-disc list-inside space-y-2.5">
                <li>
                  <strong className="font-medium text-white">Contact form inquiries (Formspree):</strong> When you submit the contact form, your name, email address, and message are transmitted securely via Formspree solely so I can reply to your inquiry.
                </li>
                <li>
                  <strong className="font-medium text-white">Scheduling (Calendly):</strong> If you choose to schedule a call via Calendly, your name, email address, and chosen time slot are processed according to your booking request.
                </li>
                <li>
                  <strong className="font-medium text-white">Consent-gated analytics (Google Analytics):</strong> Optional usage measurement ({GA_MEASUREMENT_ID}) loads only after you explicitly accept analytics cookies in the cookie banner. Essential preference storage records your consent choice locally in your browser.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">3. Cookies &amp; Consent Choices</h2>
              <p>
                Non-essential analytics cookies are disabled until you grant consent. You can update or withdraw your consent preference at any time:
              </p>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}
                className="mt-3 inline-flex items-center rounded-full border border-white/25 hover:border-white px-4 py-2 text-xs font-medium text-white transition-colors"
              >
                Manage cookie preferences
              </button>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">4. Data Sharing &amp; Security</h2>
              <p>
                Your details are never sold, rented, or disclosed to advertising brokers. All traffic to mobashirali.in is served over encrypted HTTPS/TLS connections.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">5. Data Access &amp; Deletion</h2>
              <p>
                You can request access to or deletion of any inquiry correspondence at any time by emailing{' '}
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
