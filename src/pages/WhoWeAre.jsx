import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import CTA from '../components/CTA'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import { about, approach, principles, stats, whoLinks } from '../data/site'

const sectionIcons = ['compass', 'target', 'layers', 'users', 'network', 'shield', 'globe']
const sections = whoLinks.filter((link) => link.href !== '/who-we-are')

export default function WhoWeAre() {
  return (
    <>
      <Seo
        title="Who we are — Constellion"
        description="Constellion is an enterprise technology and advanced engineering company. Explore our company overview, vision and mission, approach, leadership and partners."
        path="/who-we-are"
      />

      <PageHero
        eyebrow="Who we are"
        title={about.title}
        lede={about.lede}
        breadcrumbs={[{ label: 'Who we are' }]}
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
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-dusk">Our story</p>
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
              className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-black/10 bg-black/10 sm:grid-cols-4"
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

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Explore who we are"
            title="The company behind the work."
            lede="Understand our purpose, how we deliver, the people who lead our practices and the partners who work alongside us."
          />

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section, index) => (
              <Reveal key={section.href} delay={(index % 3) * 50}>
                <Link
                  to={section.href}
                  className="group flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 transition-[border-color,transform,box-shadow] duration-400 hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_26px_60px_-46px_rgba(29,29,31,0.45)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                      <Icon
                        name={sectionIcons[index] ?? 'sparkles'}
                        className="h-[18px] w-[18px]"
                        strokeWidth={1.6}
                      />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                      strokeWidth={1.7}
                    />
                  </div>
                  <h3 className="mt-6 font-display text-[18px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                    {section.label}
                  </h3>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-haze">{section.note}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="principles" className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Principles"
          title="Principles, not slogans."
          lede="Six commitments that shape how we scope, build and hand over. They are the standard we hold ourselves to when a programme gets difficult."
          action={{ label: 'Our approach', href: '/who-we-are/our-approach' }}
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle, index) => (
            <Reveal key={principle.title} delay={(index % 3) * 50}>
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
      </section>

      <section className="border-t border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Our approach"
            title="From first principle to enterprise scale."
            lede="One accountable team, from discovery to managed operations — with security, data and experience engineered in from day one."
            action={{ label: 'How we work', href: '/who-we-are/our-approach' }}
          />
          <div className="mt-10 grid gap-px overflow-hidden border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((step, index) => (
              <Reveal key={step.number} delay={index * 60} className="bg-paper p-6 md:p-7">
                <span className="font-mono text-[11px] tracking-[0.14em] text-dusk">
                  {step.number}
                </span>
                <h3 className="mt-8 font-display text-[22px] font-medium tracking-[-0.02em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-1 text-[12.5px] font-medium text-signal">{step.lead}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-haze">{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Next"
        title="See what an integrated partner can change."
        body="Bring us the outcome, the constraint or the part of the estate that keeps you up at night. We will assemble the right team around it."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'Explore what we do', href: '/what-we-do' }}
        className="py-20 md:py-28"
      />
    </>
  )
}
