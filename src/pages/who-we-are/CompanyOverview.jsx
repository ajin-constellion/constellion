import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import CTA from '../../components/CTA'
import PageHero from '../../components/PageHero'
import Reveal from '../../components/Reveal'
import SectionHead from '../../components/SectionHead'
import Seo from '../../components/Seo'
import { about, companyFacts, stats } from '../../data/site'
import { industries } from '../../data/industries'
import { verticals } from '../../data/verticals'

const valuePillars = [
  {
    title: 'We solve the whole problem',
    body: 'A transformation rarely respects organisational boundaries. We bring strategy, engineering, data, AI, security and advanced engineering into one team so the architecture, operating model and delivery plan are designed together.',
  },
  {
    title: 'We work where change is hard',
    body: 'Our clients operate in regulated, industrial and customer-facing environments where downtime is expensive and trust is earned carefully. We design for those constraints from the first conversation.',
  },
  {
    title: 'We leave capability behind',
    body: 'Our teams are small, senior and embedded. We share context openly, pair with client engineers and measure success partly by how independent our clients become.',
  },
]

export default function CompanyOverview() {
  return (
    <>
      <Seo
        title="Company overview — Who we are | Constellion"
        description="Who Constellion is, what we do, whom we serve and how we create value as an integrated enterprise technology and advanced engineering company."
        path="/who-we-are/company-overview"
      />

      <PageHero
        eyebrow="Who we are · Company overview"
        title={
          <>
            An enterprise technology company
            <br />
            <span className="text-ink/40">built for the whole problem.</span>
          </>
        }
        lede={about.lede}
        breadcrumbs={[
          { label: 'Who we are', href: '/who-we-are' },
          { label: 'Company overview' },
        ]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Company facts</p>
            <dl className="mt-5 space-y-3 border-t border-black/10 pt-5">
              {about.facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4">
                  <dt className="text-[12px] text-ink/45">{fact.label}</dt>
                  <dd className="text-right text-[12px] font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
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
            </div>
          </div>
          <div className="lg:col-span-8">
            <Reveal className="space-y-5">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-[15px] leading-[1.75] text-haze">
                  {paragraph}
                </p>
              ))}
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
            eyebrow="How we create value"
            title="Three commitments that shape every engagement."
          />
          <div className="mt-12 grid gap-3 md:grid-cols-3">
            {valuePillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 60}>
                <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 md:p-7">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-6 font-display text-[20px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-haze">{pillar.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell pb-20 md:pb-28">
        <SectionHead
          eyebrow="Corporate information"
          title="Registered company details."
          lede="Constellion Technologies Pvt. Ltd. is an active private limited company incorporated in Pune, Maharashtra."
        />
        <Reveal
          delay={80}
          className="mt-10 grid gap-px overflow-hidden rounded-none border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {companyFacts.map((fact) => (
            <div
              key={fact.label}
              className={`bg-paper px-5 py-5 ${
                fact.label === 'Registered address'
                  ? 'sm:col-span-2 lg:col-span-4'
                  : fact.label === 'Directors'
                    ? 'sm:col-span-2'
                    : ''
              }`}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                {fact.label}
              </p>
              <p className="mt-2 text-[13px] font-medium leading-relaxed text-ink/75">
                {fact.value}
              </p>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="What we do"
            title="Nine verticals. One integrated partner."
          lede="Each practice brings deep specialists; together they deliver programmes that span strategy, engineering, data, AI, security and advanced engineering."
          action={{ label: 'Explore all capabilities', href: '/what-we-do' }}
        />
        <div className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {verticals.map((vertical) => (
            <Link
              key={vertical.id}
              to={`/what-we-do/${vertical.id}`}
              className="group flex items-center justify-between gap-4 border border-black/10 bg-paper px-5 py-4 transition-colors hover:border-black/25 hover:bg-[#f7f7f8]"
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] text-ink/35">{vertical.number}</span>
                <span className="text-[13.5px] font-medium text-ink/75 transition-colors group-hover:text-ink">
                  {vertical.name}
                </span>
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                strokeWidth={1.7}
              />
            </Link>
          ))}
        </div>
        </div>
      </section>

      <section className="border-t border-black/10 py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Who we serve"
            title="Ten sectors. Regulated, industrial and customer-facing."
            lede="Sector knowledge shortens discovery and reduces risk. These are the environments where our teams do most of their work."
            action={{ label: 'Sectors we serve', href: '/sectors-we-serve' }}
          />
          <div className="mt-10 flex flex-wrap gap-2">
            {industries.map((industry) => (
              <Link
                key={industry.name}
                to="/sectors-we-serve"
                className="rounded-none border border-black/10 bg-paper px-4 py-2 text-[12.5px] text-ink/65 transition-colors hover:border-black/30 hover:text-ink"
              >
                {industry.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Next"
        title="See what an integrated partner can change."
        body="Bring us the outcome, the constraint or the part of the estate that keeps you up at night. We will assemble the right team around it."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'Our approach', href: '/who-we-are/our-approach' }}
        className="py-20 md:py-28"
      />
    </>
  )
}
