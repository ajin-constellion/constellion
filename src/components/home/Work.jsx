import { ArrowUpRight } from 'lucide-react'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { caseStudies } from '../../data/site'

export default function Work() {
  return (
    <section id="work" className="relative overflow-hidden border-t border-black/[0.07] bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.12),transparent_68%)] blur-2xl"
      />

      <div className="shell relative py-24 md:py-32 lg:py-36">
        <SectionHead
          index="04"
          eyebrow="Case studies"
          title="Outcomes, engineered."
          lead={
            <p>
              Selected engagements across manufacturing, financial services and healthcare — where
              technology changed the economics of the business.
            </p>
          }
        />

        <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <Reveal key={study.id} delay={index * 90} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-black/[0.07] bg-white p-7 shadow-[0_2px_12px_rgba(29,29,31,0.04)] transition-[border-color,box-shadow] duration-500 hover:border-black/15 hover:shadow-[0_24px_60px_-38px_rgba(29,29,31,0.4)] md:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-signal/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                />

                <div className="relative flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#fbfbfd] px-3 py-1.5">
                    <span className="h-1 w-1 rounded-full bg-signal" />
                    <span className="text-[10px] uppercase tracking-[0.16em] text-ink/55">
                      {study.industry}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] text-ink/30">
                    0{index + 1}
                  </span>
                </div>

                <div className="relative mt-12">
                  <p className="text-gradient font-display text-[clamp(2.9rem,4.4vw,4.2rem)] font-medium leading-[0.9] tracking-[-0.045em]">
                    {study.metric}
                  </p>
                  <p className="mt-2.5 max-w-[220px] text-[11.5px] leading-snug text-haze">
                    {study.metricLabel}
                  </p>
                </div>

                <div className="relative my-7 h-px bg-black/10" />

                <h3 className="relative text-balance font-display text-[19px] font-medium leading-snug tracking-[-0.015em] text-ink">
                  {study.title}
                </h3>
                <p className="relative mt-3 text-[13px] leading-relaxed text-haze">
                  {study.summary}
                </p>

                <div className="relative mt-auto flex flex-wrap gap-2 pt-7">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/10 px-2.5 py-1 text-[10.5px] text-ink/55"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-8 flex flex-col gap-4 border-t border-black/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] text-ink/40">
              Representative engagements. Metrics are illustrative.
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-[13px] text-ink transition-colors hover:text-signal"
            >
              Have a challenge like these? Talk to us
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
