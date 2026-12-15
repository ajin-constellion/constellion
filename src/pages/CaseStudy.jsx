import { Link, useParams } from 'react-router-dom'
import { Quote } from 'lucide-react'
import CaseStudyCard from '../components/CaseStudyCard'
import CTA from '../components/CTA'
import { InsightCard } from '../components/InsightCards'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import NotFound from './NotFound'
import { findCaseStudy, findInsightCategory, findVertical } from '../lib/content'
import { getTone } from '../lib/tones'
import { caseStudies } from '../data/caseStudies'
import { insights } from '../data/insights'

export default function CaseStudy() {
  const { id } = useParams()
  const study = findCaseStudy(id)

  if (!study) return <NotFound />

  const tone = getTone(study.tone)
  const related = [
    ...caseStudies.filter(
      (item) => item.id !== study.id && item.verticals.some((id) => study.verticals.includes(id)),
    ),
    ...caseStudies.filter(
      (item) => item.id !== study.id && !item.verticals.some((id) => study.verticals.includes(id)),
    ),
  ].slice(0, 2)
  const verticals = study.verticals.map(findVertical).filter(Boolean)
  const relatedInsights = insights.slice(0, 3)

  return (
    <>
      <Seo
        title={`${study.title} — Case study | Constellion`}
        description={study.summary}
        path={`/case-studies/${study.id}`}
        type="article"
      />

      <PageHero
        eyebrow={study.industry}
        title={study.title}
        lede={study.summary}
        breadcrumbs={[
          { label: 'Case studies', href: '/case-studies' },
          { label: study.title },
        ]}
        aside={
          <div className={`rounded-none border p-6 ${tone.soft} ${tone.border}`}>
            <p className="eyebrow text-white/60">The outcome</p>
            <p className="mt-5 font-display text-[62px] leading-none tracking-[-0.06em] text-white">
              {study.metric}
            </p>
            <p className="mt-2 text-[13px] text-white/75">{study.metricLabel}</p>
            <div className="mt-5 border-t border-white/20 pt-4">
              <p className="text-[11px] uppercase tracking-[0.14em] text-white/60">Client</p>
              <p className="mt-1.5 text-[13px] text-white/85">{study.client}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {study.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-none border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] text-white/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-dusk">At a glance</p>
              <dl className="mt-5 space-y-4 border-t border-black/10 pt-5">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-ink/35">Industry</dt>
                  <dd className="mt-1 text-[13px] text-ink/70">{study.industry}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-ink/35">Practices</dt>
                  <dd className="mt-2 space-y-1.5">
                    {verticals.map((vertical) => (
                      <Link
                        key={vertical.id}
                        to={`/what-we-do/${vertical.id}`}
                        className="block text-[13px] text-ink/70 transition-colors hover:text-signal"
                      >
                        {vertical.name}
                      </Link>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.12em] text-ink/35">
                    Technology
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {study.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-none border border-black/10 bg-[#f3ecfb] px-2.5 py-1 text-[10px] text-ink/50"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow text-dusk">The challenge</p>
              <h2 className="mt-5 font-display text-[clamp(1.8rem,3.2vw,2.5rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                What was at stake.
              </h2>
              <div className="mt-5 space-y-4">
                {study.challenge.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-[15px] leading-[1.75] text-haze"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={80} className="mt-12">
              <p className="eyebrow text-dusk">The approach</p>
              <h2 className="mt-5 font-display text-[clamp(1.8rem,3.2vw,2.5rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                How we changed it.
              </h2>
              <div className="mt-6 divide-y divide-black/10 border-y border-black/10">
                {study.approach.map((step, index) => (
                  <div key={step.title} className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                    <span className="font-mono text-[10px] text-ink/30 sm:col-span-1">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-[18px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink sm:col-span-4">
                      {step.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-haze sm:col-span-7">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120} className="mt-12">
              <p className="eyebrow text-dusk">The results</p>
              <div className="mt-5 grid gap-px overflow-hidden rounded-none border border-black/10 bg-black/10 sm:grid-cols-3">
                {study.results.map((result) => (
                  <div key={result.label} className="bg-night px-5 py-6">
                    <p className="font-display text-[36px] leading-none tracking-[-0.05em] text-ink">
                      {result.value}
                    </p>
                    <p className="mt-3 text-[11.5px] font-medium leading-snug text-ink/70">
                      {result.label}
                    </p>
                    <p className="mt-1.5 text-[10.5px] leading-snug text-ink/45">{result.note}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[10.5px] text-ink/35">
                Results are representative and vary by estate, scope and starting point.
              </p>
            </Reveal>

            {study.quote ? (
              <Reveal delay={160} className="mt-12 rounded-none border border-black/10 bg-[#f7f7f8] p-7 md:p-9">
                <Quote className="h-6 w-6 text-signal/40" strokeWidth={1.5} />
                <blockquote className="mt-4 font-display text-[clamp(1.3rem,2.4vw,1.9rem)] font-medium leading-[1.25] tracking-[-0.025em] text-ink">
                  &ldquo;{study.quote.text}&rdquo;
                </blockquote>
                <p className="mt-5 text-[12px] font-medium text-ink/70">{study.quote.name}</p>
                <p className="mt-0.5 text-[11.5px] text-ink/40">{study.quote.role}</p>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-24">
        <div className="shell">
          <SectionHead
            eyebrow="Related work"
            title="See it in another context."
            action={{ label: 'All case studies', href: '/case-studies' }}
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {related.map((item) => (
              <Reveal key={item.id}>
                <CaseStudyCard study={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-24">
        <SectionHead
          eyebrow="Related insights"
          title="Perspectives behind the work."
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
        title="Let's talk about the measure you need to move."
        body="A short conversation is enough to identify the first useful move and which verticals should be in the room."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'More case studies', href: '/case-studies' }}
        className="py-20 md:py-28"
      />
    </>
  )
}
