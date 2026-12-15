import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import CTA from '../components/CTA'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import { openings } from '../data/careers'
import { site } from '../data/site'

export default function OpenPositions() {
  const [params] = useSearchParams()
  const activeTeam = params.get('team') || 'all'
  const teams = [...new Set(openings.map((role) => role.team))]
  const filtered =
    activeTeam === 'all' ? openings : openings.filter((role) => role.team === activeTeam)

  return (
    <>
      <Seo
        title="Open positions — Careers | Constellion"
        description="Explore current career opportunities at Constellion across AI, data, cloud, software engineering, cybersecurity, advanced engineering and technology distribution."
        path="/careers/open-positions"
      />

      <PageHero
        eyebrow="Careers · Open positions"
        title={
          <>
            Find your next role.
            <br />
            <span className="text-ink/40">Do work that matters.</span>
          </>
        }
        lede="Current opportunities across our practices from our Pune office. Every role is reviewed by a person, and every candidate who interviews receives feedback."
        breadcrumbs={[
          { label: 'Careers', href: '/careers' },
          { label: 'Open positions' },
        ]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Current openings</p>
            <p className="mt-4 font-display text-[46px] leading-none tracking-[-0.05em] text-ink">
              {String(openings.length).padStart(2, '0')}
            </p>
            <p className="mt-2 text-[12px] text-ink/55">
              Roles across {teams.length} teams from our Pune office
            </p>
            <p className="mt-5 border-t border-black/10 pt-4 text-[11.5px] leading-relaxed text-ink/45">
              Not seeing the right role? Send a speculative CV to{' '}
              <a
                href={`mailto:${site.careersEmail}`}
                className="text-ink/70 underline decoration-black/20 underline-offset-2 hover:text-ink"
              >
                {site.careersEmail}
              </a>
              .
            </p>
          </div>
        }
      />

      <section className="border-b border-black/10 bg-[#f7f7f8]">
        <div className="shell flex flex-wrap items-center gap-x-6 gap-y-3 py-5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
            Filter by team
          </span>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/careers/open-positions"
              aria-current={activeTeam === 'all' ? 'true' : undefined}
              className={`rounded-none border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                activeTeam === 'all'
                  ? 'border-signal bg-signal text-white'
                  : 'border-black/10 bg-paper text-ink/60 hover:border-black/30 hover:text-ink'
              }`}
            >
              All roles
            </Link>
            {teams.map((team) => (
              <Link
                key={team}
                to={`/careers/open-positions?team=${encodeURIComponent(team)}`}
                aria-current={activeTeam === team ? 'true' : undefined}
                className={`rounded-none border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  activeTeam === team
                    ? 'border-signal bg-signal text-white'
                    : 'border-black/10 bg-paper text-ink/60 hover:border-black/30 hover:text-ink'
                }`}
              >
                {team}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 md:py-24">
        <SectionHead
          eyebrow="Open roles"
          title={activeTeam === 'all' ? 'All current opportunities.' : activeTeam}
          lede={
            activeTeam === 'all'
              ? 'Roles are based in Pune with hybrid or on-site working as stated in each description.'
              : 'Showing roles in this team. Clear the filter to see all opportunities.'
          }
        />

        {filtered.length === 0 ? (
          <p className="mt-10 text-[14px] text-haze">
            No open roles in this team right now. <Link to="/careers/open-positions" className="underline">View all roles</Link>.
          </p>
        ) : (
          <div className="mt-10 flex flex-col gap-3">
            {filtered.map((role, index) => (
              <Reveal key={role.id} delay={index * 40}>
                <Link
                  to={`/careers/open-positions/${role.id}`}
                  className="group grid gap-5 rounded-none border border-black/10 bg-paper p-6 transition-[border-color,box-shadow] duration-400 hover:border-black/25 hover:shadow-[0_26px_60px_-50px_rgba(29,29,31,0.45)] md:grid-cols-12 md:items-center md:gap-8 md:p-7"
                >
                  <div className="md:col-span-7">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45">
                      {role.team}
                    </p>
                    <h3 className="mt-2 font-display text-[clamp(1.35rem,2.2vw,1.75rem)] font-bold uppercase leading-[1.05] tracking-[-0.015em] text-ink">
                      {role.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-haze">
                      {role.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11.5px] text-ink/55 md:col-span-4 md:flex-col md:items-start md:gap-2">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" strokeWidth={1.7} />
                      {role.location}
                    </span>
                    <span>{role.type}</span>
                    <span>{role.experience}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 md:col-span-1 md:justify-end">
                    <span className="flex h-10 w-10 items-center justify-center rounded-none border border-black/10 bg-night text-ink/60 transition-[background-color,color] duration-300 group-hover:bg-signal group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal className="mt-12 grid gap-6 rounded-none border border-black/10 bg-night p-7 md:grid-cols-2 md:items-center md:p-9">
          <div>
            <p className="eyebrow text-ink/35">Speculative applications</p>
            <h3 className="mt-4 font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-extrabold uppercase leading-[1.04] tracking-[-0.02em] text-ink">
              Do not see your role? Tell us what you do best.
            </h3>
            <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-haze">
              We regularly review speculative applications for engineering, data, design, cyber
              and go-to-market roles. Send your CV and a short note to our talent team.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <a href={`mailto:${site.careersEmail}`} className="btn btn-primary">
              Email your CV
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link to="/careers/internships" className="btn btn-ghost">
              Internships
            </Link>
          </div>
        </Reveal>
      </section>

      <CTA
        eyebrow="Careers"
        title="A clearer view of life at Constellion."
        body="Read about our values, benefits, teams and the way we hire before you apply."
        primary={{ label: 'Life at Constellion', href: '/careers/life-at-constellion' }}
        secondary={{ label: 'Careers overview', href: '/careers' }}
        className="pb-20 md:pb-28"
      />
    </>
  )
}
