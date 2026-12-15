import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import CTA from '../components/CTA'
import Icon from '../components/Icon'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import {
  careerFaqs,
  internships,
  learningPrograms,
  lifeAtConstellion,
  openings,
} from '../data/careers'
import { careerLinks, site } from '../data/site'

export default function Careers() {
  const featuredRoles = openings.slice(0, 3)
  const subLinks = careerLinks.filter((link) => link.href !== '/careers')

  return (
    <>
      <Seo
        title="Careers — Constellion"
        description="Build your career at Constellion. Explore open positions, paid internships, life at Constellion and learning opportunities across AI, data, engineering, cyber and advanced technologies."
        path="/careers"
      />

      <PageHero
        eyebrow="Careers"
        title={
          <>
            Do the best work
            <br />
            <span className="text-ink/40">of your career.</span>
          </>
        }
        lede="Join a team of engineers, designers, strategists and problem-solvers working on the technologies shaping how enterprises operate. Small teams, senior craft, real outcomes."
        breadcrumbs={[{ label: 'Careers' }]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Life at Constellion</p>
            <div className="mt-5 grid grid-cols-2 gap-5">
              <div>
                <p className="font-display text-[34px] leading-none tracking-[-0.05em] text-ink">
                  {String(openings.length).padStart(2, '0')}
                </p>
                <p className="mt-2 text-[11px] leading-snug text-ink/55">Open positions</p>
              </div>
              <div>
                <p className="font-display text-[34px] leading-none tracking-[-0.05em] text-ink">
                  {String(internships.length).padStart(2, '0')}
                </p>
                <p className="mt-2 text-[11px] leading-snug text-ink/55">Internship tracks</p>
              </div>
            </div>
            <p className="mt-5 border-t border-black/10 pt-4 text-[11.5px] leading-relaxed text-ink/45">
              Pune, Maharashtra. Hybrid by default, with deliberate time together.
            </p>
            <Link
              to="/careers/open-positions"
              className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-medium text-signal transition-colors hover:text-eclipse"
            >
              View open positions
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Why Constellion"
              title="Serious craft. Generous colleagues. Work that matters."
              lede={lifeAtConstellion.intro}
            />
            <Reveal delay={100} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/careers/open-positions" className="btn btn-primary group">
                Explore open roles
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </Link>
              <Link to="/careers/life-at-constellion" className="btn btn-ghost">
                Life at Constellion
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-3 sm:grid-cols-2">
              {subLinks.map((link, index) => (
                <Reveal key={link.href} delay={(index % 2) * 60}>
                  <Link
                    to={link.href}
                    className="group flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 transition-[border-color,transform,box-shadow] duration-400 hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_26px_60px_-46px_rgba(29,29,31,0.45)]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        strokeWidth={1.7}
                      />
                    </div>
                    <h3 className="mt-7 font-display text-[19px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                      {link.label}
                    </h3>
                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-haze">{link.note}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell">
          <SectionHead
            eyebrow="Open positions"
            title="Find your next role."
            lede="Current opportunities across our practices. Every role is based from our Pune office with hybrid or on-site working as stated."
            action={{ label: 'All open positions', href: '/careers/open-positions' }}
          />
          <div className="mt-10 grid gap-3 lg:grid-cols-3">
            {featuredRoles.map((role, index) => (
              <Reveal key={role.id} delay={index * 60}>
                <Link
                  to={`/careers/open-positions/${role.id}`}
                  className="group flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 transition-[border-color,transform,box-shadow] duration-400 hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_26px_60px_-46px_rgba(29,29,31,0.45)]"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45">
                      {role.team}
                    </span>
                    <span className="font-mono text-[10px] text-ink/30">{role.postedLabel}</span>
                  </div>
                  <h3 className="mt-5 font-display text-[21px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                    {role.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-[12.5px] leading-relaxed text-haze">
                    {role.summary}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-black/10 pt-5 text-[11px] text-ink/50">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3 w-3" strokeWidth={1.7} />
                      {role.location}
                    </span>
                    <span>{role.type}</span>
                    <span>{role.experience}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Teams"
          title="Where you could make an impact."
          lede="Our practices bring together deep specialists around shared client outcomes. Explore the teams hiring across our verticals."
          action={{ label: 'What we do', href: '/what-we-do' }}
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lifeAtConstellion.teams.map((team, index) => (
            <Reveal key={team.id} delay={(index % 3) * 50}>
              <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-display text-[19px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                  {team.name}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-haze">{team.body}</p>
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
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="Internships"
              title="Start your career with real work."
              lede="Paid six-month internships with a mentor, a structured learning plan and a real client project."
              action={{ label: 'Internship opportunities', href: '/careers/internships' }}
            />
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-3 sm:grid-cols-2">
              {internships.map((track, index) => (
                <Reveal key={track.id} delay={(index % 2) * 50}>
                  <Link
                    to="/careers/internships"
                    className="group flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 transition-colors hover:border-black/25"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45">
                        {track.duration}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                    </div>
                    <h3 className="mt-5 font-display text-[19px] font-bold uppercase leading-[1.1] text-ink">
                      {track.title}
                    </h3>
                    <p className="mt-2.5 text-[12.5px] leading-relaxed text-haze">{track.summary}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Learning & development"
          title="Growth is part of the job."
          lede="Structured learning, mentoring and protected time to explore — so your capability grows faster than the technology around you."
          action={{ label: 'Learning & development', href: '/careers/learning-development' }}
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {learningPrograms.map((program, index) => (
            <Reveal key={program.title} delay={index * 50}>
              <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-none border border-black/10 bg-night text-signal">
                  <Icon name={program.icon} className="h-[18px] w-[18px]" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 font-display text-[18px] font-bold uppercase leading-[1.1] text-ink">
                  {program.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-haze">{program.body}</p>
                <p className="mt-auto border-t border-black/10 pt-4 text-[10px] uppercase tracking-[0.12em] text-ink/40">
                  {program.format}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-dusk">Hiring process</p>
              <h2 className="mt-5 font-display text-[clamp(1.8rem,3.2vw,2.5rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                Clear, human and respectful of your time.
              </h2>
              <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-haze">
                We tell you what to expect at every stage and give feedback to everyone who
                interviews. Questions? Write to{' '}
                <a
                  href={`mailto:${site.careersEmail}`}
                  className="text-ink underline decoration-black/20 underline-offset-4"
                >
                  {site.careersEmail}
                </a>
                .
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ol className="divide-y divide-black/10 border-y border-black/10">
              {lifeAtConstellion.hiringSteps.map((step) => (
                <li key={step.number} className="grid gap-3 py-5 sm:grid-cols-12 sm:gap-6">
                  <span className="font-mono text-[10px] text-ink/35 sm:col-span-1">{step.number}</span>
                  <h3 className="font-display text-[18px] font-bold uppercase leading-[1.1] text-ink sm:col-span-4">
                    {step.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-haze sm:col-span-7">{step.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
              {careerFaqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[14px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                    <span className="max-w-2xl">{faq.q}</span>
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-none border border-black/20 text-ink/50 transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-5 text-[13px] leading-relaxed text-haze">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Join us"
        title="Bring your craft to problems that matter."
        body="Explore open roles or send us a speculative application. If there is a fit, our talent team will be in touch."
        primary={{ label: 'View open positions', href: '/careers/open-positions' }}
        secondary={{ label: 'Internship opportunities', href: '/careers/internships' }}
        className="py-20 md:py-28"
      />
    </>
  )
}
