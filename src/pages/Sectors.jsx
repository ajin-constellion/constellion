import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import CTA from '../components/CTA'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import { industries } from '../data/industries'
import { slugify } from '../lib/content'

const sectorChallenges = [
  {
    icon: 'shield',
    title: 'Regulation and assurance',
    body: 'Controls, evidence and data residency designed into architecture — so audit preparation becomes a sampling exercise, not a project.',
  },
  {
    icon: 'target',
    title: 'Uptime and safety',
    body: 'Operational technology, core platforms and customer services engineered for availability first, with recovery tested before it is needed.',
  },
  {
    icon: 'users',
    title: 'Adoption and change',
    body: 'New systems only matter if people use them. We design the operating model, training and support alongside the technology.',
  },
]

export default function Sectors() {
  return (
    <>
      <Seo
        title="Sectors we serve — Constellion"
        description="Constellion works across manufacturing, financial services, healthcare, retail, construction, logistics, energy, travel, education and public services — regulated and industrial sectors where the details matter."
        path="/sectors-we-serve"
      />

      <PageHero
        eyebrow="Sectors we serve"
        title={
          <>
            Deep in the sectors
            <br />
            <span className="text-ink/40">that carry real weight.</span>
          </>
        }
        lede="Regulated, industrial and customer-facing industries where change is difficult, downtime is expensive and the details matter."
        breadcrumbs={[{ label: 'Sectors we serve' }]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Sector coverage</p>
            <p className="mt-4 font-display text-[23px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
              Ten sectors. One integrated team.
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink/55">
              Our verticals apply across most complex enterprise environments. If your sector is
              not listed, the same disciplines apply — and we will say so honestly.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-medium text-signal transition-colors hover:text-eclipse"
            >
              Discuss your sector
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Industry practices"
          title="The context we already understand."
          lede="Sector knowledge shortens discovery and reduces risk. These are the environments where our teams do most of their work."
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <Reveal key={industry.name} delay={(index % 3) * 50}>
              <article
                id={slugify(industry.name)}
                className="group flex h-full scroll-mt-28 flex-col rounded-none border border-black/10 bg-paper p-6 transition-[border-color,box-shadow] duration-500 hover:border-black/20 hover:shadow-[0_24px_60px_-45px_rgba(29,29,31,0.4)] target:border-signal/50"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                    <Icon name={industry.icon} className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[18px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                  {industry.name}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-haze">{industry.focus}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {industry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-none border border-black/10 bg-[#f3ecfb] px-2.5 py-1 text-[10px] text-ink/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/contact?topic=${encodeURIComponent(industry.name)}`}
                  className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium text-ink/55 transition-colors hover:text-ink"
                >
                  Discuss this sector
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="What changes"
            title="The constraints are the work."
            lede="In complex sectors, the hardest part is rarely the software. It is earning trust inside an environment where failure has consequences."
          />

          <div className="mt-12 grid gap-3 md:grid-cols-3">
            {sectorChallenges.map((challenge, index) => (
              <Reveal key={challenge.title} delay={index * 60}>
                <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                    <Icon name={challenge.icon} className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 font-display text-[18px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                    {challenge.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-haze">{challenge.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Your sector"
        title="Bring us the constraint everyone else avoids."
        body="Regulation, legacy, uptime, adoption — the constraints are usually where the value is. Tell us what makes your environment difficult."
        primary={{ label: 'Discuss your sector', href: '/contact' }}
        secondary={{ label: 'See the work', href: '/case-studies' }}
        className="py-20 md:py-28"
      />
    </>
  )
}
