import {
  ArrowUpRight,
  Braces,
  BrainCircuit,
  CircuitBoard,
  Cloud,
  Database,
  Layers,
  Network,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { verticals } from '../../data/site'
import { requestEnquiry } from '../../lib/enquiry'

const icons = {
  software: Braces,
  ai: BrainCircuit,
  cloud: Cloud,
  data: Database,
  cyber: ShieldCheck,
  engineering: CircuitBoard,
  platforms: Layers,
  automation: Workflow,
  distribution: Network,
}

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative overflow-hidden border-t border-black/[0.07] bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.12),transparent_65%)] blur-2xl"
      />

      <div className="shell relative py-24 md:py-32 lg:py-36">
        <SectionHead
          index="02"
          eyebrow="What we do"
          title={
            <>
              Nine verticals.
              <br />
              <span className="text-ink/45">One integrated partner.</span>
            </>
          }
          lead={
            <p>
              From product engineering and applied AI to advanced engineering and technology
              distribution — each vertical stands on its own, and all nine work as one.
            </p>
          }
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {verticals.map((vertical, index) => {
            const Icon = icons[vertical.icon]
            return (
              <Reveal key={vertical.id} delay={(index % 3) * 70}>
                <a
                  id={`capability-${vertical.id}`}
                  href="#contact"
                  onClick={() => requestEnquiry(vertical.name)}
                  className="group relative flex h-full min-h-[248px] scroll-mt-28 flex-col overflow-hidden rounded-[22px] border border-black/[0.06] bg-[#f5f5f7] p-6 transition-[transform,border-color,background-color,box-shadow] duration-500 hover:-translate-y-0.5 hover:border-black/15 hover:bg-white hover:shadow-[0_22px_50px_-36px_rgba(29,29,31,0.45)] target:border-signal/50 md:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-signal/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="relative flex items-start justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white text-signal transition-colors duration-300 group-hover:border-signal/30 group-hover:text-signal">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-ink/45">
                      {vertical.number}
                    </span>
                  </div>

                  <h3 className="relative mt-7 font-display text-[19px] font-medium tracking-[-0.015em] text-ink">
                    {vertical.name}
                  </h3>
                  <p className="relative mt-2.5 text-[13.5px] leading-relaxed text-haze">
                    {vertical.short}
                  </p>

                  <div className="relative mt-auto flex items-center justify-between pt-7">
                    <span className="text-[11.5px] text-ink/45 transition-colors duration-300 group-hover:text-ink/60">
                      Discuss this capability
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-ink/50 transition-all duration-300 group-hover:border-black/25 group-hover:text-ink">
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </span>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-col gap-4 border-t border-black/10 pt-7 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-[13px] leading-relaxed text-haze">
              Need a combination of capabilities? Most of our most valuable work sits between
              verticals — and starts with a conversation.
            </p>
            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-2 text-[13px] text-ink transition-colors hover:text-signal"
            >
              Talk to our team
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
