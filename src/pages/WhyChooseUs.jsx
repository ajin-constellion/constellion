import CTA from '../components/CTA'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import { approach, reasons, stats } from '../data/site'

const comparison = [
  {
    label: 'Starting point',
    typical: 'A statement of work and a technology agenda.',
    ours: 'The business measure that has to move.',
  },
  {
    label: 'The team',
    typical: 'Account management above, juniors below.',
    ours: 'Senior, embedded teams who design and build.',
  },
  {
    label: 'Accountability',
    typical: 'Several vendors and a coordination layer.',
    ours: 'One accountable group across nine verticals.',
  },
  {
    label: 'At handover',
    typical: 'Documentation and a support contract.',
    ours: 'Working systems and a more capable team.',
  },
]

export default function WhyChooseUs() {
  return (
    <>
      <Seo
        title="Why choose us — Constellion"
        description="Why enterprises choose Constellion: one integrated partner across nine verticals, outcome-led delivery, engineering depth, security by design and deliberate capability transfer."
        path="/why-choose-us"
      />

      <PageHero
        eyebrow="Why choose us"
        title={
          <>
            A partner for the
            <br />
            <span className="text-ink/40">hard parts.</span>
          </>
        }
        lede="Enterprises do not need another supplier. They need a team that can hold strategy and delivery together, tell the truth about trade-offs and leave capability behind."
        breadcrumbs={[{ label: 'Why choose us' }]}
        aside={
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-none border border-black/10 bg-black/10">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-night px-5 py-5">
                <p className="font-display text-[30px] leading-none tracking-[-0.05em] text-ink">
                  {stat.value}
                </p>
                <p className="mt-2 text-[11px] font-medium leading-snug text-ink/70">
                  {stat.label}
                </p>
                <p className="mt-1 text-[10px] leading-snug text-dusk">{stat.note}</p>
              </div>
            ))}
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="What sets us apart"
          title="Six commitments we do not compromise."
          lede="These are not values on a wall. They are the operating choices that shape how a programme is staffed, sequenced and handed over."
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={(index % 3) * 60}>
              <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                    <Icon name={reason.icon} className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[18px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-haze">{reason.body}</p>
                <p className="mt-auto pt-5 text-[11px] uppercase tracking-[0.14em] text-ink/35">
                  {reason.proof}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="How we work"
            title="From first principle to enterprise scale."
            lede="One accountable team, from discovery to managed operations — with security, data and experience engineered in from day one."
          />

          <div className="mt-12 grid gap-px overflow-hidden rounded-none border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, index) => (
              <Reveal key={step.number} delay={index * 60} className="bg-paper p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-dusk">
                    {step.number}
                  </span>
                  <span className="h-px w-8 bg-signal/40" />
                </div>
                <h3 className="mt-9 font-display text-[22px] font-medium tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-[12.5px] font-medium text-signal">{step.lead}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-haze">{step.body}</p>
                <ul className="mt-5 space-y-1.5">
                  {step.activities.map((activity) => (
                    <li key={activity} className="flex items-start gap-2 text-[11.5px] text-ink/50">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-none bg-signal/50" />
                      {activity}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-dusk">The difference</p>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                A different shape of partner.
              </h2>
              <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-haze">
                Most suppliers are shaped around a contract. We are shaped around the outcome and
                the capability you keep afterwards.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-black/10 border-y border-black/10">
              {comparison.map((row, index) => (
                <Reveal
                  key={row.label}
                  delay={index * 50}
                  className="grid gap-4 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <p className="text-[11px] uppercase tracking-[0.14em] text-ink/35 sm:col-span-3">
                    {row.label}
                  </p>
                  <p className="text-[13px] leading-relaxed text-ink/35 line-through decoration-white/20 sm:col-span-4">
                    {row.typical}
                  </p>
                  <p className="text-[13px] font-medium leading-relaxed text-ink sm:col-span-5">
                    {row.ours}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Next"
        title="See the difference in the work."
        body="The clearest way to judge a partner is by what changed. Explore the programmes where architecture, data, AI and engineering came together."
        primary={{ label: 'See case studies', href: '/case-studies' }}
        secondary={{ label: 'Talk to our team', href: '/contact' }}
        className="pb-20 md:pb-28"
      />
    </>
  )
}
