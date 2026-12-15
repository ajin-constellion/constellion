import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import Icon from '../Icon'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { ecosystemGroups, partnerTracks } from '../../data/company'

export default function Partners() {
  return (
    <section id="partners" className="border-y border-black/10 bg-[#f7f7f8] py-24 md:py-32">
      <div className="shell">
        <SectionHead
          eyebrow="Partners & technology ecosystem"
          title={
            <>
              Better together.
              <br />
              <span className="text-ink/35">Built to scale with partners.</span>
            </>
          }
          lede="We work alongside technology vendors, system integrators, specialist firms and research partners — bringing integrated solutions to enterprise clients and helping great technology scale in new markets."
          action={{ label: 'Partners & alliances', href: '/who-we-are/partners' }}
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {partnerTracks.map((track, index) => (
            <Reveal key={track.title} delay={index * 50}>
              <Link
                to="/who-we-are/partners"
                className="group flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 transition-[border-color,transform,box-shadow] duration-400 hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_26px_60px_-46px_rgba(29,29,31,0.45)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                    <Icon name={track.icon} className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                    strokeWidth={1.7}
                  />
                </div>
                <h3 className="mt-6 font-display text-[18px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                  {track.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-haze">{track.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={100}
          className="mt-8 flex flex-col gap-6 rounded-none border border-black/10 bg-paper p-6 md:p-8"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
              Platforms we build on
            </p>
            <Link
              to="/contact/partnerships"
              className="group inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:text-signal"
            >
              Become a partner
              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystemGroups.map((group) => (
              <div key={group.label}>
                <p className="text-[11px] font-medium text-ink/50">{group.label}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.items.slice(0, 5).map((item) => (
                    <span
                      key={item}
                      className="rounded-none border border-black/10 bg-[#f7f7f8] px-2.5 py-1 text-[10.5px] text-ink/60"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
