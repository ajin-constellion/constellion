import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { legalLinks, site } from '../data/site'
import { verticals } from '../data/verticals'
import { industries } from '../data/industries'
import { slugify } from '../lib/content'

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
  { label: 'Who we are', href: '/who-we-are' },
  { label: 'Company overview', href: '/who-we-are/company-overview' },
  { label: 'Leadership', href: '/who-we-are/leadership' },
  { label: 'Partners & alliances', href: '/who-we-are/partners' },
  { label: 'Why choose us', href: '/why-choose-us' },
  { label: 'Careers', href: '/careers' },
  { label: 'Life at Constellion', href: '/careers/life-at-constellion' },
]

const resourceLinks = [
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Insights', href: '/insights' },
  { label: 'Research & reports', href: '/insights/research-reports' },
  { label: 'News & updates', href: '/insights/news-updates' },
  { label: 'Sectors we serve', href: '/sectors-we-serve' },
]

const contactLinks = [
  { label: 'General enquiries', href: '/contact/general-enquiries' },
  { label: 'Sales & project enquiries', href: '/contact/sales-project-enquiries' },
  { label: 'Technology distribution', href: '/contact/technology-distribution-enquiries' },
  { label: 'Partnerships', href: '/contact/partnerships' },
  { label: 'Careers & internships', href: '/contact/careers-enquiries' },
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
    <footer className="site-footer relative border-t border-black/[0.06] bg-[#f5f7fa]">
      <div className="shell pb-8 pt-16 md:pt-20">
        <div className="surface-panel footer-invitation mb-14 flex flex-col gap-7 p-7 md:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-dusk">Let&apos;s build what&apos;s next</p>
            <h2
              className="mt-4 font-display font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink"
              style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.4rem)' }}
            >
              Planning a digital or AI transformation?
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-ink/55 md:text-[13.5px]">
              Talk to our enterprise technology team in Pune about digital transformation, AI,
              cloud, data, software engineering or cybersecurity. We reply within two business
              days.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
            <Link to="/contact/sales-project-enquiries" className="btn btn-primary group">
              Book a discovery call
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </Link>
            <Link
              to="/what-we-do"
              className="group inline-flex items-center justify-center gap-3 rounded-xl border border-black/20 px-6 py-3.5 text-[13.5px] font-semibold text-ink/70 transition-colors hover:border-black/40 hover:text-ink"
            >
              Explore our services
              <ChevronRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </Link>
          </div>
        </div>

        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link to="/" aria-label="Constellion — home" className="inline-flex">
              <Logo className="h-16" />
            </Link>
            <p className="mt-6 max-w-xs text-[13.5px] leading-relaxed text-ink/55">
              Constellion Technologies is an enterprise technology and advanced engineering
              company in Pune, India. We deliver{' '}
              <Link
                to="/what-we-do/digital-transformation"
                className="text-ink/75 underline decoration-black/20 underline-offset-2 transition-colors hover:text-ink hover:decoration-signal"
              >
                digital transformation
              </Link>
              ,{' '}
              <Link
                to="/what-we-do/ai-transformation"
                className="text-ink/75 underline decoration-black/20 underline-offset-2 transition-colors hover:text-ink hover:decoration-signal"
              >
                AI transformation
              </Link>
              , software, cloud, data, cybersecurity and advanced engineering solutions —
              engineered for what comes next.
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

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-9">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                Company
              </p>
              <ul className="mt-5 space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="group inline-flex items-start gap-1 text-[12.5px] leading-snug text-ink/65 transition-colors hover:text-ink"
                    >
                      {link.label}
                      <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-70" />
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
                {verticals.map((vertical) => (
                  <li key={vertical.id}>
                    <Link
                      to={`/what-we-do/${vertical.id}`}
                      className="inline-flex items-start gap-2 text-[12.5px] leading-snug text-ink/65 transition-colors hover:text-ink"
                    >
                      <span className="mt-px font-mono text-[9px] text-ink/35">{vertical.number}</span>
                      {vertical.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/what-we-do"
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-signal transition-colors hover:text-ink"
                  >
                    All nine verticals
                    <ChevronRight className="h-3 w-3" />
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                Resources
              </p>
              <ul className="mt-5 space-y-3">
                {resourceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-[12.5px] leading-snug text-ink/65 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mt-7 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                Legal
              </p>
              <ul className="mt-5 space-y-3">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-[12.5px] leading-snug text-ink/65 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                Contact
              </p>
              <ul className="mt-5 space-y-3">
                {contactLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-[12.5px] leading-snug text-ink/65 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-7 space-y-2 text-[12.5px]">
                <a
                  href={`mailto:${site.email}`}
                  className="block text-ink/65 transition-colors hover:text-ink"
                >
                  {site.email}
                </a>
                {site.phone ? (
                  <a
                    href={`tel:${site.phone.replace(/\s/g, '')}`}
                    className="block text-ink/65 transition-colors hover:text-ink"
                  >
                    {site.phone}
                  </a>
                ) : null}
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 pt-1 font-semibold text-ink transition-colors hover:text-signal"
                >
                  Start a conversation
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-black/10 pt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[19px] font-extrabold uppercase leading-[1.1] tracking-[-0.01em] text-ink md:text-[22px]">
              Enterprise technology &amp; advanced engineering company in Pune, India
            </h2>
            <p className="mt-4 max-w-xl text-[12.5px] leading-relaxed text-ink/55">
              Constellion Technologies Pvt. Ltd. partners with enterprises across India and
              Southeast Asia to plan, build and run intelligent, scalable and secure technology.
              Our nine verticals — digital transformation, AI transformation, software and product
              engineering, bespoke AI solutions, cybersecurity, cloud and platform engineering,
              data engineering, advanced engineering and technology distribution — work as one
              accountable team.
            </p>
            <p className="mt-3 max-w-xl text-[12.5px] leading-relaxed text-ink/55">
              Explore our{' '}
              <Link
                to="/case-studies"
                className="font-medium text-ink/75 underline decoration-black/20 underline-offset-2 transition-colors hover:text-ink hover:decoration-signal"
              >
                enterprise technology case studies
              </Link>
              ,{' '}
              <Link
                to="/insights"
                className="font-medium text-ink/75 underline decoration-black/20 underline-offset-2 transition-colors hover:text-ink hover:decoration-signal"
              >
                technology insights and research
              </Link>{' '}
              or{' '}
              <Link
                to="/careers"
                className="font-medium text-ink/75 underline decoration-black/20 underline-offset-2 transition-colors hover:text-ink hover:decoration-signal"
              >
                careers at Constellion
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-[19px] font-extrabold uppercase leading-[1.1] tracking-[-0.01em] text-ink md:text-[22px]">
              Industries we serve
            </h2>
            <p className="mt-4 max-w-2xl text-[12.5px] leading-relaxed text-ink/55">
              We work with regulated, industrial and customer-facing organisations where uptime,
              security and adoption matter — from manufacturing and financial services to
              healthcare, retail, logistics, energy and public services.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {industries.map((industry) => (
                <li key={industry.name}>
                  <Link
                    to={`/sectors-we-serve#${slugify(industry.name)}`}
                    className="inline-flex border border-black/10 bg-white px-3 py-1.5 text-[11.5px] text-ink/60 transition-colors hover:border-black/30 hover:text-ink"
                  >
                    {industry.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/sectors-we-serve"
              className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-signal transition-colors hover:text-ink"
            >
              Explore all sectors we serve
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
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

        <div className="mt-10 border-t border-black/10 pt-6 text-[11.5px] text-ink/45">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {new Date().getFullYear()} {site.legalName} All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <Link key={link.href} to={link.href} className="transition-colors hover:text-ink">
                  {link.label}
                </Link>
              ))}
            </div>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              Back to top
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <p className="mt-4 max-w-3xl leading-relaxed text-ink/40">
            CIN: {site.cin} · Status: {site.status} · Registered office: {site.registeredAddress}
          </p>
        </div>
      </div>
    </footer>
  )
}
