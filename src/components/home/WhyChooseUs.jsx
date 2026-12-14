import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { IsoArt, IsoScene } from '../vector/IsoArt'
import { reasons } from '../../data/site'

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="shell py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <SectionHead
                eyebrow="Why choose us"
                title={
                  <>
                    A partner for the
                    <br />
                    <span className="text-ink/35">hard parts.</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-ink/55">
                Enterprises do not need another supplier. They need a team that can hold strategy
                and delivery together, tell the truth about trade-offs and leave capability behind.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <Link
                to="/why-choose-us"
                className="group mt-8 inline-flex items-center gap-3 text-[13px] font-bold text-ink transition-colors hover:text-signal"
              >
                How we work
                <span className="inline-flex h-8 w-8 items-center justify-center bg-signal text-white transition-colors group-hover:bg-eclipse">
                  <ChevronRight className="h-4 w-4" strokeWidth={2.8} />
                </span>
              </Link>
            </Reveal>

            <Reveal delay={220} className="mt-12 w-full max-w-[280px] sm:max-w-[340px]">
              <IsoScene className="w-full text-ink" />
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="grid gap-x-10 gap-y-0 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <Reveal
                key={reason.title}
                delay={(index % 2) * 60}
                className="border-t border-black/10 py-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center border border-black/15 bg-white text-ink">
                    <IsoArt variant={index} className="h-9 w-9" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[19px] font-bold uppercase leading-[1.1] tracking-[-0.015em] text-ink">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[12.5px] leading-relaxed text-ink/55">{reason.body}</p>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45">
                  {reason.proof}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
