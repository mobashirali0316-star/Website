import SEO from '../components/SEO.jsx'
import { BRAND, EMAIL } from '../constants.js'

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title={`Privacy Policy | ${BRAND}`}
        description="Transparent privacy policy detailing what contact, booking, and analytics data is collected and how it is protected."
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[760px]">
          <div className="mb-12 pb-8 border-b border-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">
              Legal
            </p>
            <h1 className="display-section text-white">Privacy Policy</h1>
            <p className="mt-3 font-mono text-xs text-white/45">Last updated: December 2, 2026</p>
          </div>

          <div className="space-y-9 text-[15px] md:text-base text-white/70 leading-relaxed">
            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">1. Transparent Policy</h2>
              <p>
                This policy explains how personal information is handled on {BRAND}. We collect only the minimum data needed to respond to inquiries, run scheduling calls, and measure basic page performance.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">2. Information Collected</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  <strong className="font-medium text-white">Contact inquiries:</strong> Your name, email address, and project message when submitted so we can reply directly.
                </li>
                <li>
                  <strong className="font-medium text-white">Calendly scheduling:</strong> Name, email, and chosen slot time when you book a call.
                </li>
                <li>
                  <strong className="font-medium text-white">Anonymous analytics:</strong> Google Analytics logs aggregate traffic patterns such as page views and device type to measure site speed.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">3. No Selling or Sharing</h2>
              <p>
                Your details are never sold, rented, or disclosed to third-party brokers or advertising networks. Data is used strictly to communicate about your project.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">4. Security</h2>
              <p>
                Traffic is encrypted via HTTPS/TLS on Vercel edge infrastructure, and inquiry records are never exposed on public databases.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-medium text-white mb-2.5">5. Data Deletion</h2>
              <p>
                To delete any prior inquiry or email correspondence, email{' '}
                <a href={`mailto:${EMAIL}`} className="text-accent hover:underline">
                  {EMAIL}
                </a>{' '}
                and it will be removed immediately.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
