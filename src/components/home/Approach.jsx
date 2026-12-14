import { ArrowUpRight } from 'lucide-react'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { approach, industries } from '../../data/site'

export default function Approach() {
  return (
    <section id="approach" className="relative overflow-hidden bg-[#f5f5f7] text-ink">
      <div className="shell py-24 md:py-32 lg:py-36">
        <SectionHead
          index="03"
          eyebrow="How we deliver"
          title="From first principle to enterprise scale."
          lead={
            <p>
              One accountable team, from discovery to managed operations — with security, data and
              experience engineered in from day one.
            </p>
          }
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 lg:border-t lg:border-black/10">
          {approach.map((step, index) => (
            <Reveal
              key={step.number}
              delay={index * 80}
              className={`group relative border-t border-black/10 py-8 md:px-6 lg:border-t-0 lg:border-l lg:border-black/10 lg:py-9 lg:pl-8 ${
                index === 0 ? 'lg:border-l-0 lg:pl-0' : ''
              } ${index === 1 ? 'md:border-l-0' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.14em] text-dusk">
                  {step.number}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-black/15 transition-colors duration-300 group-hover:text-[#6d28d9]"
                  strokeWidth={1.5}
                />
              </div>

              <h3 className="mt-10 font-display text-[22px] font-medium tracking-[-0.02em] text-ink">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[250px] text-[13.5px] leading-relaxed text-haze">
                {step.body}
              </p>

              <div className="mt-8 h-px w-0 bg-[#6d28d9] transition-[width] duration-500 group-hover:w-10" />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16 border-t border-black/10 pt-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <p className="eyebrow shrink-0 text-dusk">Industry practices</p>
              <ul className="flex flex-wrap gap-x-7 gap-y-3">
                {industries.map((industry) => (
                  <li
                    key={industry.name}
                    className="inline-flex items-center gap-2 text-[13.5px] text-ink/65"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#6d28d9]/60" />
                    {industry.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
