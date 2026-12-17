import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function SectionHead({
  eyebrow,
  title,
  lede,
  action,
  align = 'left',
  invert = false,
  className = '',
  titleStyle,
}) {
  const centered = align === 'center'

  return (
    <div
      className={`section-heading flex flex-col gap-8 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={`max-w-3xl ${centered ? 'mx-auto' : ''}`}>
        <Reveal>
          <p className={`eyebrow ${invert ? 'text-white/50' : 'text-dusk'}`}>{eyebrow}</p>
        </Reveal>
        <Reveal delay={80}>
          <h2
            className={`mt-6 text-balance font-display font-bold uppercase leading-[1.02] tracking-[-0.035em] ${
              invert ? 'text-white' : 'text-ink'
            }`}
            style={{ fontSize: 'clamp(2rem, 4.6vw, 3.8rem)', ...titleStyle }}
          >
            {title}
          </h2>
        </Reveal>
        {lede ? (
          <Reveal delay={150}>
            <p
              className={`mt-6 max-w-2xl text-pretty text-[14.5px] leading-relaxed md:text-[15.5px] ${
                centered ? 'mx-auto' : ''
              } ${invert ? 'text-white/70' : 'text-haze'}`}
            >
              {lede}
            </p>
          </Reveal>
        ) : null}
      </div>

      {action ? (
        <Reveal delay={200} className="shrink-0">
          <Link
            to={action.href}
            className={`group inline-flex items-center gap-3 text-[13px] font-bold transition-colors ${
              invert ? 'text-white' : 'text-ink/80 hover:text-ink'
            }`}
          >
            {action.label}
            <span className="inline-flex h-8 w-8 items-center justify-center bg-signal text-white transition-colors group-hover:bg-eclipse">
              <ChevronRight className="h-4 w-4" strokeWidth={2.8} />
            </span>
          </Link>
        </Reveal>
      ) : null}
    </div>
  )
}
