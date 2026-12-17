import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getTone } from '../lib/tones'
import BauhausArt from './vector/BauhausArt'

const hash = (value) => [...value].reduce((total, char) => total + char.charCodeAt(0), 0)

export default function CaseStudyCard({ study, className = '' }) {
  const tone = getTone(study.tone)
  const variant = hash(study.id)

  return (
    <Link
      to={`/case-studies/${study.id}`}
      className={`surface-card group flex h-full flex-col overflow-hidden bg-paper ${className}`}
    >
      <div className={`card-art card-art--dark relative overflow-hidden px-7 py-9 ${tone.soft}`}>
        <BauhausArt
          variant={variant}
          className="pointer-events-none absolute inset-y-0 right-0 w-[70%] text-white/35 [mask-image:linear-gradient(90deg,transparent,black_42%)]"
        />
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4">
            <p className={`text-[10px] font-bold uppercase tracking-[0.18em] ${tone.text}`}>
              {study.industry}
            </p>
            <ChevronRight
              className={`h-4 w-4 ${tone.text} transition-transform duration-300 group-hover:translate-x-1`}
              strokeWidth={2.4}
            />
          </div>
          <p className="mt-6 font-display font-black leading-none tracking-[-0.04em] text-white" style={{ fontSize: 'clamp(2.6rem, 5vw, 3.6rem)' }}>
            {study.metric}
          </p>
          <p className="mt-3 text-[11.5px] leading-snug text-white/75">{study.metricLabel}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink">
          {study.title}
        </h3>
        <p className="mt-4 line-clamp-3 text-[13.5px] leading-relaxed text-haze">
          {study.summary}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-black/[0.06] bg-[#f4f7fb] px-3 py-1.5 text-[10.5px] text-ink/65"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
