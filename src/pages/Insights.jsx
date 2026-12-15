import { useParams, useSearchParams } from 'react-router-dom'
import CTA from '../components/CTA'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import NotFound from './NotFound'
import {
  FeaturedInsightCard,
  InsightCard,
} from '../components/InsightCards'
import { findInsightCategory } from '../lib/content'
import { insights, insightCategories } from '../data/insights'

export default function Insights() {
  const { category: routeCategory } = useParams()
  const [params] = useSearchParams()
  const active = routeCategory || params.get('category') || 'all'
  const activeCategory = findInsightCategory(active)

  if (active !== 'all' && !activeCategory) return <NotFound />

  const filtered =
    active === 'all' ? insights : insights.filter((article) => article.category === active)
  const featured = filtered.find((article) => article.featured) ?? filtered[0]
  const rest = filtered.filter((article) => article.id !== featured?.id)

  return (
    <>
      <Seo
        title={activeCategory ? `${activeCategory.name} — Insights | Constellion` : 'Insights — Constellion'}
        description={
          activeCategory?.description ??
          'Perspectives on technology, industry and engineering from the Constellion teams doing the work — AI, digital transformation, data, cloud, security and advanced engineering.'
        }
        path={activeCategory ? `/insights/${activeCategory.id}` : '/insights'}
      />

      <PageHero
        eyebrow="Insights"
        title={
          <>
            Perspectives on
            <br />
            <span className="text-ink/40">what's next.</span>
          </>
        }
        lede="Research, points of view and practical guidance from our engineering and industry teams — written for the people making technology decisions, not to fill a content calendar."
        breadcrumbs={
          activeCategory
            ? [{ label: 'Insights', href: '/insights' }, { label: activeCategory.name }]
            : [{ label: 'Insights' }]
        }
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">The insights hub</p>
            <div className="mt-5 grid grid-cols-3 gap-4">
              <div>
                <p className="font-display text-[30px] leading-none tracking-[-0.05em] text-ink">
                  {String(insights.length).padStart(2, '0')}
                </p>
                <p className="mt-2 text-[10.5px] leading-snug text-ink/55">Articles</p>
              </div>
              <div>
                <p className="font-display text-[30px] leading-none tracking-[-0.05em] text-ink">
                  {String(insightCategories.length).padStart(2, '0')}
                </p>
                <p className="mt-2 text-[10.5px] leading-snug text-ink/55">Categories</p>
              </div>
              <div>
                <p className="font-display text-[30px] leading-none tracking-[-0.05em] text-ink">
                  Monthly
                </p>
                <p className="mt-2 text-[10.5px] leading-snug text-ink/55">New perspectives</p>
              </div>
            </div>
            <p className="mt-5 border-t border-black/10 pt-4 text-[11.5px] leading-relaxed text-ink/45">
              Subscribe in the footer for the next edition.
            </p>
          </div>
        }
      />

      <section className="shell py-20 md:py-24">
        <SectionHead
          eyebrow="Browse"
          title={activeCategory ? activeCategory.name : 'The latest thinking.'}
          lede={
            activeCategory
              ? activeCategory.description
              : 'Use the categories to find the perspective closest to your problem.'
          }
        />

        {filtered.length === 0 ? (
          <p className="mt-12 text-[14px] text-haze">
            No articles in this category yet. Browse all insights instead.
          </p>
        ) : (
          <>
            <div className="mt-10 grid gap-4 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <FeaturedInsightCard
                  article={featured}
                  category={findInsightCategory(featured.category)}
                />
              </Reveal>

              <div className="grid gap-4 lg:col-span-5 sm:grid-cols-2 lg:grid-cols-1">
                {rest.slice(0, 2).map((article, index) => (
                  <Reveal key={article.id} delay={80 + index * 60} className="flex-1">
                    <InsightCard
                      article={article}
                      category={findInsightCategory(article.category)}
                    />
                  </Reveal>
                ))}
              </div>
            </div>

            {rest.length > 2 ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {rest.slice(2).map((article, index) => (
                  <Reveal key={article.id} delay={(index % 3) * 60}>
                    <InsightCard
                      article={article}
                      category={findInsightCategory(article.category)}
                    />
                  </Reveal>
                ))}
              </div>
            ) : null}
          </>
        )}
      </section>

      <CTA
        eyebrow="Go deeper"
        title="Discuss these ideas with the teams who wrote them."
        body="If a perspective raises a question about your own estate, a short conversation with the practice behind it is usually the fastest way forward."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'Explore what we do', href: '/what-we-do' }}
        className="pb-20 md:pb-28"
      />
    </>
  )
}
