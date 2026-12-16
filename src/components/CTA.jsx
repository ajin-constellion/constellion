import { useId } from 'react'
import { ArrowRight, ChevronRight, Clock, MapPin, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import Constellation from './Constellation'

const defaultLinks = [
  { label: 'Digital transformation consulting', href: '/what-we-do/digital-transformation' },
  { label: 'AI transformation services', href: '/what-we-do/ai-transformation' },
  { label: 'Cloud & platform engineering', href: '/what-we-do/cloud-platform-engineering' },
  { label: 'Cybersecurity & data resilience', href: '/what-we-do/cybersecurity-data-resilience' },
]

const trustSignals = [
  { icon: Clock, label: 'Reply within 2 business days' },
  { icon: MapPin, label: 'Pune, India · Serving clients across India & Southeast Asia' },
  { icon: ShieldCheck, label: 'NDA available on request' },
]

export default function CTA({
  eyebrow = 'Start a conversation',
  title = 'Ready to turn enterprise ambition into advantage?',
  body = 'Tell us the outcome you need to reach. Our Pune-based enterprise technology team will help you find a sensible first move across digital transformation, AI, cloud, data, software engineering or cybersecurity.',
  primary = { label: 'Book a discovery call', href: '/contact/sales-project-enquiries' },
  secondary = { label: 'Explore our technology services', href: '/what-we-do' },
  links = defaultLinks,
  className = '',
}) {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className={`shell ${className}`}>
      <div className="relative isolate overflow-hidden border border-black/10 bg-[#f5f5f7] px-6 py-16 md:px-14 md:py-20">
        <Constellation className="opacity-20" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] bg-[radial-gradient(circle,rgba(11,11,12,0.1),transparent_66%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-signal"
        />

        <div className="relative z-10 max-w-3xl">
          <p className="eyebrow text-dusk">{eyebrow}</p>
          <h2
            id={headingId}
            className="mt-6 text-balance font-display font-extrabold uppercase leading-[0.94] tracking-[-0.025em] text-ink"
            style={{ fontSize: 'clamp(2rem, 4.6vw, 3.8rem)' }}
          >
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-[14.5px] leading-relaxed text-ink/55 md:text-[15.5px]">
            {body}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to={primary.href} className="btn btn-primary group">
              {primary.label}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </Link>
            {secondary ? (
              <Link
                to={secondary.href}
                className="group inline-flex items-center justify-center gap-3 rounded-xl border border-black/20 px-6 py-3.5 text-[13.5px] font-semibold text-ink/70 transition-colors hover:border-black/40 hover:text-ink"
              >
                {secondary.label}
                <ChevronRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
            ) : null}
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[12px] text-ink/50">
            {trustSignals.map(({ icon: IconComponent, label }) => (
              <li key={label} className="inline-flex items-center gap-2">
                <IconComponent className="h-3.5 w-3.5 shrink-0 text-ink/40" strokeWidth={1.6} />
                {label}
              </li>
            ))}
          </ul>

          {links && links.length > 0 ? (
            <nav
              aria-label="Related services and resources"
              className="mt-8 border-t border-black/10 pt-5"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                Explore related
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="inline-flex items-center gap-1 text-[12.5px] font-medium text-ink/65 underline decoration-black/15 underline-offset-4 transition-colors hover:text-ink hover:decoration-signal"
                    >
                      {link.label}
                      <ChevronRight className="h-3 w-3 shrink-0" strokeWidth={2} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </div>
    </section>
  )
}
