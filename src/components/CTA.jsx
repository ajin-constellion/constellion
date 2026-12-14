import { ArrowRight, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Constellation from './Constellation'

export default function CTA({
  eyebrow = 'Start a conversation',
  title = 'Bring us the problem that matters most.',
  body = 'Tell us what you are trying to change. We will help you find a sensible first move — and a team who can deliver it.',
  primary = { label: 'Talk to our team', href: '/contact' },
  secondary = { label: 'Explore what we do', href: '/what-we-do' },
  className = '',
}) {
  return (
    <section className={`shell ${className}`}>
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
        </div>
      </div>
    </section>
  )
}
