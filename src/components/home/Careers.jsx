import { ArrowUpRight, Sparkles } from 'lucide-react'
import Reveal from '../Reveal'
import { roles, site } from '../../data/site'

export default function Careers() {
  return (
    <section id="careers" className="relative overflow-hidden border-t border-black/[0.07] bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(139,92,246,0.1),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 h-[620px] w-[620px] -translate-y-1/2"
      >
        <div className="absolute inset-0 rounded-full border border-black/[0.05]" />
        <div className="absolute inset-16 rounded-full border border-black/[0.04]" />
        <div className="absolute inset-32 rounded-full border border-black/[0.03]" />
        <div className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-signal/70 shadow-[0_0_18px_4px_rgba(109,40,217,0.2)]" />
      </div>

      <div className="shell relative py-24 md:py-32 lg:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-2">
                <span className="h-1 w-1 rounded-full bg-signal" />
                <span className="eyebrow text-ink/55">Careers</span>
                <span className="text-ink/40">·</span>
                <span className="eyebrow text-signal">We&apos;re hiring</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-7 text-balance font-display text-[clamp(2.2rem,4.2vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">
                Build what&apos;s next. With people who care about the craft.
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-6 max-w-md text-[14.5px] leading-relaxed text-haze">
                We are an engineering-led company by choice. Small teams, real ownership and
                genuinely hard problems — across nine verticals and the enterprises we serve.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${site.careersEmail}?subject=Introduce yourself`}
                  className="btn btn-primary"
                >
                  Introduce yourself
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <span className="inline-flex items-center gap-2 text-[12px] text-ink/60">
                  <Sparkles className="h-3.5 w-3.5 text-signal/70" strokeWidth={1.5} />
                  Internships &amp; graduate roles open
                </span>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-10 grid max-w-md grid-cols-3 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10">
                {['Engineering', 'Design', 'Enterprise sales'].map((area) => (
                  <div
                    key={area}
                    className="bg-white px-3 py-3.5 text-center text-[11px] text-ink/60"
                  >
                    {area}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <div className="flex items-end justify-between gap-6">
                <p className="eyebrow text-ink/45">Open roles — 04</p>
                <p className="text-[11.5px] text-ink/45">Bengaluru · Mumbai · Remote</p>
              </div>
            </Reveal>

            <div className="mt-5 border-b border-black/10">
              {roles.map((role, index) => (
                <Reveal key={role.title} delay={160 + index * 60}>
                  <a
                    href={`mailto:${site.careersEmail}?subject=${encodeURIComponent(
                      `Application — ${role.title}`,
                    )}`}
                    className="group flex items-center justify-between gap-6 border-t border-black/10 py-5 transition-[padding] duration-300 hover:pl-1.5"
                  >
                    <div className="min-w-0">
                      <h3 className="truncate text-[15.5px] font-medium tracking-[-0.01em] text-ink transition-colors group-hover:text-signal">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-[11.5px] text-ink/55">
                        {role.location} &nbsp;·&nbsp; {role.type}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-ink/55 transition-all duration-300 group-hover:border-black/25 group-hover:text-ink">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal delay={400}>
              <p className="mt-6 text-[11.5px] leading-relaxed text-ink/45">
                Don&apos;t see your role? Write to{' '}
                <a
                  href={`mailto:${site.careersEmail}`}
                  className="text-ink/60 underline decoration-black/20 underline-offset-4 transition-colors hover:text-ink"
                >
                  {site.careersEmail}
                </a>{' '}
                — we hire for curiosity and craft, not just titles.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
