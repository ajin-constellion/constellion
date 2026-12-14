import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import Logo from './Logo'
import { site, verticals } from '../data/site'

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

const exploreLinks = [
  { label: 'Who we are', href: '#about' },
  { label: 'What we do', href: '#capabilities' },
  { label: 'How we deliver', href: '#approach' },
  { label: 'Case studies', href: '#work' },
  { label: 'Insights', href: '#insights' },
  { label: 'Careers', href: '#careers' },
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
    <footer className="border-t border-black/[0.08] bg-[#f5f5f7]">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#top" aria-label="Constellion — back to top" className="inline-flex">
              <Logo />
            </a>
            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-ink/60">
              Enterprise technology and advanced engineering. Intelligent, scalable and secure
              solutions — engineered for what comes next.
            </p>

            <div className="mt-8">
              <p className="text-[12px] font-medium text-ink/70">Perspectives, monthly.</p>
              {subscribed ? (
                <p className="mt-3 inline-flex items-center gap-2 text-[13px] text-signal">
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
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
                      className="field rounded-full py-2.5 pr-11 text-[13px]"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to perspectives"
                      className="absolute right-1 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-black"
                    >
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </div>
                  {error ? (
                    <p id="footer-email-error" className="mt-2 text-[11.5px] text-red-600">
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

            <div className="mt-8 flex items-center gap-2">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Constellion on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-ink/55 transition-colors hover:border-black/25 hover:text-ink"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={site.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Constellion on X"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-ink/55 transition-colors hover:border-black/25 hover:text-ink"
              >
                <XIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="eyebrow text-ink/40">Explore</p>
              <ul className="mt-5 space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-[13px] text-ink/60 transition-colors hover:text-ink"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-ink/40">Verticals</p>
              <ul className="mt-5 space-y-3">
                {verticals.slice(0, 6).map((vertical) => (
                  <li key={vertical.id}>
                    <a
                      href={`#capability-${vertical.id}`}
                      className="text-[13px] text-ink/60 transition-colors hover:text-ink"
                    >
                      {vertical.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#capabilities"
                    className="inline-flex items-center gap-1 text-[13px] text-signal transition-colors hover:text-[#5b21b6]"
                  >
                    All nine verticals
                    <ArrowRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow text-ink/40">Connect</p>
              <ul className="mt-5 space-y-3 text-[13px]">
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-ink/60 transition-colors hover:text-ink"
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.careersEmail}`}
                    className="text-ink/60 transition-colors hover:text-ink"
                  >
                    {site.careersEmail}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.partnershipsEmail}`}
                    className="text-ink/60 transition-colors hover:text-ink"
                  >
                    {site.partnershipsEmail}
                  </a>
                </li>
                <li className="pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-signal"
                  >
                    Start a conversation
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-black/10 pt-6 text-[11.5px] text-ink/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="hidden md:block">
            Representative case studies. Metrics are illustrative.
          </p>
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
