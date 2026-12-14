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
      className="relative isolate overflow-hidden border-y border-black/10 bg-[#f7f7f8] py-24 text-ink md:py-32"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-signal" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[520px] w-[520px] bg-[radial-gradient(circle,rgba(11,11,12,0.1),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden text-ink/[0.07]"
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

        <div className="mt-12 grid grid-cols-2 gap-px border border-black/10 bg-black/10 sm:grid-cols-3 lg:grid-cols-5">
          {industries.map((industry, index) => (
            <Link
              key={industry.name}
              to={`/sectors-we-serve#${slugify(industry.name)}`}
              className="group relative isolate flex min-h-[200px] flex-col bg-white p-5 transition-colors duration-400 hover:bg-signal"
            >
              <TopoArt
                seed={index + 1}
                rings={5}
                className="pointer-events-none absolute -right-10 -top-10 -z-10 h-44 w-44 text-ink/[0.09] transition-colors duration-500 group-hover:text-white/[0.14]"
              />
              <div className="flex items-start justify-between gap-3">
                <Icon
                  name={industry.icon}
                  strokeWidth={1.2}
                  className="h-6 w-6 text-ink/45 transition-colors duration-400 group-hover:text-white"
                />
                <ChevronRight className="h-3.5 w-3.5 -translate-x-1 text-ink/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-white/80" />
              </div>
              <h3 className="mt-7 font-display text-[15.5px] font-bold uppercase leading-[1.2] tracking-[-0.01em] text-ink transition-colors group-hover:text-white">
                {industry.name}
              </h3>
              <p className="mt-2.5 text-[11.5px] leading-[1.55] text-ink/50 transition-colors group-hover:text-white/90">
                {industry.focus}
              </p>
              <div className="mt-auto flex flex-wrap gap-x-2 gap-y-1 pt-5 text-[9.5px] uppercase tracking-[0.1em] text-ink/30 transition-colors group-hover:text-white/75">
                {industry.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-col gap-3 text-[12px] text-ink/50 md:flex-row md:items-center md:justify-between">
          <p>Not listed? Our verticals apply across most complex enterprise environments.</p>
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-1.5 font-semibold text-ink/70 transition-colors hover:text-ink"
          >
            See the work in context
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
