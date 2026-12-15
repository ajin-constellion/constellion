import CTA from '../../components/CTA'
import Icon from '../../components/Icon'
import PageHero from '../../components/PageHero'
import Reveal from '../../components/Reveal'
import SectionHead from '../../components/SectionHead'
import Seo from '../../components/Seo'
import { visionMission } from '../../data/company'
import { principles } from '../../data/site'

export default function VisionMission() {
  return (
    <>
      <Seo
        title="Vision & mission — Who we are | Constellion"
        description="Constellion's purpose, vision and mission: empowering enterprises to transform, innovate and thrive through advanced technologies."
        path="/who-we-are/vision-mission"
      />

      <PageHero
        eyebrow="Who we are · Vision & mission"
        title={
          <>
            Empowering enterprises to
            <br />
            <span className="text-ink/40">transform, innovate and thrive.</span>
          </>
        }
        lede={visionMission.purpose}
        breadcrumbs={[
          { label: 'Who we are', href: '/who-we-are' },
          { label: 'Vision & mission' },
        ]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Our purpose</p>
            <p className="mt-4 font-display text-[22px] font-bold uppercase leading-[1.12] tracking-[-0.01em] text-ink">
              {visionMission.purpose}
            </p>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <article className="flex h-full flex-col rounded-none border border-black/10 bg-night p-7 md:p-10">
              <p className="eyebrow text-ink/35">{visionMission.vision.title}</p>
              <h2 className="mt-6 font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.02em] text-ink">
                {visionMission.vision.statement}
              </h2>
              <p className="mt-5 text-[14px] leading-[1.75] text-haze">
                {visionMission.vision.body}
              </p>
              <ul className="mt-7 space-y-2.5 border-t border-black/10 pt-5">
                {visionMission.vision.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-ink/65">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-signal" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={80}>
            <article className="flex h-full flex-col rounded-none border border-black/10 bg-[#f7f7f8] p-7 md:p-10">
              <p className="eyebrow text-ink/35">{visionMission.mission.title}</p>
              <h2 className="mt-6 font-display text-[clamp(1.7rem,2.8vw,2.4rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.02em] text-ink">
                {visionMission.mission.statement}
              </h2>
              <p className="mt-5 text-[14px] leading-[1.75] text-haze">
                {visionMission.mission.body}
              </p>
              <ul className="mt-7 space-y-2.5 border-t border-black/10 pt-5">
                {visionMission.mission.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-ink/65">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-signal" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Strategic pillars"
            title="What we hold ourselves to."
            lede="Four pillars translate our mission into the choices we make on every programme."
          />
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visionMission.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 60}>
                <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                    <Icon name={pillar.icon} className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 font-display text-[18px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-haze">{pillar.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Our principles"
          title="Principles, not slogans."
          lede="Six commitments that shape how we scope, build and hand over."
        />
        <div className="mt-10 grid gap-x-10 gap-y-0 md:grid-cols-2">
          {principles.map((principle, index) => (
            <Reveal key={principle.title} delay={(index % 2) * 50} className="border-t border-black/10 py-6">
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                  <Icon name={principle.icon} className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="font-display text-[17px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-haze">{principle.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA
        eyebrow="Next"
        title="See how our purpose shows up in the work."
        body="Explore the programmes where strategy, architecture, data, AI and engineering came together to change a business measure."
        primary={{ label: 'See case studies', href: '/case-studies' }}
        secondary={{ label: 'How we work', href: '/who-we-are/our-approach' }}
        className="pb-20 md:pb-28"
      />
    </>
  )
}
