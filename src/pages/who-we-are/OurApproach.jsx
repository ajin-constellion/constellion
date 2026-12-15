import CTA from '../../components/CTA'
import Icon from '../../components/Icon'
import PageHero from '../../components/PageHero'
import Reveal from '../../components/Reveal'
import SectionHead from '../../components/SectionHead'
import Seo from '../../components/Seo'
import { about, approach, principles } from '../../data/site'

const operatingRules = [
  {
    icon: 'users',
    title: 'Senior, embedded teams',
    body: 'The people who design the architecture are the people who build and operate it. Teams stay small enough to move quickly and senior enough to make good decisions.',
  },
  {
    icon: 'target',
    title: 'Value in every increment',
    body: 'Work is sequenced around outcomes, not around a fixed statement of work. Progress is demonstrated in working systems and measured benefits.',
  },
  {
    icon: 'shield',
    title: 'Security and assurance as constraints',
    body: 'Identity, privacy, resilience and responsible AI are designed in from the first sprint, with evidence generated continuously rather than before an audit.',
  },
  {
    icon: 'globe',
    title: 'One standard, everywhere',
    body: 'Whether we are working from our Pune office or alongside a client on site, they get the same architecture standards, assurance practice and delivery expectations.',
  },
]

export default function OurApproach() {
  return (
    <>
      <Seo
        title="Our approach — Who we are | Constellion"
        description="How Constellion discovers the problem, architects the target state, engineers in tight iterations and scales with managed operations and capability transfer."
        path="/who-we-are/our-approach"
      />

      <PageHero
        eyebrow="Who we are · Our approach"
        title={
          <>
            From first principle
            <br />
            <span className="text-ink/40">to enterprise scale.</span>
          </>
        }
        lede="One accountable team, from discovery to managed operations — with security, data and experience engineered in from day one."
        breadcrumbs={[
          { label: 'Who we are', href: '/who-we-are' },
          { label: 'Our approach' },
        ]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Four stages</p>
            <p className="mt-4 font-display text-[23px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
              Discover. Architect. Build. Scale.
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink/55">
              A single delivery rhythm that carries context from the first workshop to managed
              operations.
            </p>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-dusk">The operating rhythm</p>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                Working systems over elaborate decks.
              </h2>
              <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-haze">
                {about.lede}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-black/10 border-y border-black/10">
              {approach.map((step, index) => (
                <Reveal key={step.number} delay={index * 60} className="py-8 first:pt-6 last:pb-6">
                  <div className="grid gap-5 sm:grid-cols-12 sm:gap-8">
                    <div className="sm:col-span-4">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-dusk">
                        {step.number}
                      </span>
                      <h3 className="mt-3 font-display text-[28px] font-extrabold uppercase leading-none tracking-[-0.02em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[12.5px] font-medium text-signal">{step.lead}</p>
                    </div>
                    <div className="sm:col-span-8">
                      <p className="text-[14px] leading-[1.75] text-haze">{step.body}</p>
                      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                        {step.activities.map((activity) => (
                          <li
                            key={activity}
                            className="flex items-start gap-2 text-[12px] leading-relaxed text-ink/60"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 bg-signal" />
                            {activity}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="How we operate"
            title="Four rules that keep delivery honest."
          />
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            {operatingRules.map((rule, index) => (
              <Reveal key={rule.title} delay={(index % 2) * 60}>
                <article className="flex h-full gap-5 rounded-none border border-black/10 bg-paper p-6 md:p-7">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                    <Icon name={rule.icon} className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <div>
                    <h3 className="font-display text-[18px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                      {rule.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-haze">{rule.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Principles"
          title="The standard we hold ourselves to."
          action={{ label: 'Why choose us', href: '/why-choose-us' }}
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle) => (
            <Reveal key={principle.title}>
              <article className="flex h-full gap-4 rounded-none border border-black/10 bg-paper p-6">
                <Icon name={principle.icon} className="mt-0.5 h-5 w-5 shrink-0 text-signal" strokeWidth={1.5} />
                <div>
                  <h3 className="font-display text-[16px] font-bold uppercase leading-[1.15] tracking-[-0.01em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-haze">{principle.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA
        eyebrow="Next"
        title="Bring us the problem that matters most."
        body="Tell us what you are trying to change. We will help you find a sensible first move — and a team who can deliver it."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'Explore what we do', href: '/what-we-do' }}
        className="pb-20 md:pb-28"
      />
    </>
  )
}
