import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import CTA from '../components/CTA'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import { lifeAtConstellion, learningPrograms } from '../data/careers'

const pathways = [
  {
    stage: 'Early career',
    title: 'Build a craft foundation',
    body: 'Structured onboarding, a practice buddy, core engineering standards and guided delivery experience across one or two verticals.',
  },
  {
    stage: 'Practitioner',
    title: 'Deepen and broaden',
    body: 'Take accountability for workstreams, specialise in a technical or domain area and start mentoring others in your community.',
  },
  {
    stage: 'Senior practitioner',
    title: 'Lead architecture and clients',
    body: 'Shape solutions, represent Constellion with senior client stakeholders and help set the standards others build on.',
  },
  {
    stage: 'Practice leader',
    title: 'Grow people and the business',
    body: 'Lead a practice or portfolio, develop people and propositions, and create the conditions for others to do the best work of their careers.',
  },
]

export default function LearningDevelopment() {
  return (
    <>
      <Seo
        title="Learning & development — Careers | Constellion"
        description="Learning and development at Constellion: craft curriculum, mentoring, certification support and protected time to explore emerging technology."
        path="/careers/learning-development"
      />

      <PageHero
        eyebrow="Careers · Learning & development"
        title={
          <>
            Learn deliberately.
            <br />
            <span className="text-ink/40">Grow continuously.</span>
          </>
        }
        lede="Technology moves quickly. We give our people structured learning, generous mentoring and protected time to explore — so their capability grows faster than the tools around them."
        breadcrumbs={[
          { label: 'Careers', href: '/careers' },
          { label: 'Learning & development' },
        ]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Our commitment</p>
            <p className="mt-4 font-display text-[23px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
              An annual learning budget, protected learning time and a mentor for every person.
            </p>
            <Link
              to="/careers/open-positions"
              className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-signal transition-colors hover:text-eclipse"
            >
              Explore open positions
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="How we learn"
          title="Four ways we invest in your growth."
          lede="Development is built into the working week, not left to the end of the year."
        />
        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {learningPrograms.map((program, index) => (
            <Reveal key={program.title} delay={(index % 2) * 60}>
              <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 md:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                  <Icon name={program.icon} className="h-[19px] w-[19px]" strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 font-display text-[21px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                  {program.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-haze">{program.body}</p>
                <p className="mt-auto border-t border-black/10 pt-5 text-[10.5px] uppercase tracking-[0.12em] text-ink/45">
                  {program.format}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-dusk">Career pathways</p>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                A pathway, not a ladder.
              </h2>
              <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-haze">
                People grow in different directions — deeper in craft, broader across practices or
                into leadership. Growth conversations happen twice a year and are owned by you.
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ol className="divide-y divide-black/10 border-y border-black/10">
              {pathways.map((pathway, index) => (
                <Reveal
                  key={pathway.stage}
                  delay={index * 50}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-[10px] text-ink/35 sm:col-span-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="sm:col-span-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                      {pathway.stage}
                    </p>
                    <h3 className="mt-1.5 font-display text-[18px] font-bold uppercase leading-[1.1] text-ink">
                      {pathway.title}
                    </h3>
                  </div>
                  <p className="text-[13px] leading-relaxed text-haze sm:col-span-7">{pathway.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Teams"
          title="Learn alongside strong practitioners."
          lede="Every team has a practice community that shares standards, reviews work and runs internal sessions."
          action={{ label: 'Life at Constellion', href: '/careers/life-at-constellion' }}
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lifeAtConstellion.teams.map((team, index) => (
            <Reveal key={team.id} delay={(index % 3) * 50}>
              <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6">
                <h3 className="font-display text-[18px] font-bold uppercase leading-[1.1] text-ink">
                  {team.name}
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-haze">{team.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA
        eyebrow="Next"
        title="Turn learning into your next chapter."
        body="Explore open positions, our paid internships or send a speculative application to our talent team."
        primary={{ label: 'View open positions', href: '/careers/open-positions' }}
        secondary={{ label: 'Internship opportunities', href: '/careers/internships' }}
        className="pb-20 md:pb-28"
      />
    </>
  )
}
