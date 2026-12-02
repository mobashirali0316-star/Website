import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from '@phosphor-icons/react'
import SEO from '../components/SEO.jsx'
import { CALENDLY_URL, EMAIL, FORMSPREE_ENDPOINT, GITHUB_URL, LINKEDIN_URL } from '../constants.js'
import { RollButton } from '../components/MotionPrimitives.jsx'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return

    const trimmedName = formData.name.trim()
    const trimmedEmail = formData.email.trim()
    const trimmedMessage = formData.message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and project details.')
      return
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    setSubmitting(true)

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _subject: `New inquiry from ${trimmedName}`,
        }),
      })

      if (!response.ok) {
        const data = await response.json().catch(() => null)
        const serverError = data?.errors?.map((item) => item.message).join(', ')
        throw new Error(serverError || 'Unable to send message right now.')
      }

      setSuccess(true)
      setFormData({ name: '', email: '', message: '' })
    } catch (err) {
      setError(
        err?.message ||
          `Could not submit form automatically. Please email ${EMAIL} directly.`
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <SEO
        title="Contact Mobashir Ali"
        description="Get in touch with Mobashir Ali about web development or practical AI solutions. Send a message or book a call."
      />

      <section className="min-h-[calc(100dvh-4rem)] bg-black text-white py-16 md:py-24 px-5 sm:px-8">
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-14 max-w-[48ch]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">
              Contact
            </p>
            <h1 className="display-section text-white text-balance">
              Let&apos;s connect.
            </h1>
            <p className="mt-4 text-base md:text-lg text-white/75 leading-relaxed">
              Have a website build, workflow idea, or practical AI question? Send a note below or schedule a quick introductory call.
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
                    Message sent
                  </h2>
                  <p className="mt-2 text-sm text-white/75 max-w-[40ch] mx-auto">
                    Thank you for reaching out. Your inquiry has been received and I will reply via email.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="mt-6 text-sm font-medium text-accent hover:underline"
                  >
                    Send another message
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
                      autoComplete="name"
                      required
                      disabled={submitting}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full rounded-[6px] bg-black border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-accent transition-colors disabled:opacity-60"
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
                      autoComplete="email"
                      required
                      disabled={submitting}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-[6px] bg-black border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-accent transition-colors disabled:opacity-60"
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
                      disabled={submitting}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your website goals or practical AI workflow idea..."
                      className="w-full rounded-[6px] bg-black border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-accent transition-colors resize-none disabled:opacity-60"
                    />
                  </div>

                  {error && (
                    <div role="alert" className="rounded-[6px] border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                      <p>{error}</p>
                      <a href={`mailto:${EMAIL}`} className="mt-1 inline-block underline text-white">
                        Email {EMAIL} directly
                      </a>
                    </div>
                  )}

                  <RollButton
                    type="submit"
                    disabled={submitting}
                    label={submitting ? 'Sending...' : 'Send message'}
                    className="w-full"
                  />
                </form>
              )}
            </div>

            {/* Direct Channels */}
            <div className="space-y-6">
              <div className="rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] p-6 md:p-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Direct scheduling
                </span>
                <h2 className="mt-3 text-xl font-medium tracking-[-0.025em] text-white">
                  Book an intro call
                </h2>
                <p className="mt-2 mb-6 text-sm text-white/75 leading-relaxed">
                  Pick a time on Calendly to walk through your website goals or explore a practical AI workflow.
                </p>
                <RollButton label="Book a call" href={CALENDLY_URL} className="w-full" />
              </div>

              <div className="rounded-[6px] bg-white/[0.04] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] p-6 md:p-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                  Direct email
                </span>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-3 block text-base font-medium text-white hover:text-accent transition-colors break-all"
                >
                  {EMAIL}
                </a>

                <div className="mt-5 pt-5 border-t border-white/10 flex flex-wrap gap-5 text-sm text-white/75">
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
