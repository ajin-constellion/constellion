import { useState } from 'react'
import { ArrowUpRight, ChevronRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { site } from '../data/site'
import { verticals } from '../data/verticals'

function LinkedInIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.6c0-1.34-.03-3.06-1.9-3.06-1.9 0-2.2 1.45-2.2 2.96V21H9V9Z" />
    </svg>
  )
}

function XIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.2 22H3l7.3-8.4L2 2h6.4l4.4 5.8L18.9 2Zm-1.1 18h1.7L8.1 3.9H6.3L17.8 20Z" />
    </svg>
  )
}

const companyLinks = [
  { label: 'About us', href: '/about' },
  { label: 'Why choose us', href: '/why-choose-us' },
  { label: 'Sectors we serve', href: '/sectors-we-serve' },
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact us', href: '/contact' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email.')
      return
    }
    setError('')
    // TODO: connect to your email platform (e.g. HubSpot, Mailchimp).
    setSubscribed(true)
  }

  return (
    <footer className="border-t border-black/10 bg-[#f5f5f7]">
      <div className="shell pb-8 pt-16 md:pt-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Constellion — home" className="inline-flex">
              <Logo markClassName="h-8 w-9" />
            </Link>
            <p className="mt-6 max-w-xs text-[13.5px] leading-relaxed text-ink/55">
              Enterprise technology and advanced engineering. Intelligent, scalable and secure
              solutions — engineered for what comes next.
            </p>

            <div className="mt-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-ink/80">
                Perspectives, monthly.
              </p>
              {subscribed ? (
                <p className="mt-3 inline-flex items-center gap-2 text-[13px] text-ink">
                  <Mail className="h-4 w-4 text-signal" strokeWidth={1.6} />
                  You are on the list. Welcome.
                </p>
              ) : (
                <form onSubmit={onSubmit} className="mt-3" noValidate>
                  <div className="relative max-w-xs">
                    <label htmlFor="footer-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="footer-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value)
                        if (error) setError('')
                      }}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'footer-email-error' : undefined}
                      placeholder="Work email"
                      className="field rounded-xl py-2.5 pr-12 text-[13px]"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to perspectives"
                      className="absolute right-0 top-0 flex h-full w-10 items-center justify-center rounded-r-xl bg-signal text-white transition-colors hover:bg-eclipse"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
                    </button>
                  </div>
                  {error ? (
                    <p id="footer-email-error" className="mt-2 text-[11.5px] text-red-400">
                      {error}
                    </p>
                  ) : (
                    <p className="mt-2 text-[11px] text-ink/45">
                      No noise. Unsubscribe anytime.
                    </p>
                  )}
                </form>
              )}
            </div>

            <div className="mt-8 flex items-center gap-1.5">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Constellion on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/15 text-ink/55 transition-colors hover:border-black/40 hover:text-ink"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={site.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Constellion on X"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/15 text-ink/55 transition-colors hover:border-black/40 hover:text-ink"
              >
                <XIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                Company
              </p>
              <ul className="mt-5 space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="group inline-flex items-center gap-1 text-[13px] text-ink/65 transition-colors hover:text-ink"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-70" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                What we do
              </p>
              <ul className="mt-5 space-y-3">
                {verticals.slice(0, 6).map((vertical) => (
                  <li key={vertical.id}>
                    <Link
                      to={`/what-we-do/${vertical.id}`}
                      className="text-[13px] text-ink/65 transition-colors hover:text-ink"
                    >
                      {vertical.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/what-we-do"
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-signal transition-colors hover:text-ink"
                  >
                    All nine verticals
                    <ChevronRight className="h-3 w-3" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                Connect
              </p>
              <ul className="mt-5 space-y-3 text-[13px]">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-ink/65 transition-colors hover:text-ink"
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.salesEmail}`}
                    className="text-ink/65 transition-colors hover:text-ink"
                  >
                    {site.salesEmail}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.partnershipsEmail}`}
                    className="text-ink/65 transition-colors hover:text-ink"
                  >
                    {site.partnershipsEmail}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${site.phone.replace(/\s/g, '')}`}
                    className="text-ink/65 transition-colors hover:text-ink"
                  >
                    {site.phone}
                  </a>
                </li>
                <li className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 font-semibold text-ink transition-colors hover:text-signal"
                  >
                    Start a conversation
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-black/10 pt-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/50">
              Reinvented with
            </span>
            <span className="inline-flex h-6 w-6 items-center justify-center bg-signal text-white">
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
          </div>
          <p className="display mt-2 text-ink" style={{ fontSize: 'clamp(2.8rem, 9vw, 7.4rem)', lineHeight: 0.9 }}>
            constellion
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-black/10 pt-6 text-[11.5px] text-ink/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="hidden md:block">Nine verticals. One accountable partner.</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            Back to top
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
