import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL, EMAIL, GITHUB_URL, LINKEDIN_URL } from '../constants.js'
import { RollButton } from '../components/MotionPrimitives.jsx'

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please complete your name, email address, and project details.')
      return
    }
    setError('')
    setSuccess(true)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <>
      <SEO
        title="Contact Mobashir Ali"
        description="Get in touch to build AI voice receptionists or custom websites. Book directly via Calendly or send an inquiry."
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-14 max-w-[46ch]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              Contact
            </p>
            <h1 className="display-section text-white text-balance">
              Let's build your next system.
            </h1>
            <p className="mt-4 text-base md:text-lg text-white/65 leading-relaxed">
              Questions about connecting an AI receptionist to your phone line or rebuilding your site for speed? Reach out directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-14 items-start">
            {/* Form */}
            <div className="rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] p-6 md:p-8">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                    <Check size={22} weight="bold" />
                  </div>
                  <h2 className="text-2xl font-medium tracking-[-0.03em] text-white">
                    Message received
                  </h2>
                  <p className="mt-2 text-sm text-white/65 max-w-[38ch] mx-auto">
                    Thank you for reaching out. I will reply personally within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="mt-6 text-sm font-medium text-accent hover:underline"
                  >
                    Send another inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Sarah Jenkins"
                      className="w-full rounded-[6px] bg-black border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                      Email address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah@brightsmilesdental.com"
                      className="w-full rounded-[6px] bg-black border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                      Project details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your practice, current phone volume, or website goals..."
                      className="w-full rounded-[6px] bg-black border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-red-400">
                      {error}
                    </p>
                  )}

                  <RollButton type="submit" label="Send message" className="w-full" />
                </form>
              )}
            </div>

            {/* Direct Channels */}
            <div className="space-y-6">
              <div className="rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] p-6 md:p-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Direct booking
                </span>
                <h2 className="mt-3 text-xl font-medium tracking-[-0.025em] text-white">
                  Schedule a 20-minute demo
                </h2>
                <p className="mt-2 mb-6 text-sm text-white/65 leading-relaxed">
                  Pick a slot directly on Calendly to hear the AI receptionist live and map your website build.
                </p>
                <RollButton label="Book a call" href={CALENDLY_URL} className="w-full" />
              </div>

              <div className="rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] p-6 md:p-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                  Direct email
                </span>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-3 block text-base font-medium text-white hover:text-accent transition-colors break-all"
                >
                  {EMAIL}
                </a>

                <div className="mt-5 pt-5 border-t border-white/10 flex flex-wrap gap-5 text-sm text-white/70">
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} />
                  </a>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
