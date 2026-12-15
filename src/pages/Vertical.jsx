import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import CaseStudyCard from '../components/CaseStudyCard'
import CTA from '../components/CTA'
import Icon from '../components/Icon'
import { InsightCard } from '../components/InsightCards'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import NotFound from './NotFound'
import { findInsightCategory, findVertical } from '../lib/content'
import { verticals } from '../data/verticals'
import { verticalChallenges } from '../data/company'
import { caseStudies } from '../data/caseStudies'
import { insights } from '../data/insights'

export default function Vertical() {
  const { id } = useParams()
  const vertical = findVertical(id)

  if (!vertical) return <NotFound />

  const related = verticals.filter((item) => item.id !== vertical.id).slice(0, 3)
  const matchedStudies = caseStudies.filter((study) => study.verticals.includes(vertical.id))
  const relatedStudies = (matchedStudies.length ? matchedStudies : caseStudies).slice(0, 2)
  const relatedInsights = insights.slice(0, 3)
  const challenges = verticalChallenges[vertical.id] ?? []

  return (
    <>
      <Seo
        title={`${vertical.name} — What we do | Constellion`}
        description={vertical.short}
        path={`/what-we-do/${vertical.id}`}
      />

      <PageHero
        eyebrow={`What we do · ${vertical.number}`}
        title={vertical.name}
        lede={vertical.short}
        breadcrumbs={[
          { label: 'What we do', href: '/what-we-do' },
          { label: vertical.name },
        ]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <Icon name={vertical.icon} className="h-6 w-6 text-signal" strokeWidth={1.4} />
            <p className="mt-5 font-display text-[22px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
              {vertical.tagline}
            </p>
            <div className="mt-5 space-y-2 border-t border-black/10 pt-4">
              {vertical.outcomes.slice(0, 2).map((outcome) => (
                <div key={outcome.label} className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-[20px] leading-none text-ink">
                    {outcome.value}
                  </span>
                  <span className="max-w-[160px] text-right text-[10.5px] leading-snug text-ink/50">
                    {outcome.label}
                  </span>
                </div>
              ))}
            </div>
            <Link
              to={`/contact?topic=${encodeURIComponent(vertical.name)}`}
              className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-medium text-ink transition-colors hover:text-signal"
            >
              Talk to this practice
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-dusk">The practice</p>
              <h2 className="mt-5 font-display text-[clamp(1.8rem,3.2vw,2.5rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                The thinking behind the work.
              </h2>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {vertical.industries.map((industry) => (
                  <span
                    key={industry}
                    className="rounded-none border border-black/10 bg-[#f3ecfb] px-2.5 py-1 text-[10px] text-ink/50"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Reveal className="space-y-5">
              {vertical.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-[15px] leading-[1.75] text-haze">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            {challenges.length ? (
              <Reveal delay={80} className="mt-10">
                <p className="eyebrow text-dusk">Business challenges</p>
                <ul className="mt-5 grid gap-3 border-t border-black/10 pt-5 sm:grid-cols-3">
                  {challenges.map((challenge, index) => (
                    <li key={challenge} className="rounded-none border border-black/10 bg-paper p-5">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="mt-3 text-[12.5px] leading-relaxed text-ink/65">{challenge}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Capabilities"
            title="What we bring to the work."
            lede="Senior specialists, reusable patterns and delivery teams that can move from architecture to operations without handoffs."
          />

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {vertical.capabilities.map((capability, index) => (
              <Reveal key={capability.title} delay={(index % 3) * 50}>
                <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6">
                  <span className="font-mono text-[10px] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 font-display text-[18px] font-medium tracking-[-0.02em] text-ink">
                    {capability.title}
                  </h3>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-haze">{capability.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="Ways to engage"
              title="Start where the value is."
              lede="A focused diagnostic, a delivery pod or a longer programme — shaped around the outcome and the risk."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-black/10 border-y border-black/10">
              {vertical.offerings.map((offering, index) => (
                <Reveal
                  key={offering.title}
                  delay={index * 60}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-[10px] text-ink/30 sm:col-span-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-[18px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink sm:col-span-4">
                    {offering.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-haze sm:col-span-7">
                    {offering.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="mt-14 grid gap-px overflow-hidden rounded-none border border-black/10 bg-black/10 sm:grid-cols-3">
          {vertical.outcomes.map((outcome) => (
            <div key={outcome.label} className="bg-night px-6 py-8">
              <p className="font-display text-[clamp(2.2rem,4vw,3.2rem)] leading-none tracking-[-0.05em] text-ink">
                {outcome.value}
              </p>
              <p className="mt-3 text-[12px] leading-snug text-ink/60">{outcome.label}</p>
            </div>
          ))}
        </Reveal>
        <p className="mt-3 text-[10.5px] text-ink/35">
          Representative outcomes across engagements. Results vary by estate and scope.
        </p>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHead eyebrow="Questions" title="Before you start." />
          </div>
          <div className="lg:col-span-8">
            <div className="divide-y divide-black/10 border-y border-black/10">
              {vertical.faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[15px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                    <span className="max-w-2xl">{faq.q}</span>
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-none border border-black/20 text-ink/50 transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-5 text-[13px] leading-relaxed text-haze">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Related practices"
          title="Often paired with this work."
          action={{ label: 'All capabilities', href: '/what-we-do' }}
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item, index) => (
            <Reveal key={item.id} delay={index * 60}>
              <Link
                to={`/what-we-do/${item.id}`}
                className="group flex h-full items-center gap-4 rounded-none border border-black/10 bg-paper px-5 py-5 transition-colors hover:border-black/20 hover:bg-[#f3ecfb]"
              >
                <span className="font-mono text-[10px] text-ink/30">{item.number}</span>
                <span className="flex-1 text-[13.5px] text-ink/70 transition-colors group-hover:text-ink">
                  {item.name}
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-black/10 bg-[#f7f7f8] py-20 md:py-24">
        <div className="shell">
          <SectionHead
            eyebrow="Related case studies"
            title="See this practice in action."
            action={{ label: 'All case studies', href: '/case-studies' }}
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {relatedStudies.map((study, index) => (
              <Reveal key={study.id} delay={index * 60}>
                <CaseStudyCard study={study} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-24">
        <SectionHead
          eyebrow="Related insights"
          title="Perspectives from the practice."
          action={{ label: 'All insights', href: '/insights' }}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {relatedInsights.map((article, index) => (
            <Reveal key={article.id} delay={(index % 3) * 60}>
              <InsightCard
                article={article}
                category={findInsightCategory(article.category)}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <CTA
        title="Bring us the outcome. We will assemble the right team."
        body={`Talk to our ${vertical.name} practice about the measure you need to move. A short conversation is usually enough to find the first useful move.`}
        primary={{ label: 'Talk to this practice', href: `/contact?topic=${encodeURIComponent(vertical.name)}` }}
        secondary={{ label: 'See the work', href: '/case-studies' }}
        className="pb-20 md:pb-28"
      />
    </>
  )
}
