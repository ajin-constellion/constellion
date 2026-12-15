import { Link, useSearchParams } from 'react-router-dom'
import CaseStudyCard from '../components/CaseStudyCard'
import CTA from '../components/CTA'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import { caseStudies } from '../data/caseStudies'
import { verticals } from '../data/verticals'

export default function CaseStudies() {
  const [params] = useSearchParams()
  const activeIndustry = params.get('industry') || 'all'
  const activeCapability = params.get('capability') || 'all'

  const industries = [...new Set(caseStudies.map((study) => study.industry))]
  const capabilities = verticals.filter((vertical) =>
    caseStudies.some((study) => study.verticals.includes(vertical.id)),
  )

  const filtered = caseStudies.filter((study) => {
    const matchesIndustry = activeIndustry === 'all' || study.industry === activeIndustry
    const matchesCapability =
      activeCapability === 'all' || study.verticals.includes(activeCapability)
    return matchesIndustry && matchesCapability
  })

  const buildHref = (key, value) => {
    const next = new URLSearchParams(params)
    if (value === 'all') next.delete(key)
    else next.set(key, value)
    const query = next.toString()
    return query ? `/case-studies?${query}` : '/case-studies'
  }

  const hasFilters = activeIndustry !== 'all' || activeCapability !== 'all'
  const activeCapabilityName = capabilities.find((item) => item.id === activeCapability)?.name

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
                  {String(caseStudies.length).padStart(2, '0')}
                </p>
                <p className="mt-2 text-[11px] leading-snug text-ink/55">Programmes featured</p>
              </div>
              <div>
                <p className="font-display text-[34px] leading-none tracking-[-0.05em] text-ink">
                  {String(industries.length).padStart(2, '0')}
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

      <section className="border-b border-black/10 bg-[#f7f7f8]">
        <div className="shell py-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="w-20 shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                Industry
              </span>
              <div className="flex flex-wrap gap-2">
                <Link
                  to={buildHref('industry', 'all')}
                  aria-current={activeIndustry === 'all' ? 'true' : undefined}
                  className={`rounded-none border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                    activeIndustry === 'all'
                      ? 'border-signal bg-signal text-white'
                      : 'border-black/10 bg-paper text-ink/60 hover:border-black/30 hover:text-ink'
                  }`}
                >
                  All industries
                </Link>
                {industries.map((industry) => (
                  <Link
                    key={industry}
                    to={buildHref('industry', industry)}
                    aria-current={activeIndustry === industry ? 'true' : undefined}
                    className={`rounded-none border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                      activeIndustry === industry
                        ? 'border-signal bg-signal text-white'
                        : 'border-black/10 bg-paper text-ink/60 hover:border-black/30 hover:text-ink'
                    }`}
                  >
                    {industry}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="w-20 shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                Capability
              </span>
              <div className="flex flex-wrap gap-2">
                <Link
                  to={buildHref('capability', 'all')}
                  aria-current={activeCapability === 'all' ? 'true' : undefined}
                  className={`rounded-none border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                    activeCapability === 'all'
                      ? 'border-signal bg-signal text-white'
                      : 'border-black/10 bg-paper text-ink/60 hover:border-black/30 hover:text-ink'
                  }`}
                >
                  All capabilities
                </Link>
                {capabilities.map((vertical) => (
                  <Link
                    key={vertical.id}
                    to={buildHref('capability', vertical.id)}
                    aria-current={activeCapability === vertical.id ? 'true' : undefined}
                    className={`rounded-none border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                      activeCapability === vertical.id
                        ? 'border-signal bg-signal text-white'
                        : 'border-black/10 bg-paper text-ink/60 hover:border-black/30 hover:text-ink'
                    }`}
                  >
                    {vertical.name}
                  </Link>
                ))}
              </div>
            </div>

            {hasFilters ? (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4 text-[12px] text-ink/50">
                <p>
                  Showing {filtered.length} of {caseStudies.length} case studies
                  {activeIndustry !== 'all' ? ` in ${activeIndustry}` : ''}
                  {activeCapability !== 'all' && activeCapabilityName
                    ? ` · ${activeCapabilityName}`
                    : ''}
                </p>
                <Link
                  to="/case-studies"
                  className="font-semibold text-ink/70 underline decoration-black/20 underline-offset-4 transition-colors hover:text-ink"
                >
                  Clear filters
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Selected work"
          title="The measure moved. Here is how."
          lede={
            hasFilters
              ? 'Filtered programmes matching your selection. Adjust or clear the filters to explore the full portfolio.'
              : 'Every engagement starts with a business measure and ends with evidence. These are representative programmes across our verticals.'
          }
        />

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-none border border-black/10 bg-[#f7f7f8] p-8">
            <p className="font-display text-[22px] font-bold uppercase leading-[1.1] text-ink">
              No case studies match those filters yet.
            </p>
            <p className="mt-2 max-w-lg text-[13px] leading-relaxed text-haze">
              Try clearing one of the filters, or talk to us about work in this area that may
              not be published.
            </p>
            <Link to="/case-studies" className="btn btn-primary mt-6">
              Clear filters
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((study, index) => (
              <Reveal key={study.id} delay={(index % 3) * 70}>
                <CaseStudyCard study={study} />
              </Reveal>
            ))}
          </div>
        )}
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
