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
            <Reveal delay={160} className="mt-8 flex flex-col items-stretch gap-3 sm:items-start">
              <Link to="/contact/sales-project-enquiries" className="btn btn-primary">
                Talk to our team
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/why-choose-us"
                className="btn btn-ghost"
              >
                How we work
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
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
                className="reason-item border-t border-black/[0.08] py-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="icon-tile flex h-12 w-12 items-center justify-center text-signal">
                    <IsoArt variant={index} className="h-9 w-9" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-haze">{reason.body}</p>
                <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.12em] text-signal/80">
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
