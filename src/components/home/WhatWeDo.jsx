import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import VerticalArt from '../vector/VerticalArt'
import { verticals } from '../../data/verticals'

export default function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      className="section-wash relative py-24 md:py-32"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-12">
            <SectionHead
              className="[&>div]:max-w-5xl [&_p]:max-w-3xl"
              titleStyle={{ fontSize: 'clamp(2.3rem, 5.8vw, 5.2rem)' }}
              eyebrow="What we do"
              title={
                <>
                  Nine verticals.
                  <br />
                  <span className="text-ink/35">One integrated partner.</span>
                </>
              }
              lede="Digital transformation, AI, product engineering, security, cloud, data and advanced engineering — designed to work as one team, not as a set of separate practices. Strategy, design, build and operate share one architecture, one delivery culture and one governance model, so context carries from the first workshop through to managed operations. That means fewer handoffs, clearer accountability and a single line of sight across the programme — you do not have to coordinate five vendors to solve one problem."
            />

            <Reveal delay={200} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/contact/sales-project-enquiries" className="btn btn-primary">
                Discuss your project
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/what-we-do"
                className="btn btn-ghost"
              >
                Explore all capabilities
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-[1120px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {verticals.map((vertical, index) => (
            <Reveal key={vertical.id} delay={(index % 3) * 70}>
              <Link
                to={`/what-we-do/${vertical.id}`}
                className="surface-card capability-card group relative flex h-full min-h-[460px] flex-col overflow-hidden bg-paper hover:bg-[#10233c]"
              >
                {/* 2D ink artwork — flips to white on the black card state */}
                <div className="card-art relative h-[205px] shrink-0 overflow-hidden border-b border-black/[0.06] bg-[#f1f7fd] transition-colors duration-500 group-hover:border-white/15 group-hover:bg-[#141c2b]">
                  <VerticalArt
                    id={vertical.id}
                    className="vector-art absolute inset-0 h-full w-full p-5 text-signal/90 transition-transform duration-700 group-hover:scale-110 group-hover:text-white"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="max-w-[90%] font-display text-[22px] font-semibold leading-[1.15] tracking-[-0.025em] text-ink transition-colors group-hover:text-white">
                      {vertical.name}
                    </h3>
                    <span className="mt-1 font-mono text-[10.5px] tracking-[0.14em] text-ink/45 transition-colors group-hover:text-white/70">
                      {vertical.number}
                    </span>
                  </div>

                  <p className="mt-4 max-w-[95%] text-[13px] leading-[1.65] text-ink/60 transition-colors group-hover:text-white/90">
                    {vertical.short}
                  </p>

                  <span className="mt-auto flex items-center justify-between border-t border-black/[0.06] pt-5 transition-colors group-hover:border-white/20">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45 transition-colors group-hover:text-white/85">
                      Explore
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-signal/10 text-signal transition-colors duration-300 group-hover:bg-white group-hover:text-black">
                      <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="surface-panel mt-10 flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-xl">
            <h3 className="text-xl font-semibold text-ink">Not sure which service fits?</h3>
            <p className="mt-2 text-sm leading-relaxed text-haze">Tell us your goal. We can help you identify the capabilities and next steps your project needs.</p>
          </div>
          <Link to="/contact/sales-project-enquiries" className="btn btn-primary shrink-0 whitespace-normal text-center">
            Find the right solution
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
