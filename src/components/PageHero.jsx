import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function PageHero({
  eyebrow,
  title,
  lede,
  breadcrumbs = [],
  aside,
  children,
  className = '',
}) {
  return (
    <section
      id="top"
      className={`premium-page-hero relative isolate overflow-hidden border-b border-black/10 bg-void ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-36 h-[620px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(86,194,244,0.16),rgba(20,104,202,0.055)_44%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(11,11,12,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(11,11,12,0.08)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_72%)]"
      />

      <div className="shell relative z-10 pb-16 pt-36 md:pb-24 md:pt-44">
        <Reveal>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[11px] text-ink/40">
              <li>
                <Link to="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3 text-ink/25" strokeWidth={1.8} />
                  {crumb.href ? (
                    <Link to={crumb.href} className="transition-colors hover:text-ink">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-ink/65" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-8">
            <Reveal delay={60}>
              <p className="eyebrow text-dusk">{eyebrow}</p>
            </Reveal>
            <Reveal delay={120}>
              <h1
                className="mt-6 max-w-5xl text-balance font-display font-black uppercase leading-[0.9] tracking-[-0.03em] text-ink"
                style={{ fontSize: 'clamp(2.2rem, 5.6vw, 4.8rem)' }}
              >
                {title}
              </h1>
            </Reveal>
            {lede ? (
              <Reveal delay={180}>
                <p className="mt-6 max-w-2xl text-pretty text-[14.5px] leading-relaxed text-ink/55 md:text-[16px]">
                  {lede}
                </p>
              </Reveal>
            ) : null}
          </div>

          {aside ? (
            <Reveal delay={220} className="lg:col-span-4">
              {aside}
            </Reveal>
          ) : null}
        </div>

        {children ? <div className="mt-12">{children}</div> : null}
      </div>
    </section>
  )
}
