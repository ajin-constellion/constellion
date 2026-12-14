import CaseStudyCard from '../components/CaseStudyCard'
import CTA from '../components/CTA'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import { caseStudies } from '../data/caseStudies'

export default function CaseStudies() {
  return (
    <>
      <Seo
        title="Case studies — Constellion"
        description="Enterprise case studies from Constellion across manufacturing, financial services, healthcare, retail and technology — measured in outcomes, not activity."
        path="/case-studies"
      />

      <PageHero
        eyebrow="Case studies"
        title={
          <>
            Proof, measured in
            <br />
            <span className="text-ink/40">outcomes.</span>
          </>
        }
        lede="A selection of programmes where strategy, architecture and engineering came together to change a business measure. Client names are withheld where confidentiality requires it; the results are real."
        breadcrumbs={[{ label: 'Case studies' }]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Across the portfolio</p>
            <div className="mt-5 grid grid-cols-2 gap-5">
              <div>
                <p className="font-display text-[34px] leading-none tracking-[-0.05em] text-ink">
                  06
                </p>
                <p className="mt-2 text-[11px] leading-snug text-ink/55">Programmes featured</p>
              </div>
              <div>
                <p className="font-display text-[34px] leading-none tracking-[-0.05em] text-ink">
                  05
                </p>
                <p className="mt-2 text-[11px] leading-snug text-ink/55">Sectors represented</p>
              </div>
            </div>
            <p className="mt-5 border-t border-black/10 pt-4 text-[11.5px] leading-relaxed text-ink/45">
              Metrics are illustrative of engagement outcomes and vary by estate and scope.
            </p>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Selected work"
          title="The measure moved. Here is how."
          lede="Every engagement starts with a business measure and ends with evidence. These are representative programmes across our verticals."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <Reveal key={study.id} delay={(index % 3) * 70}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </section>

      <CTA
        eyebrow="Your outcome"
        title="Let's talk about the measure you need to move."
        body="Bring us the outcome, the constraint or the part of the business that has to change. We will help you find the first useful move."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'Explore what we do', href: '/what-we-do' }}
        className="pb-20 md:pb-28"
      />
    </>
  )
}
