import { Link } from 'react-router-dom'
import CTA from '../components/CTA'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import { about, approach, principles, stats } from '../data/site'

export default function About() {
  return (
    <>
      <Seo
        title="About us — Constellion"
        description="Constellion is an enterprise technology and advanced engineering company. Learn how nine verticals work as one team across strategy, engineering, data, AI, security and operations."
        path="/about"
      />

      <PageHero
        eyebrow="About us"
        title={about.title}
        lede={about.lede}
        breadcrumbs={[{ label: 'About us' }]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">At a glance</p>
            <dl className="mt-5 space-y-3 border-t border-black/10 pt-5">
              {about.facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4">
                  <dt className="text-[12px] text-ink/45">{fact.label}</dt>
                  <dd className="text-right text-[12px] font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <Link
              to="/what-we-do"
              className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-signal transition-colors hover:text-eclipse"
            >
              Explore our verticals
            </Link>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-dusk">Who we are</p>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                One company. One standard of engineering.
              </h2>
              <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-haze">
                Nine verticals share one delivery culture, one architecture community and one
                standard of engineering — so context does not get lost between partners.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <div className="space-y-5">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-[15px] leading-[1.75] text-haze">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal
              delay={100}
              className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-none border border-black/10 bg-black/10 sm:grid-cols-4"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="bg-paper px-4 py-6 md:px-5">
                  <p className="font-display text-[34px] leading-none tracking-[-0.05em] text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-[12px] font-medium leading-snug text-ink/70">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-[10.5px] leading-snug text-dusk">{stat.note}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="principles"
        className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28"
      >
        <div className="shell">
          <SectionHead
            eyebrow="How we work"
            title="Principles, not slogans."
            lede="Six commitments that shape how we scope, build and hand over. They are the standard we hold ourselves to when a programme gets difficult."
          />

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={(index % 3) * 60}>
                <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                      <Icon name={principle.icon} className="h-[18px] w-[18px]" strokeWidth={1.6} />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[18px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-haze">{principle.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Our approach"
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
      </section>

      <CTA
        eyebrow="Next"
        title="See what an integrated partner can change."
        body="Bring us the outcome, the constraint or the part of the estate that keeps you up at night. We will assemble the right team around it."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'Explore what we do', href: '/what-we-do' }}
        className="pb-20 md:pb-28"
      />
    </>
  )
}
