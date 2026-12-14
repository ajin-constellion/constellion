import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import TopicBar from '../TopicBar'
import { FeaturedInsightCard, InsightCard } from '../InsightCards'
import { insights, insightCategories } from '../../data/insights'

export default function Insights() {
  const featured = insights.find((article) => article.featured) ?? insights[0]
  const secondary = insights.filter((article) => article.id !== featured.id).slice(0, 2)
  const featuredCategory = insightCategories.find(
    (category) => category.id === featured.category,
  )

  return (
    <section id="insights" className="border-y border-black/10 bg-void">
      <TopicBar
        items={insightCategories.map((category) => ({
          id: category.id,
          label: category.name,
          href: `/insights?category=${category.id}`,
        }))}
      />

      <div className="shell py-20 md:py-24">
        <SectionHead
          eyebrow="Insights"
          title={
            <>
              What we are
              <br />
              <span className="text-ink/35">learning out loud.</span>
            </>
          }
          lede="Perspectives on technology, industry and engineering from the teams doing the work — written to be useful, not to fill a content calendar."
          action={{ label: 'All insights', href: '/insights' }}
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <FeaturedInsightCard article={featured} category={featuredCategory} />
          </Reveal>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {secondary.map((article, index) => {
              const category = insightCategories.find((item) => item.id === article.category)
              return (
                <Reveal key={article.id} delay={80 + index * 60} className="flex-1">
                  <InsightCard article={article} category={category} />
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal className="mt-8 flex flex-col gap-4 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] uppercase tracking-[0.14em] text-ink/35">
            Browse all {insightCategories.length} topics
          </p>
          <Link
            to="/insights"
            className="group inline-flex items-center gap-3 text-[12.5px] font-bold text-ink transition-colors hover:text-signal"
          >
            Visit the insights hub
            <span className="inline-flex h-8 w-8 items-center justify-center bg-signal text-white transition-colors group-hover:bg-eclipse">
              <ChevronRight className="h-4 w-4" strokeWidth={2.8} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
