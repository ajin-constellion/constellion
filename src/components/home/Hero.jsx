import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Constellation from '../Constellation'
import { industries } from '../../data/site'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void"
    >
      {/* A single, soft brand wash — the light equivalent of the dark field. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(105,41,196,0.05),transparent_62%)]"
      />

      {/* The monogram, held behind the copy and faded at the edges. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-start justify-center pt-28 sm:items-center sm:pt-0"
      >
        <img
          src="/brand/constellion-ct-hero.svg"
          alt=""
          className="w-[155%] max-w-none shrink-0 -translate-y-[8%] opacity-70 [mask-image:radial-gradient(ellipse_at_50%_42%,black_0%,black_45%,rgba(0,0,0,0.55)_68%,transparent_86%)]"
        />
      </div>

      {/* Fade the artwork under the navigation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-void via-void/80 to-transparent"
      />

      {/* Keep the copy crisp over the artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(255,255,255,0.24)_0%,rgba(255,255,255,0.1)_38%,transparent_70%)]"
      />

      <Constellation className="opacity-60" />

      {/* Blend the field into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-void"
      />

      <div className="shell relative z-10 flex flex-1 flex-col justify-center pb-10 pt-32 md:pt-36">
        <div className="mx-auto w-full max-w-5xl">
          <h1 className="text-left font-display text-[clamp(3.15rem,8.8vw,8.4rem)] font-medium leading-[0.9] tracking-[-0.05em] text-ink">
            <span className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
              <span className="block">Engineering</span>
            </span>
            <span className="block overflow-hidden pb-2 text-right">
              <span className="inline-block">the</span>{' '}
              <span className="inline-block">Future</span>
              <span className="-ml-1 inline-block text-signal">.</span>
            </span>
          </h1>
        </div>

        <p className="mx-auto mt-7 max-w-2xl text-pretty text-center text-[15.5px] leading-relaxed text-haze md:text-[17px]">
          We help enterprises transform, innovate and thrive through intelligent, scalable and
          secure technology — bringing software, AI, cloud, data and advanced engineering together
          to turn ambition into competitive advantage.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#capabilities" className="btn btn-primary w-full sm:w-auto">
            Explore our capabilities
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          </a>
          <a href="#contact" className="btn btn-ghost w-full sm:w-auto">
            Talk to our team
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </a>
        </div>

        <ul className="mx-auto mt-16 grid w-full max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {industries.map((industry, index) => (
            <li
              key={industry.name}
              className={`flex min-h-[168px] flex-col border p-4 ${
                index === 1
                  ? 'border-[#e9dfcc] bg-[#faf6ee]'
                  : 'border-black/[0.08] bg-[#f7f7f9]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-[9.5px] font-medium uppercase leading-none tracking-[0.16em] text-muted">
                  Industry
                </p>
                <span className="font-mono text-[10px] tracking-[0.12em] text-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-4 font-display text-[16px] font-medium leading-[1.2] tracking-[-0.01em] text-ink">
                {industry.name}
              </h3>
              <p className="mt-2 text-[12px] leading-[1.55] text-muted">
                {industry.focus}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
