import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { about, stats } from '../../data/site'

const stages = ['Strategy', 'Design', 'Engineering', 'Operations']

export default function About() {
  return (
    <section id="about" className="shell border-t border-black/10 py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHead
              eyebrow="Who we are"
              title={
                <>
                  Built for the whole problem,
                  <br />
                  <span className="text-ink/35">not just the brief.</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 max-w-md text-[14px] leading-relaxed text-ink/55">
              {about.paragraphs[0]}
            </p>
          </Reveal>
          <Reveal delay={160}>
            <Link
              to="/who-we-are"
              className="group mt-8 inline-flex items-center gap-3 text-[13px] font-bold text-ink transition-colors hover:text-signal"
            >
              More about us
              <span className="inline-flex h-8 w-8 items-center justify-center bg-signal text-white transition-colors group-hover:bg-eclipse">
                <ChevronRight className="h-4 w-4" strokeWidth={2.8} />
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={80}>
            <p className="max-w-2xl text-pretty text-[19px] font-medium leading-[1.5] tracking-[-0.01em] text-ink md:text-[22px]">
              {about.lede}
            </p>
            <p className="mt-5 max-w-2xl text-[14px] leading-relaxed text-ink/55">
              {about.paragraphs[1]}
            </p>
          </Reveal>

          <Reveal
            delay={140}
            className="mt-10 grid grid-cols-2 gap-px border border-black/10 bg-black/10 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="bg-paper px-4 py-6 md:px-5">
                <p className="font-display text-[34px] font-extrabold leading-none tracking-[-0.04em] text-ink">
                  {stat.value}
                </p>
                <p className="mt-3 text-[11.5px] font-semibold uppercase leading-snug tracking-[0.06em] text-ink/75">
                  {stat.label}
                </p>
                <p className="mt-1 text-[10.5px] leading-snug text-ink/45">{stat.note}</p>
              </div>
            ))}
          </Reveal>

          <Reveal
            delay={180}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-ink/45"
          >
            {stages.map((stage, index) => (
              <span key={stage} className="inline-flex items-center gap-2">
                {index > 0 ? <span className="h-1 w-1 bg-ink/20" /> : null}
                {stage}
              </span>
            ))}
            <Link
              to="/who-we-are#principles"
              className="ml-auto inline-flex items-center gap-1.5 text-ink/60 transition-colors hover:text-ink"
            >
              Our principles
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
