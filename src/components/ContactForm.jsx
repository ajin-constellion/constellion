import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Loader2, Send } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import FlowArt from './vector/FlowArt'
import { site } from '../data/site'
import { verticals } from '../data/verticals'

const interestOptions = [
  'General enquiry',
  'New business enquiry',
  'Partnership',
  'Technology distribution',
  'Careers',
  'Media & analyst',
  ...verticals.map((vertical) => vertical.name),
]

const initialValues = {
  name: '',
  email: '',
  company: '',
  interest: 'New business enquiry',
  message: '',
  consent: false,
  website: '',
}

const intentMap = {
  General: 'General enquiry',
  'New business': 'New business enquiry',
  'Technology distribution': 'Technology distribution',
  Partnership: 'Partnership',
  Careers: 'Careers',
}

function deriveInitialValues(params, defaultIntent) {
  const interestParam = params.get('interest') || ''
  const topic = params.get('topic') || ''
  const messageParam = params.get('message') || ''

  const interest =
    (interestParam && interestOptions.includes(interestParam) && interestParam) ||
    (topic && interestOptions.includes(topic) && topic) ||
    (defaultIntent && intentMap[defaultIntent]) ||
    initialValues.interest

  let message = messageParam
  if (!message && topic) message = `I'd like to discuss ${topic}.`
  if (!message && interestParam) message = `I'd like to discuss ${interestParam}.`

  return { ...initialValues, interest, message }
}

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-[11.5px] text-red-400">
      {message}
    </p>
  )
}

export default function ContactForm({ defaultIntent = '', className = '' }) {
  const [params] = useSearchParams()
  const [values, setValues] = useState(() => deriveInitialValues(params, defaultIntent))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const timer = useRef(null)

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
    if (values.website) return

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
    <div
      className={`relative overflow-hidden rounded-none border border-black/10 bg-[#f7f7f8] p-6 shadow-[0_40px_110px_-80px_rgba(29,29,31,0.5)] md:p-9 ${className}`}
    >
      <FlowArt
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 w-full text-ink/[0.08]"
      />

      {status === 'success' ? (
        <div
          role="status"
          aria-live="polite"
          className="relative flex min-h-[480px] flex-col items-start justify-center py-6"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-none border border-signal/30 bg-signal/10 text-signal">
            <Check className="h-5 w-5" strokeWidth={1.8} />
          </span>
          <h3 className="mt-6 font-display text-[30px] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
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
            <Send className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="eyebrow text-ink/50">Project enquiry</p>
            <p className="inline-flex items-center gap-2 text-[10.5px] text-ink/50">
              <span className="h-1 w-1 animate-pulse-soft rounded-none bg-signal" />
              We reply within one business day
            </p>
          </div>

          <h3 className="mt-4 font-display text-[26px] font-extrabold uppercase leading-[1] tracking-[-0.02em] text-ink">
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
                    {interestOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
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

              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={updateField('website')}
                />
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
                  className="mt-0.5 h-4 w-4 shrink-0 border-black/20 bg-white accent-[#1468ca]"
                />
                <span>
                  I agree to Constellion contacting me about this enquiry. We will only use your
                  details to respond, as described in our{' '}
                  <Link
                    to="/privacy-policy"
                    className="text-ink/75 underline decoration-black/25 underline-offset-2 hover:text-ink"
                  >
                    Privacy Policy
                  </Link>
                  .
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
                    <Send className="h-4 w-4" strokeWidth={1.8} />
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
  )
}
