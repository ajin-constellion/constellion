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
      className="relative border-y border-black/10 bg-[#f7f7f8] py-24 md:py-32"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-12">
            <SectionHead
              className="[&>div]:max-w-none [&_p]:max-w-none"
              titleStyle={{ fontSize: 'clamp(2.9rem, 7.4vw, 6.6rem)' }}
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

            <Reveal delay={200}>
              <Link
                to="/what-we-do"
                className="group mt-8 inline-flex items-center gap-3 text-[13px] font-bold text-ink transition-colors hover:text-ink/70"
              >
                Explore all capabilities
                <span className="inline-flex h-8 w-8 items-center justify-center bg-signal text-white transition-colors group-hover:bg-eclipse">
                  <ChevronRight className="h-4 w-4" strokeWidth={2.8} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-px border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-3">
          {verticals.map((vertical, index) => (
            <Reveal key={vertical.id} delay={(index % 3) * 70}>
              <Link
                to={`/what-we-do/${vertical.id}`}
                className="group relative flex h-full min-h-[330px] flex-col bg-paper transition-colors duration-500 hover:bg-ink"
              >
                {/* 2D ink artwork — flips to white on the black card state */}
                <div className="relative h-[138px] shrink-0 overflow-hidden border-b border-black/10 bg-[#fbfbfc] transition-colors duration-500 group-hover:border-white/15 group-hover:bg-[#141417]">
                  <VerticalArt
                    id={vertical.id}
                    className="vector-art absolute inset-0 h-full w-full p-2.5 text-ink/90 group-hover:text-white"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="max-w-[90%] font-display text-[21px] font-bold uppercase leading-[1.1] tracking-[-0.015em] text-ink transition-colors group-hover:text-white">
                      {vertical.name}
                    </h3>
                    <span className="mt-1 font-mono text-[10.5px] tracking-[0.14em] text-ink/45 transition-colors group-hover:text-white/70">
                      {vertical.number}
                    </span>
                  </div>

                  <p className="mt-3 max-w-[95%] text-[12.5px] leading-[1.6] text-ink/55 transition-colors group-hover:text-white/90">
                    {vertical.short}
                  </p>

                  <span className="mt-auto flex items-center justify-between pt-7">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45 transition-colors group-hover:text-white/85">
                      Explore
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center bg-signal text-white transition-colors duration-300 group-hover:bg-white group-hover:text-black">
                      <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
