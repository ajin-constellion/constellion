import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Loader2,
  MapPin,
} from 'lucide-react'
import Reveal from '../Reveal'
import { site } from '../../data/site'

const initialValues = {
  name: '',
  email: '',
  company: '',
  interest: 'New business enquiry',
  message: '',
  consent: false,
}

const enquiryRoutes = [
  { label: 'New business', email: site.email },
  { label: 'Partnerships', email: site.partnershipsEmail },
  { label: 'Careers', email: site.careersEmail },
]

const nextSteps = [
  'A response from our team within one business day.',
  'A focused conversation with the right practice lead.',
  'A tailored point of view — no obligation.',
]

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-[11.5px] text-red-600">
      {message}
    </p>
  )
}

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const timer = useRef(null)

  useEffect(() => {
    const onEnquiry = (event) => {
      const vertical = event.detail?.vertical
      if (!vertical) return
      setValues((previous) => ({
        ...previous,
        interest: 'New business enquiry',
        message: previous.message || `I'd like to discuss ${vertical}.`,
      }))
      setErrors((previous) => {
        if (!previous.message) return previous
        const next = { ...previous }
        delete next.message
        return next
      })
    }

    window.addEventListener('constellion:enquiry', onEnquiry)
    return () => window.removeEventListener('constellion:enquiry', onEnquiry)
  }, [])

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  const updateField = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setValues((previous) => ({ ...previous, [field]: value }))
    if (errors[field]) {
      setErrors((previous) => {
        const next = { ...previous }
        delete next[field]
        return next
      })
    }
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid work email.'
    }
    if (!values.company.trim()) nextErrors.company = 'Please add your company name.'
    if (values.message.trim().length < 20) {
      nextErrors.message = 'A little more detail helps us route your enquiry (20+ characters).'
    }
    if (!values.consent) nextErrors.consent = 'Please confirm we can contact you.'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0]
      document.getElementById(`contact-${first}`)?.focus()
      return
    }

    setStatus('sending')
    // TODO: POST this enquiry to your CRM or API endpoint.
    timer.current = window.setTimeout(() => setStatus('success'), 700)
  }

  const resetForm = () => {
    setValues(initialValues)
    setErrors({})
    setStatus('idle')
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-black/[0.07] bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.1),transparent_65%)] blur-2xl"
      />

      <div className="shell relative py-24 md:py-32 lg:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="eyebrow text-dusk">08</span>
                <span className="h-px w-7 bg-black/15" />
                <span className="eyebrow text-dusk">Contact</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-5 text-balance font-display text-[clamp(2.2rem,4.2vw,3.7rem)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">
                Let&apos;s engineer your next advantage.
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-6 max-w-md text-[14.5px] leading-relaxed text-haze">
                Tell us where you want to go. We&apos;ll bring the engineering, the perspective and
                the right team to get you there.
              </p>
            </Reveal>

            <div className="mt-10">
              {enquiryRoutes.map((route, index) => (
                <Reveal key={route.label} delay={180 + index * 50}>
                  <a
                    href={`mailto:${route.email}`}
                    className="group block border-t border-black/10 py-4"
                  >
                    <span className="text-[10.5px] uppercase tracking-[0.16em] text-ink/45">
                      {route.label}
                    </span>
                    <span className="mt-1.5 flex items-center justify-between gap-4 text-[14px] text-ink transition-colors group-hover:text-signal">
                      {route.email}
                      <ArrowUpRight
                        className="h-4 w-4 text-ink/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                        strokeWidth={1.6}
                      />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal delay={330}>
              <div className="mt-8">
                <p className="eyebrow text-ink/45">What happens next</p>
                <ol className="mt-4 space-y-3">
                  {nextSteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-[10px] text-signal/60">
                        0{index + 1}
                      </span>
                      <span className="text-[12.5px] leading-relaxed text-ink/60">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={390}>
              <div className="mt-8 flex items-start gap-2.5 border-t border-black/10 pt-5 text-[11.5px] leading-relaxed text-ink/45">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                <span>
                  Head office — Bengaluru, India.
                  <br />
                  Teams structured around client time zones.
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={140}>
              <div className="relative overflow-hidden rounded-[28px] border border-black/[0.06] bg-[#f5f5f7] p-6 shadow-[0_40px_110px_-80px_rgba(29,29,31,0.5)] md:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-signal/10 blur-3xl"
                />

                {status === 'success' ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="relative flex min-h-[480px] flex-col items-start justify-center py-6"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-signal/30 bg-signal/10 text-signal">
                      <Check className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-6 font-display text-[30px] font-medium leading-tight tracking-[-0.03em] text-ink">
                      Thank you{values.name ? `, ${values.name.trim().split(' ')[0]}` : ''}.
                    </h3>
                    <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-haze">
                      Your enquiry is with our team. Expect a reply within one business day at{' '}
                      <span className="text-ink/80">{values.email}</span>.
                    </p>
                    <p className="mt-2 text-[12px] text-ink/45">
                      For anything urgent, write to{' '}
                      <a
                        href={`mailto:${site.email}`}
                        className="text-ink/60 underline decoration-black/20 underline-offset-4 hover:text-ink"
                      >
                        {site.email}
                      </a>
                      .
                    </p>
                    <button type="button" onClick={resetForm} className="btn btn-ghost mt-8">
                      Send another enquiry
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div className="relative">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="eyebrow text-ink/50">Project enquiry</p>
                      <p className="inline-flex items-center gap-2 text-[10.5px] text-ink/50">
                        <span className="h-1 w-1 animate-pulse-soft rounded-full bg-signal" />
                        We reply within one business day
                      </p>
                    </div>

                    <h3 className="mt-4 font-display text-[26px] font-medium leading-tight tracking-[-0.025em] text-ink">
                      Tell us what you&apos;re building.
                    </h3>

                    <form className="mt-8" onSubmit={onSubmit} noValidate>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="mb-2 block text-[11.5px] font-medium text-ink/55"
                          >
                            Full name <span className="text-signal">*</span>
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            required
                            value={values.name}
                            onChange={updateField('name')}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'contact-name-error' : undefined}
                            placeholder="Your name"
                            className="field"
                          />
                          <FieldError id="contact-name-error" message={errors.name} />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="mb-2 block text-[11.5px] font-medium text-ink/55"
                          >
                            Work email <span className="text-signal">*</span>
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={values.email}
                            onChange={updateField('email')}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'contact-email-error' : undefined}
                            placeholder="you@company.com"
                            className="field"
                          />
                          <FieldError id="contact-email-error" message={errors.email} />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-company"
                            className="mb-2 block text-[11.5px] font-medium text-ink/55"
                          >
                            Company <span className="text-signal">*</span>
                          </label>
                          <input
                            id="contact-company"
                            name="company"
                            type="text"
                            autoComplete="organization"
                            required
                            value={values.company}
                            onChange={updateField('company')}
                            aria-invalid={Boolean(errors.company)}
                            aria-describedby={errors.company ? 'contact-company-error' : undefined}
                            placeholder="Company name"
                            className="field"
                          />
                          <FieldError id="contact-company-error" message={errors.company} />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-interest"
                            className="mb-2 block text-[11.5px] font-medium text-ink/55"
                          >
                            What can we help with?
                          </label>
                          <div className="relative">
                            <select
                              id="contact-interest"
                              name="interest"
                              value={values.interest}
                              onChange={updateField('interest')}
                              className="field appearance-none pr-10"
                            >
                              <option>New business enquiry</option>
                              <option>Partnership</option>
                              <option>Technology distribution</option>
                              <option>Careers</option>
                              <option>Media &amp; analyst</option>
                              <option>General enquiry</option>
                            </select>
                            <ChevronDown
                              className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/50"
                              strokeWidth={1.8}
                            />
                          </div>
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="contact-message"
                            className="mb-2 block text-[11.5px] font-medium text-ink/55"
                          >
                            How can we help? <span className="text-signal">*</span>
                          </label>
                          <textarea
                            id="contact-message"
                            name="message"
                            rows={5}
                            required
                            value={values.message}
                            onChange={updateField('message')}
                            aria-invalid={Boolean(errors.message)}
                            aria-describedby={errors.message ? 'contact-message-error' : undefined}
                            placeholder="Tell us about the challenge, your timeline and what a successful outcome looks like."
                            className="field resize-none"
                          />
                          <FieldError id="contact-message-error" message={errors.message} />
                        </div>
                      </div>

                      <div className="mt-5">
                        <label
                          htmlFor="contact-consent"
                          className="flex items-start gap-3 text-[11.5px] leading-relaxed text-ink/55"
                        >
                          <input
                            id="contact-consent"
                            name="consent"
                            type="checkbox"
                            checked={values.consent}
                            onChange={updateField('consent')}
                            aria-invalid={Boolean(errors.consent)}
                            aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-black/20 bg-white accent-[#6d28d9]"
                          />
                          <span>
                            I agree to Constellion contacting me about this enquiry. We will only
                            use your details to respond.
                          </span>
                        </label>
                        <FieldError id="contact-consent-error" message={errors.consent} />
                      </div>

                      <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <button
                          type="submit"
                          disabled={status === 'sending'}
                          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                        >
                          {status === 'sending' ? (
                            <>
                              Sending
                              <Loader2 className="h-4 w-4 animate-spin" />
                            </>
                          ) : (
                            <>
                              Send enquiry
                              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                            </>
                          )}
                        </button>
                        <p className="text-[10.5px] leading-relaxed text-ink/50">
                          Your information stays with our team.
                        </p>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
