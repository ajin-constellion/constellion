import Reveal from './Reveal'

export default function SectionHead({ index, eyebrow, title, lead, className = '' }) {
  return (
    <div className={`grid gap-8 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="lg:col-span-7">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="eyebrow text-dusk">{index}</span>
            <span className="h-px w-7 bg-black/15" />
            <span className="eyebrow text-dusk">{eyebrow}</span>
          </div>
        </Reveal>
        <Reveal delay={90}>
          <h2 className="mt-5 max-w-3xl text-balance font-display text-[clamp(2.15rem,4.4vw,3.9rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink">
            {title}
          </h2>
        </Reveal>
      </div>

      {lead ? (
        <div className="lg:col-span-5">
          <Reveal delay={160}>
            <div className="max-w-md text-[15px] leading-relaxed text-haze lg:ml-auto">
              {lead}
            </div>
          </Reveal>
        </div>
      ) : null}
    </div>
  )
}
