import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getTone } from '../lib/tones'
import HalftoneArt from './vector/HalftoneArt'

const seedOf = (value = '') =>
  [...value].reduce((total, char) => total + char.charCodeAt(0), 0)

export function FeaturedInsightCard({ article, category, className = '' }) {
  const tone = getTone(category?.tone)

  return (
    <Link
      to={`/insights/article/${article.id}`}
      className={`group relative isolate flex h-full min-h-[380px] flex-col overflow-hidden border border-transparent p-7 transition-[transform,filter] duration-500 hover:-translate-y-1 hover:brightness-110 md:p-9 ${tone.soft} ${className}`}
    >
      <HalftoneArt
        seed={seedOf(article.id)}
        className="pointer-events-none absolute -bottom-12 -right-12 -z-10 h-[300px] w-[300px] text-white/30 transition-transform duration-700 group-hover:scale-105"
      />

      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between gap-4">
          <span
            className={`text-[10px] font-bold uppercase tracking-[0.18em] ${tone.text}`}
          >
            {category?.name}
          </span>
          <span className="font-mono text-[10px] tracking-[0.1em] text-white/60">
            {article.dateLabel}
          </span>
        </div>

        <h3
          className="mt-8 max-w-xl font-display font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-white"
          style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.6rem)' }}
        >
          {article.title}
        </h3>
        <p className="mt-5 max-w-lg text-[13.5px] leading-relaxed text-white/80">{article.excerpt}</p>

        <div className="mt-auto flex items-center justify-between gap-4 pt-8">
          <span className="text-[11.5px] text-white/65">
            {article.author} · {article.readTime}
          </span>
          <span className="flex h-10 w-10 items-center justify-center bg-white text-black transition-[background-color,color,transform] duration-300 group-hover:bg-black group-hover:text-white">
            <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
          </span>
        </div>
      </div>
    </Link>
  )
}

export function InsightCard({ article, category, className = '' }) {
  const tone = getTone(category?.tone)

  return (
    <Link
      to={`/insights/article/${article.id}`}
      className={`group relative isolate flex h-full flex-col justify-between overflow-hidden border border-black/10 bg-paper p-6 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-black/25 hover:bg-[#f7f7f8] ${className}`}
    >
      <HalftoneArt
        seed={seedOf(article.id) + 3}
        className="pointer-events-none absolute -bottom-6 -right-6 -z-10 h-32 w-32 text-ink/[0.12] transition-colors duration-500 group-hover:text-ink/20"
      />

      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className={`h-1.5 w-1.5 ${tone.dot}`} />
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
            {category?.name}
          </span>
          <span className="text-[10px] text-ink/35">{article.dateLabel}</span>
        </div>
        <h3 className="mt-4 font-display text-[20px] font-bold uppercase leading-[1.16] tracking-[-0.015em] text-ink">
          {article.title}
        </h3>
        <p className="mt-3 line-clamp-2 text-[12.5px] leading-relaxed text-ink/55">
          {article.excerpt}
        </p>
      </div>

      <div className="relative mt-6 flex items-center justify-between text-[11px] text-ink/45">
        <span>{article.readTime}</span>
        <span className="inline-flex items-center gap-1 text-ink/70 transition-colors group-hover:text-signal">
          Read
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
