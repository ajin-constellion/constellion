import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import CTA from '../../components/CTA'
import Icon from '../../components/Icon'
import PageHero from '../../components/PageHero'
import Reveal from '../../components/Reveal'
import SectionHead from '../../components/SectionHead'
import Seo from '../../components/Seo'
import { ecosystemGroups, partnerSteps, partnerTracks } from '../../data/company'

export default function Partners() {
  return (
    <>
      <Seo
        title="Partners & alliances — Who we are | Constellion"
        description="Constellion's partner ecosystem: technology alliances, implementation alliances, distribution relationships and ecosystem collaborations across India and Southeast Asia."
        path="/who-we-are/partners"
      />

      <PageHero
        eyebrow="Who we are · Partners & alliances"
        title={
          <>
            Better together.
            <br />
            <span className="text-ink/40">Built to scale with partners.</span>
          </>
        }
        lede="We work alongside technology vendors, system integrators, specialist firms and research partners to bring integrated solutions to enterprise clients — and to help great technology scale in new markets."
        breadcrumbs={[
          { label: 'Who we are', href: '/who-we-are' },
          { label: 'Partners & alliances' },
        ]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Partner with us</p>
            <p className="mt-4 font-display text-[23px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
              Four ways to work together.
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink/55">
              Whether you are scaling a platform, entering a new market or building a joint
              proposition, we start with the fit and design the model around it.
            </p>
            <Link
              to="/contact/partnerships"
              className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-medium text-signal transition-colors hover:text-eclipse"
            >
              Start a partnership conversation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Relationship models"
          title="Partnerships shaped around mutual value."
          lede="We keep the model simple and the commitments clear. Each relationship has named owners, a defined joint proposition and a shared standard of delivery."
        />
        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {partnerTracks.map((track, index) => (
            <Reveal key={track.title} delay={(index % 2) * 60}>
              <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                    <Icon name={track.icon} className="h-[19px] w-[19px]" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[21px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                  {track.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-haze">{track.body}</p>
                <p className="mt-auto border-t border-black/10 pt-5 text-[10.5px] uppercase tracking-[0.12em] text-ink/45">
                  {track.engagement}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Platform ecosystem"
            title="Platforms we build on."
            lede="Our teams work across the enterprise platforms our clients already rely on — and we bring that experience into every alliance and distribution engagement. Platform names describe the technologies we work with."
          />
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            {ecosystemGroups.map((group, index) => (
              <Reveal key={group.label} delay={(index % 2) * 50}>
                <div className="h-full rounded-none border border-black/10 bg-paper p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                    {group.label}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-none border border-black/10 bg-[#f7f7f8] px-3 py-1.5 text-[12px] font-medium text-ink/70"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="How we partner"
          title="From first conversation to scale."
          lede="A deliberate path that proves value early and builds a partnership that stays productive as it grows."
        />
        <div className="mt-12 grid gap-px overflow-hidden border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-4">
          {partnerSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 60} className="bg-paper p-6 md:p-7">
              <span className="font-mono text-[11px] tracking-[0.14em] text-dusk">{step.number}</span>
              <h3 className="mt-8 font-display text-[21px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-haze">{step.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={100}
          className="mt-10 grid gap-6 rounded-none border border-black/10 bg-night p-7 md:grid-cols-2 md:items-center md:p-9"
        >
          <div>
            <p className="eyebrow text-ink/35">Technology distribution</p>
            <h3 className="mt-4 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.02em] text-ink">
              Bringing global technology into India and Southeast Asia.
            </h3>
            <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-haze">
              For industrial software, automation and enterprise technology vendors, our
              distribution practice provides market assessment, channel enablement, technical
              pre-sales and lifecycle support.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <Link to="/contact/technology-distribution-enquiries" className="btn btn-primary">
              Distribution enquiry
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/what-we-do/technology-distribution-solutions"
              className="btn btn-ghost"
            >
              Explore the practice
            </Link>
          </div>
        </Reveal>
      </section>

      <CTA
        eyebrow="Partner with us"
        title="Let's build a proposition worth scaling."
        body="Tell us about your technology, your market ambition and the kind of partnership you have in mind. We will come back with a clear point of view on the fit."
        primary={{ label: 'Partnership enquiries', href: '/contact/partnerships' }}
        secondary={{ label: 'Distribution enquiries', href: '/contact/technology-distribution-enquiries' }}
        className="pb-20 md:pb-28"
      />
    </>
  )
}
