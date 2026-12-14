import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import Reveal from '../Reveal'
import { faqs } from '../../data/site'

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="bg-[#f5f5f7] text-ink">
      <div className="shell py-24 md:py-32 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="eyebrow text-dusk">07</span>
                <span className="h-px w-7 bg-black/15" />
                <span className="eyebrow text-dusk">FAQs</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-5 text-balance font-display text-[clamp(2.1rem,4vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink">
                Questions,
                <br />
                answered.
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-6 max-w-sm text-[14.5px] leading-relaxed text-haze">
                The essentials about how we work, what we cover and how an engagement begins. If
                yours isn&apos;t here, we&apos;d be glad to answer it directly.
              </p>
            </Reveal>

            <Reveal delay={210}>
              <a
                href="#contact"
                className="group mt-8 inline-flex items-center gap-2 text-[13px] font-medium text-ink transition-colors hover:text-[#6d28d9]"
              >
                Ask us something else
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-black/10">
              {faqs.map((faq, index) => {
                const isOpen = open === index
                return (
                  <Reveal key={faq.q} delay={index * 50}>
                    <div className="border-b border-black/10">
                      <h3>
                        <button
                          type="button"
                          id={`faq-trigger-${index}`}
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${index}`}
                          onClick={() => setOpen(isOpen ? null : index)}
                          className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                        >
                          <span className="pr-2 text-[15.5px] font-medium leading-snug text-ink">
                            {faq.q}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                              isOpen
                                ? 'border-[#6d28d9]/30 bg-[#6d28d9]/10 text-[#6d28d9]'
                                : 'border-black/15 text-ink/50 group-hover:border-black/30'
                            }`}
                          >
                            <Plus
                              className={`h-3.5 w-3.5 transition-transform duration-300 ${
                                isOpen ? 'rotate-45' : ''
                              }`}
                              strokeWidth={1.8}
                            />
                          </span>
                        </button>
                      </h3>

                      <div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${index}`}
                        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-2xl pb-6 pr-10 text-[13.5px] leading-relaxed text-haze">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
