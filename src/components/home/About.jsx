import Reveal from '../Reveal'
import ScrollRevealText from '../ScrollRevealText'
import SectionHead from '../SectionHead'

const principles = ['Engineering-led delivery', 'Security by design', 'One accountable partner']

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-mist text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.1),transparent_70%)]"
      />

      <div className="shell relative py-24 md:py-32 lg:py-36">
        <SectionHead
          index="01"
          eyebrow="Who we are"
          title="An engineering company built for the enterprise."
          lead={
            <p>
              Constellion Technologies Private Limited partners with ambitious organisations to
              design, build and operate the technology their future depends on.
            </p>
          }
        />

        <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <ScrollRevealText
              className="max-w-4xl text-balance font-display text-[clamp(1.65rem,3.1vw,2.8rem)] font-medium leading-[1.16] tracking-[-0.03em] text-ink"
              text="We engineer intelligent, scalable and secure technology solutions that accelerate digital transformation, unlock new possibilities and shape the future of business."
              highlights={[
                'intelligent',
                'scalable',
                'secure',
                'accelerate',
                'transformation',
                'future',
              ]}
              highlightClassName="text-[#6d28d9]"
            />

            <Reveal delay={120}>
              <p className="mt-9 max-w-2xl text-[15px] leading-[1.75] text-haze">
                By bringing together software engineering, artificial intelligence, cloud, data and
                advanced engineering, we help organizations solve complex challenges, embrace
                innovation and build a competitive advantage in an increasingly digital world.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-12 grid max-w-2xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-3">
                {principles.map((principle) => (
                  <div
                    key={principle}
                    className="flex items-center gap-2.5 bg-mist px-5 py-4 text-[13px] font-medium text-ink/80"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#6d28d9]" />
                    {principle}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={150} className="lg:sticky lg:top-24">
              <aside className="rounded-[26px] border border-black/10 bg-white p-7 shadow-[0_30px_80px_-50px_rgba(11,11,20,0.35)] md:p-8">
                <p className="eyebrow text-dusk">Our promise</p>
                <p className="mt-5 font-display text-[21px] font-medium leading-[1.35] tracking-[-0.02em] text-ink">
                  Empowering enterprises to transform, innovate and thrive through advanced
                  technologies.
                </p>

                <div className="mt-8 space-y-3 border-t border-black/10 pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[12px] text-haze">Company</span>
                    <span className="text-right text-[12px] font-medium text-ink">
                      Constellion Technologies Pvt. Ltd.
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[12px] text-haze">Focus</span>
                    <span className="text-right text-[12px] font-medium text-ink">
                      Enterprise technology &amp; advanced engineering
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[12px] text-haze">Model</span>
                    <span className="text-right text-[12px] font-medium text-ink">
                      Strategy to scale, one partner
                    </span>
                  </div>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
