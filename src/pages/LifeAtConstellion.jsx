import { Link } from 'react-router-dom'
import { ArrowUpRight, Quote } from 'lucide-react'
import CTA from '../components/CTA'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import { lifeAtConstellion } from '../data/careers'

export default function LifeAtConstellion() {
  return (
    <>
      <Seo
        title="Life at Constellion — Careers | Constellion"
        description="Discover life at Constellion: our values, culture, benefits, teams and the people who make our integrated practices work."
        path="/careers/life-at-constellion"
      />

      <PageHero
        eyebrow="Careers · Life at Constellion"
        title={
          <>
            Small teams.
            <br />
            <span className="text-ink/40">Big trust. Real craft.</span>
          </>
        }
        lede="Constellion is a company of engineers, designers, strategists and problem-solvers. We stay deliberately small, senior and embedded — and we give people the context and trust to do the best work of their careers."
        breadcrumbs={[
          { label: 'Careers', href: '/careers' },
          { label: 'Life at Constellion' },
        ]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Our culture in one line</p>
            <p className="mt-4 font-display text-[23px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
              Outcome over output. Craft over ceremony. One team, many places.
            </p>
            <Link
              to="/careers/open-positions"
              className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-signal transition-colors hover:text-eclipse"
            >
              See where you could fit
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-dusk">Our values</p>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                What we practise every day.
              </h2>
              <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-haze">
                Values only matter if they show up in decisions. These are the behaviours we
                recognise, reward and rely on when the work gets difficult.
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-3 sm:grid-cols-2">
              {lifeAtConstellion.values.map((value, index) => (
                <Reveal key={value.title} delay={(index % 2) * 50}>
                  <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                      <Icon name={value.icon} className="h-[18px] w-[18px]" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-5 font-display text-[18px] font-bold uppercase leading-[1.1] text-ink">
                      {value.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-haze">{value.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Benefits"
            title="Looked after, so you can do your best work."
            lede="Benefits are written for real life — learning, health, flexibility and time to recharge."
          />
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lifeAtConstellion.benefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={(index % 3) * 50}>
                <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 font-display text-[19px] font-bold uppercase leading-[1.1] text-ink">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-haze">{benefit.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="In their words"
          title="What our people say."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {lifeAtConstellion.quotes.map((quote, index) => (
            <Reveal key={quote.name} delay={index * 60}>
              <figure className="flex h-full flex-col rounded-none border border-black/10 bg-night p-7 md:p-9">
                <Quote className="h-6 w-6 text-signal/40" strokeWidth={1.5} />
                <blockquote className="mt-4 font-display text-[clamp(1.25rem,2.2vw,1.7rem)] font-medium leading-[1.28] tracking-[-0.025em] text-ink">
                  &ldquo;{quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-auto border-t border-black/10 pt-5">
                  <p className="text-[12.5px] font-semibold text-ink">{quote.name}</p>
                  <p className="mt-0.5 text-[11.5px] text-ink/45">{quote.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Our teams"
            title="Six communities of practice."
            lede="You will belong to a practice community with shared standards and mentoring, while working in small cross-functional pods close to client problems."
            action={{ label: 'Open positions', href: '/careers/open-positions' }}
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lifeAtConstellion.teams.map((team, index) => (
              <Reveal key={team.id} delay={(index % 3) * 50}>
                <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6">
                  <h3 className="font-display text-[19px] font-bold uppercase leading-[1.1] text-ink">
                    {team.name}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-haze">{team.body}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {team.verticals.map((vertical) => (
                      <span
                        key={vertical}
                        className="rounded-none border border-black/10 bg-[#f7f7f8] px-2.5 py-1 text-[10px] text-ink/50"
                      >
                        {vertical}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Next"
        title="Come and do the best work of your career."
        body="Explore our open positions or learn about our paid internships and learning programmes."
        primary={{ label: 'View open positions', href: '/careers/open-positions' }}
        secondary={{ label: 'Back to careers', href: '/careers' }}
        className="py-20 md:py-28"
      />
    </>
  )
}
