import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import CTA from '../components/CTA'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import TopicBar from '../components/TopicBar'
import { crossProgrammes } from '../data/site'
import { verticals } from '../data/verticals'

const featured = verticals.slice(0, 2)

export default function WhatWeDo() {
  return (
    <>
      <Seo
        title="What we do — Nine business verticals | Constellion"
        description="Explore Constellion's nine verticals: digital transformation, AI transformation, software and product engineering, bespoke AI, cybersecurity, cloud, data, advanced engineering and technology distribution."
        path="/what-we-do"
      />

      <PageHero
        eyebrow="What we do"
        title={
          <>
            Nine verticals.
            <br />
            <span className="text-ink/40">One integrated partner.</span>
          </>
        }
        lede="Digital transformation, AI, product engineering, security, cloud, data and advanced engineering — designed to work as one team, not as a set of separate practices. Strategy, design, build and operate share one architecture, one delivery culture and one governance model, so context carries from the first workshop through to managed operations. That means fewer handoffs, clearer accountability and a single line of sight across the programme — you do not have to coordinate five vendors to solve one problem."
        breadcrumbs={[{ label: 'What we do' }]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Where most work starts</p>
            <div className="mt-4 space-y-0.5">
              {featured.map((vertical) => (
                <Link
                  key={vertical.id}
                  to={`/what-we-do/${vertical.id}`}
                  className="group flex items-center justify-between gap-4 rounded-none px-2 py-3 transition-colors hover:bg-black/[0.04]"
                >
                  <span className="text-[13.5px] text-ink/75 transition-colors group-hover:text-ink">
                    {vertical.name}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </Link>
              ))}
            </div>
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-signal transition-colors hover:text-eclipse"
            >
              Talk to the right practice
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <TopicBar
        label="Our practices"
        items={[
          ...verticals.slice(0, 6).map((vertical) => ({
            id: vertical.id,
            label: vertical.name,
            href: `/what-we-do/${vertical.id}`,
          })),
          { id: 'all', label: 'All nine', href: '/what-we-do', active: true },
        ]}
      />

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Our practices"
          title="Deep specialists, one delivery culture."
          lede="Each vertical has deep specialists and a shared obligation to the whole problem. Start with one practice, or bring a problem that needs several."
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {verticals.map((vertical, index) => (
            <Reveal key={vertical.id} delay={(index % 3) * 60}>
              <Link
                to={`/what-we-do/${vertical.id}`}
                className="group flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 transition-[background-color,border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-black/15 hover:bg-night hover:shadow-[0_28px_60px_-44px_rgba(29,29,31,0.5)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[10.5px] tracking-[0.14em] text-ink/35">
                    {vertical.number}
                  </span>
                  <Icon
                    name={vertical.icon}
                    strokeWidth={1.1}
                    className="h-7 w-7 text-ink/25 transition-colors duration-500 group-hover:text-signal"
                  />
                </div>

                <h3 className="mt-6 font-display text-[20px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                  {vertical.name}
                </h3>
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-signal/75">
                  {vertical.tagline}
                </p>
                <p className="mt-3 text-[12.5px] leading-[1.6] text-ink/55">{vertical.short}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {vertical.capabilities.slice(0, 3).map((capability) => (
                    <span
                      key={capability.title}
                      className="rounded-none border border-black/10 bg-black/10 px-2.5 py-1 text-[10px] text-ink/50"
                    >
                      {capability.title}
                    </span>
                  ))}
                </div>

                <span className="mt-auto flex items-center justify-between pt-7">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-ink/35 transition-colors group-hover:text-ink/55">
                    Explore practice
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-none border border-black/10 bg-paper text-ink/60 transition-[background-color,color,transform] duration-300 group-hover:bg-signal group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Cross-vertical programmes"
            title="When the problem needs more than one vertical."
            lede="These are common starting points where three or more practices assemble around a single outcome."
          />

          <div className="mt-10 grid gap-3 lg:grid-cols-3">
            {crossProgrammes.map((programme, index) => (
              <Reveal key={programme.title} delay={index * 60}>
                <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-7">
                  <span className="font-mono text-[10px] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-6 font-display text-[21px] font-bold uppercase leading-[1.08] tracking-[-0.01em] text-ink">
                    {programme.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-haze">{programme.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {programme.verticals.map((vertical) => (
                      <li
                        key={vertical}
                        className="rounded-none border border-black/10 bg-[#f3ecfb] px-2.5 py-1 text-[10px] text-ink/50"
                      >
                        {vertical}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/contact?topic=${encodeURIComponent(programme.title)}`}
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-[12.5px] font-medium text-ink/60 transition-colors hover:text-ink"
                  >
                    Discuss this programme
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Not sure where to start?"
        title="Bring us the outcome. We will assemble the right team."
        body="A short conversation is enough to identify the first useful move and which verticals should be in the room."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'See the work', href: '/case-studies' }}
        className="py-20 md:py-28"
      />
    </>
  )
}
