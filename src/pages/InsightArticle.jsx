import { Link, useParams } from 'react-router-dom'
import { CalendarDays, Clock3, UserRound } from 'lucide-react'
import CTA from '../components/CTA'
import { InsightCard } from '../components/InsightCards'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import NotFound from './NotFound'
import { findInsight, findInsightCategory } from '../lib/content'
import { getTone } from '../lib/tones'
import { insights } from '../data/insights'
import { site } from '../data/site'

export default function InsightArticle() {
  const { id } = useParams()
  const article = findInsight(id)

  if (!article) return <NotFound />

  const category = findInsightCategory(article.category)
  const tone = getTone(category?.tone ?? article.tone)
  const related = [
    ...insights.filter((item) => item.id !== article.id && item.category === article.category),
    ...insights.filter((item) => item.id !== article.id && item.category !== article.category),
  ].slice(0, 3)

  return (
    <>
      <Seo
        title={`${article.title} — Insights | Constellion`}
        description={article.excerpt}
        path={`/insights/article/${article.id}`}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          author: { '@type': 'Organization', name: article.author },
          publisher: {
            '@type': 'Organization',
            name: site.legalName,
            logo: { '@type': 'ImageObject', url: `${site.url}/icon-512.png` },
          },
          mainEntityOfPage: `${site.url}/insights/article/${article.id}`,
        }}
      />

      <PageHero
        eyebrow={category?.name ?? 'Insights'}
        title={article.title}
        lede={article.excerpt}
        breadcrumbs={[
          { label: 'Insights', href: '/insights' },
          ...(category
            ? [{ label: category.name, href: `/insights/${category.id}` }]
            : []),
          { label: article.title },
        ]}
        aside={
          <div className={`rounded-none border p-6 ${tone.soft} ${tone.border}`}>
            <p className="eyebrow text-white/60">In this article</p>
            <div className="mt-5 space-y-3 border-t border-white/20 pt-5 text-[12px] text-white/75">
              <p className="flex items-center gap-2.5">
                <UserRound className="h-3.5 w-3.5 text-white/60" strokeWidth={1.6} />
                {article.author}
              </p>
              <p className="flex items-center gap-2.5">
                <CalendarDays className="h-3.5 w-3.5 text-white/60" strokeWidth={1.6} />
                {article.dateLabel}
              </p>
              <p className="flex items-center gap-2.5">
                <Clock3 className="h-3.5 w-3.5 text-white/60" strokeWidth={1.6} />
                {article.readTime}
              </p>
            </div>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="rounded-none border border-black/10 bg-[#f7f7f8] p-6">
                <p className="eyebrow text-ink/35">Key takeaways</p>
                <ul className="mt-4 space-y-3">
                  {article.takeaways.map((takeaway) => (
                    <li key={takeaway} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-ink/65">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-none bg-signal" />
                      {takeaway}
                    </li>
                  ))}
                </ul>
              </div>
              {category ? (
                <Link
                  to={`/insights/${category.id}`}
                  className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-medium text-ink/60 transition-colors hover:text-ink"
                >
                  More in {category.name}
                </Link>
              ) : null}
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center gap-2 text-[12.5px] font-medium text-ink/60 transition-colors hover:text-ink"
              >
                Discuss this with our team
              </Link>
            </div>
          </aside>

          <article className="lg:col-span-8">
            {article.body.map((section, index) => (
              <Reveal key={section.heading} delay={index * 40} className="mb-10 last:mb-0">
                <h2 className="font-display text-[clamp(1.45rem,2.6vw,2rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-ink">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="text-[15px] leading-[1.8] text-haze"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </article>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-24">
        <div className="shell">
          <SectionHead
            eyebrow="Continue reading"
            title="Related perspectives."
            action={{ label: 'All insights', href: '/insights' }}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.id} delay={(index % 3) * 60}>
                <InsightCard
                  article={item}
                  category={findInsightCategory(item.category)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        eyebrow="From reading to doing"
        title="Bring the question to the people doing the work."
        body="A practical conversation with the practice behind this article is usually faster than another deck."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'Explore what we do', href: '/what-we-do' }}
        className="py-20 md:py-28"
      />
    </>
  )
}
