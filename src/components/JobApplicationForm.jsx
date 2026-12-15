import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Loader2, Send, Upload } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'

const initialValues = {
  name: '',
  email: '',
  phone: '',
  role: '',
  linkedin: '',
  portfolio: '',
  message: '',
  fileName: '',
  consent: false,
  website: '',
}

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-[11.5px] text-red-400">
      {message}
    </p>
  )
}

export default function JobApplicationForm({
  role = '',
  roles,
  title = 'Apply for this role',
  className = '',
}) {
  const roleOptions = roles?.length ? roles : role ? [role] : []
  const [values, setValues] = useState(() => ({
    ...initialValues,
    role: role || roleOptions[0] || '',
  }))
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

  const onFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) {
      setValues((previous) => ({ ...previous, fileName: '' }))
      return
    }
    const allowed = /\.(pdf|doc|docx)$/i.test(file.name)
    if (!allowed) {
      setErrors((previous) => ({ ...previous, cv: 'Please upload a PDF, DOC or DOCX file.' }))
      event.target.value = ''
      setValues((previous) => ({ ...previous, fileName: '' }))
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((previous) => ({ ...previous, cv: 'The file must be 5 MB or smaller.' }))
      event.target.value = ''
      setValues((previous) => ({ ...previous, fileName: '' }))
      return
    }
    setValues((previous) => ({ ...previous, fileName: file.name }))
    setErrors((previous) => {
      const next = { ...previous }
      delete next.cv
      return next
    })
  }

  const onSubmit = (event) => {
    event.preventDefault()
    if (values.website) return

    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!values.role) nextErrors.role = 'Please choose the role or track you are applying for.'
    if (!values.fileName) nextErrors.cv = 'Please attach your CV (PDF, DOC or DOCX, max 5 MB).'
    if (values.message.trim().length < 40) {
      nextErrors.message = 'Tell us a little more (40+ characters) about your experience and interest.'
    }
    if (!values.consent) nextErrors.consent = 'Please confirm we can process your application.'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0]
      document.getElementById(`apply-${first}`)?.focus()
      return
    }

    setStatus('sending')
    // TODO: POST the application and CV to your ATS or recruitment API endpoint.
    timer.current = window.setTimeout(() => setStatus('success'), 800)
  }

  const resetForm = () => {
    setValues({ ...initialValues, role: role || roleOptions[0] || '' })
    setErrors({})
    setStatus('idle')
  }

  return (
    <div
      className={`relative overflow-hidden rounded-none border border-black/10 bg-[#f7f7f8] p-6 shadow-[0_40px_110px_-80px_rgba(29,29,31,0.5)] md:p-9 ${className}`}
    >
      {status === 'success' ? (
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[420px] flex-col items-start justify-center py-6"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-none border border-signal/30 bg-signal/10 text-signal">
            <Check className="h-5 w-5" strokeWidth={1.8} />
          </span>
          <h3 className="mt-6 font-display text-[30px] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
            Application received{values.name ? `, ${values.name.trim().split(' ')[0]}` : ''}.
          </h3>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-haze">
            Thank you for your interest in {values.role ? `${values.role} at Constellion` : 'Constellion'}.
            Our talent team reviews every application and will be in touch at{' '}
            <span className="text-ink/80">{values.email}</span> if there is a match.
          </p>
          <p className="mt-2 max-w-md text-[12px] leading-relaxed text-ink/45">
            If you need to update your application or send additional documents, write to{' '}
            <a
              href={`mailto:${site.careersEmail}`}
              className="text-ink/60 underline decoration-black/20 underline-offset-4 hover:text-ink"
            >
              {site.careersEmail}
            </a>
            .
          </p>
          <button type="button" onClick={resetForm} className="btn btn-ghost mt-8">
            Submit another application
            <Send className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="eyebrow text-ink/50">Application</p>
            <p className="inline-flex items-center gap-2 text-[10.5px] text-ink/50">
              <span className="h-1 w-1 animate-pulse-soft rounded-none bg-signal" />
              Every application is read by a person
            </p>
          </div>

          <h3 className="mt-4 font-display text-[26px] font-extrabold uppercase leading-[1] tracking-[-0.02em] text-ink">
            {title}
          </h3>

          <form className="mt-8" onSubmit={onSubmit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="apply-name"
                  className="mb-2 block text-[11.5px] font-medium text-ink/55"
                >
                  Full name <span className="text-signal">*</span>
                </label>
                <input
                  id="apply-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={updateField('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'apply-name-error' : undefined}
                  placeholder="Your name"
                  className="field"
                />
                <FieldError id="apply-name-error" message={errors.name} />
              </div>

              <div>
                <label
                  htmlFor="apply-email"
                  className="mb-2 block text-[11.5px] font-medium text-ink/55"
                >
                  Email address <span className="text-signal">*</span>
                </label>
                <input
                  id="apply-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={updateField('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'apply-email-error' : undefined}
                  placeholder="you@example.com"
                  className="field"
                />
                <FieldError id="apply-email-error" message={errors.email} />
              </div>

              <div>
                <label
                  htmlFor="apply-phone"
                  className="mb-2 block text-[11.5px] font-medium text-ink/55"
                >
                  Phone
                </label>
                <input
                  id="apply-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={updateField('phone')}
                  placeholder="+91"
                  className="field"
                />
              </div>

              {roleOptions.length > 1 ? (
                <div>
                  <label
                    htmlFor="apply-role"
                    className="mb-2 block text-[11.5px] font-medium text-ink/55"
                  >
                    Role or track <span className="text-signal">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="apply-role"
                      name="role"
                      required
                      value={values.role}
                      onChange={updateField('role')}
                      aria-invalid={Boolean(errors.role)}
                      aria-describedby={errors.role ? 'apply-role-error' : undefined}
                      className="field appearance-none pr-10"
                    >
                      {roleOptions.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/50"
                      strokeWidth={1.8}
                    />
                  </div>
                  <FieldError id="apply-role-error" message={errors.role} />
                </div>
              ) : (
                <div>
                  <p className="mb-2 block text-[11.5px] font-medium text-ink/55">Applying for</p>
                  <p className="flex min-h-[46px] items-center border border-black/10 bg-white px-3.5 py-3 text-[13px] font-medium text-ink">
                    {values.role}
                  </p>
                </div>
              )}

              <div>
                <label
                  htmlFor="apply-linkedin"
                  className="mb-2 block text-[11.5px] font-medium text-ink/55"
                >
                  LinkedIn profile
                </label>
                <input
                  id="apply-linkedin"
                  name="linkedin"
                  type="url"
                  value={values.linkedin}
                  onChange={updateField('linkedin')}
                  placeholder="https://linkedin.com/in/..."
                  className="field"
                />
              </div>

              <div>
                <label
                  htmlFor="apply-portfolio"
                  className="mb-2 block text-[11.5px] font-medium text-ink/55"
                >
                  Portfolio / GitHub
                </label>
                <input
                  id="apply-portfolio"
                  name="portfolio"
                  type="url"
                  value={values.portfolio}
                  onChange={updateField('portfolio')}
                  placeholder="https://..."
                  className="field"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="apply-cv"
                  className="mb-2 block text-[11.5px] font-medium text-ink/55"
                >
                  CV / resume <span className="text-signal">*</span>
                </label>
                <label
                  htmlFor="apply-cv"
                  className="flex cursor-pointer items-center justify-between gap-4 border border-dashed border-black/20 bg-white px-4 py-3.5 transition-colors hover:border-black/40"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Upload className="h-4 w-4 shrink-0 text-ink/45" strokeWidth={1.7} />
                    <span className="truncate text-[12.5px] text-ink/65">
                      {values.fileName || 'Attach PDF, DOC or DOCX (max 5 MB)'}
                    </span>
                  </span>
                  <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/50">
                    {values.fileName ? 'Change' : 'Browse'}
                  </span>
                </label>
                <input
                  id="apply-cv"
                  name="cv"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={onFileChange}
                  aria-invalid={Boolean(errors.cv)}
                  aria-describedby={errors.cv ? 'apply-cv-error' : undefined}
                  className="sr-only"
                />
                <FieldError id="apply-cv-error" message={errors.cv} />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="apply-message"
                  className="mb-2 block text-[11.5px] font-medium text-ink/55"
                >
                  Why this role? <span className="text-signal">*</span>
                </label>
                <textarea
                  id="apply-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={updateField('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'apply-message-error' : undefined}
                  placeholder="Tell us about the work you are proud of and what you want to do next."
                  className="field resize-none"
                />
                <FieldError id="apply-message-error" message={errors.message} />
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="apply-website">Website</label>
                <input
                  id="apply-website"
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
                htmlFor="apply-consent"
                className="flex items-start gap-3 text-[11.5px] leading-relaxed text-ink/55"
              >
                <input
                  id="apply-consent"
                  name="consent"
                  type="checkbox"
                  checked={values.consent}
                  onChange={updateField('consent')}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? 'apply-consent-error' : undefined}
                  className="mt-0.5 h-4 w-4 shrink-0 border-black/20 bg-white accent-[#0b0b0c]"
                />
                <span>
                  I agree that Constellion may process my application and keep my details for
                  recruitment purposes in line with the{' '}
                  <Link
                    to="/privacy-policy"
                    className="text-ink/75 underline decoration-black/25 underline-offset-2 hover:text-ink"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              <FieldError id="apply-consent-error" message={errors.consent} />
            </div>

            <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === 'sending' ? (
                  <>
                    Submitting
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Submit application
                    <Send className="h-4 w-4" strokeWidth={1.8} />
                  </>
                )}
              </button>
              <p className="text-[10.5px] leading-relaxed text-ink/50">
                Prefer email? Write to{' '}
                <a
                  href={`mailto:${site.careersEmail}`}
                  className="text-ink/65 underline decoration-black/20 underline-offset-2 hover:text-ink"
                >
                  {site.careersEmail}
                </a>
              </p>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
