import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Icon from '../Icon'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import TopoArt from '../vector/TopoArt'
import { industries } from '../../data/industries'
import { slugify } from '../../lib/content'

export default function Sectors() {
  return (
    <section
      id="sectors"
      className="section-wash relative isolate overflow-hidden py-24 text-ink md:py-32"
    >
      <div
        aria-hidden="true"
        className="section-glow pointer-events-none absolute -left-32 top-0 h-[520px] w-[520px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden text-signal/[0.035]"
      >
        <TopoArt
          seed={2}
          rings={8}
          className="absolute -left-28 bottom-[-8%] h-[480px] w-[660px]"
        />
        <TopoArt
          seed={6}
          rings={8}
          className="absolute -right-32 top-[-10%] h-[540px] w-[720px]"
        />
      </div>

      <div className="shell relative">
        <SectionHead
          eyebrow="Sectors we serve"
          title={
            <>
              Deep in the sectors
              <br />
              <span className="text-ink/35">that carry real weight.</span>
            </>
          }
          lede="Regulated, industrial and customer-facing industries where change is difficult, downtime is expensive and the details matter."
          action={{ label: 'Discuss your sector', href: '/contact' }}
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {industries.map((industry, index) => (
            <Link
              key={industry.name}
              to={`/sectors-we-serve#${slugify(industry.name)}`}
              className="surface-card sector-card group relative isolate flex min-h-[240px] flex-col overflow-hidden bg-white p-5 hover:bg-[#10233c]"
            >
              <TopoArt
                seed={index + 1}
                rings={5}
                className="pointer-events-none absolute -right-10 -top-10 -z-10 h-44 w-44 text-signal/[0.06] transition-colors duration-500 group-hover:text-white/[0.1]"
              />
              <div className="flex items-start justify-between gap-3">
                <Icon
                  name={industry.icon}
                  strokeWidth={1.2}
                  className="h-6 w-6 text-signal/80 transition-colors duration-400 group-hover:text-white"
                />
                <ChevronRight className="h-3.5 w-3.5 -translate-x-1 text-ink/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-white/80" />
              </div>
              <h3 className="mt-7 font-display text-[17px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink transition-colors group-hover:text-white">
                {industry.name}
              </h3>
              <p className="mt-2.5 text-[12.5px] leading-[1.6] text-haze transition-colors group-hover:text-white/85">
                {industry.focus}
              </p>
              <div className="mt-auto flex flex-wrap gap-x-2 gap-y-1 pt-5 text-[9px] uppercase tracking-[0.08em] text-ink/55 transition-colors group-hover:text-white/65">
                {industry.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col gap-6 border-t border-black/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-lg">
            <h3 className="text-xl font-semibold text-ink">What does progress look like in your industry?</h3>
            <p className="mt-2 text-sm leading-relaxed text-haze">Share your operational challenges, constraints and goals so we can discuss an approach that fits.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
          <Link to="/contact/sales-project-enquiries" className="btn btn-primary whitespace-normal text-center">
            Discuss your industry
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            to="/case-studies"
            className="btn btn-ghost whitespace-normal text-center"
          >
            See relevant work
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
