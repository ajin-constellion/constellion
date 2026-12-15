import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import JobApplicationForm from '../components/JobApplicationForm'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import NotFound from './NotFound'
import { openings } from '../data/careers'
import { findVertical } from '../lib/content'

export default function JobDetail() {
  const { id } = useParams()
  const role = openings.find((item) => item.id === id)

  if (!role) return <NotFound />

  const vertical = findVertical(role.verticalId)
  const related = openings.filter((item) => item.id !== role.id && item.team === role.team).slice(0, 3)
  const fallbackRelated = openings.filter((item) => item.id !== role.id).slice(0, 3)
  const relatedRoles = related.length ? related : fallbackRelated

  return (
    <>
      <Seo
        title={`${role.title} — Careers | Constellion`}
        description={role.summary}
        path={`/careers/open-positions/${role.id}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'JobPosting',
          title: role.title,
          description: role.summary,
          datePosted: role.posted,
          employmentType: role.type.toUpperCase(),
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressLocality: role.location.split('·')[0].trim(),
              addressRegion: 'Maharashtra',
              addressCountry: 'IN',
            },
          },
          hiringOrganization: {
            '@type': 'Organization',
            name: 'Constellion Technologies Pvt. Ltd.',
            sameAs: 'https://www.constellion.com',
          },
        }}
      />

      <PageHero
        eyebrow={`Careers · ${role.team}`}
        title={role.title}
        lede={role.summary}
        breadcrumbs={[
          { label: 'Careers', href: '/careers' },
          { label: 'Open positions', href: '/careers/open-positions' },
          { label: role.title },
        ]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Role at a glance</p>
            <dl className="mt-5 space-y-3 border-t border-black/10 pt-5 text-[12px]">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink/45">Team</dt>
                <dd className="text-right font-medium text-ink">{role.team}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink/45">Location</dt>
                <dd className="text-right font-medium text-ink">{role.location}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink/45">Type</dt>
                <dd className="text-right font-medium text-ink">{role.type}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink/45">Experience</dt>
                <dd className="text-right font-medium text-ink">{role.experience}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink/45">Posted</dt>
                <dd className="text-right font-medium text-ink">{role.postedLabel}</dd>
              </div>
            </dl>
            <a
              href="#apply"
              className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-medium text-signal transition-colors hover:text-eclipse"
            >
              Apply for this role
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-dusk">About the role</p>
              <h2 className="mt-5 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                What you will do.
              </h2>
              <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-haze">
                You will work in a small, senior team close to the problem — with direct access
                to client stakeholders and the people who design the architecture.
              </p>
              {vertical ? (
                <div className="mt-7 border-t border-black/10 pt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                    Practice
                  </p>
                  <Link
                    to={`/what-we-do/${vertical.id}`}
                    className="group mt-2 inline-flex items-center gap-2 text-[13px] font-medium text-ink transition-colors hover:text-signal"
                  >
                    {vertical.name}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : null}
              <div className="mt-7 border-t border-black/10 pt-5">
                <p className="flex items-center gap-2 text-[12px] text-ink/55">
                  <MapPin className="h-3.5 w-3.5 text-ink/35" strokeWidth={1.7} />
                  {role.location}
                </p>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow text-dusk">Responsibilities</p>
              <h2 className="mt-5 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                The work you will own.
              </h2>
              <ul className="mt-6 space-y-3 border-t border-black/10 pt-6">
                {role.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] leading-relaxed text-haze">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-signal" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={60} className="mt-12">
              <p className="eyebrow text-dusk">What we look for</p>
              <h2 className="mt-5 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
                Experience that will help you succeed.
              </h2>
              <ul className="mt-6 space-y-3 border-t border-black/10 pt-6">
                {role.requirements.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] leading-relaxed text-haze">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-signal" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-none border border-black/10 bg-[#f7f7f8] p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                  Nice to have
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {role.niceToHave.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-ink/65">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-signal/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={100} id="apply" className="mt-12 scroll-mt-28">
              <JobApplicationForm
                role={role.title}
                title={`Apply for ${role.title}`}
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-24">
        <div className="shell">
          <SectionHead
            eyebrow="More opportunities"
            title="Other roles you may like."
            action={{ label: 'All open positions', href: '/careers/open-positions' }}
          />
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {relatedRoles.map((item, index) => (
              <Reveal key={item.id} delay={index * 50}>
                <Link
                  to={`/careers/open-positions/${item.id}`}
                  className="group flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-black/25"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45">
                    {item.team}
                  </span>
                  <h3 className="mt-4 font-display text-[19px] font-bold uppercase leading-[1.1] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[11.5px] text-ink/50">{item.location}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[11.5px] font-semibold text-ink/65 transition-colors group-hover:text-signal">
                    View role
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
