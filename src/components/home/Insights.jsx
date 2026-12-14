import { ArrowUpRight } from 'lucide-react'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { insights } from '../../data/site'
import CardArt from './CardArt'
import { artThemes } from './artThemes'

export default function Insights() {
  return (
    <section id="insights" className="relative overflow-hidden bg-mist text-ink">
      <div className="shell py-24 md:py-32 lg:py-36">
        <SectionHead
          index="05"
          eyebrow="Insights"
          title="Perspectives on what's next."
          lead={
            <p>
              Research, points of view and practical guidance from our engineering and industry
              teams — written for the people making technology decisions.
            </p>
          }
        />

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {insights.map((insight, index) => {
            const theme = artThemes[insight.tone]

            return (
              <Reveal key={insight.id} delay={index * 80}>
                <article
                  className={`group relative flex aspect-[2/3] flex-col overflow-hidden rounded-[24px] border border-black/[0.08] transition-[border-color,box-shadow] duration-500 hover:border-black/15 hover:shadow-[0_24px_60px_-40px_rgba(29,29,31,0.35)] ${theme.surface}`}
                >
                  <div className="relative z-10 shrink-0 px-6 pb-7 pt-6 md:px-7 md:pt-7">
                    <p
                      className={`text-[10px] font-medium uppercase leading-none tracking-[0.18em] ${theme.eyebrow}`}
                    >
                      {insight.category}
                    </p>
                    <h3
                      className={`mt-5 text-balance font-display text-[clamp(1.2rem,1.55vw,1.5rem)] font-semibold leading-[1.16] tracking-[-0.022em] ${theme.title}`}
                    >
                      {insight.title}
                    </h3>
                  </div>

                  <div className="relative flex-1 overflow-hidden">
                    <CardArt tone={insight.tone} id={insight.id} />
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={100}>
          <div className="mt-12 flex flex-col gap-4 border-t border-black/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] text-dusk">
              New perspectives every month — subscribe in the footer.
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-[13px] font-medium text-ink transition-colors hover:text-[#6d28d9]"
            >
              Discuss these ideas with our team
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
