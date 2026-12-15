import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { openings } from '../../data/careers'
import { careerLinks, site } from '../../data/site'

export default function Careers() {
  const featured = openings.slice(0, 2)
  const links = careerLinks.filter((link) => link.href !== '/careers')

  return (
    <section id="careers" className="shell py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHead
            eyebrow="Careers"
            title={
              <>
                Do the best work
                <br />
                <span className="text-ink/35">of your career.</span>
              </>
            }
            lede="Join engineers, designers, strategists and problem-solvers working on the technologies shaping how enterprises operate. Small teams, senior craft, real outcomes."
          />
          <Reveal delay={100} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/careers/open-positions" className="btn btn-primary group">
              View open positions
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={2}
              />
            </Link>
            <Link to="/careers" className="btn btn-ghost">
              Explore careers
            </Link>
          </Reveal>

          <Reveal delay={160} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[11.5px] text-ink/45">
            <span>{openings.length} open roles</span>
            <span>Paid internships</span>
            <span>Pune · Hybrid working</span>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-2">
            {links.map((link, index) => (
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
                  <h3 className="mt-6 font-display text-[18px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                    {link.label}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-haze">{link.note}</p>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140} className="mt-4 rounded-none border border-black/10 bg-night p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                Featured openings
              </p>
              <Link
                to="/careers/open-positions"
                className="text-[11.5px] font-semibold text-ink/60 transition-colors hover:text-ink"
              >
                All roles
              </Link>
            </div>
            <div className="mt-4 divide-y divide-black/10 border-t border-black/10">
              {featured.map((role) => (
                <Link
                  key={role.id}
                  to={`/careers/open-positions/${role.id}`}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <p className="text-[13.5px] font-semibold text-ink transition-colors group-hover:text-signal">
                      {role.title}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink/45">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" strokeWidth={1.7} />
                        {role.location}
                      </span>
                      <span>{role.experience}</span>
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-none border border-black/10 bg-paper text-ink/50 transition-[background-color,color] duration-300 group-hover:bg-signal group-hover:text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-ink/45">
              Not seeing your role? Email{' '}
              <a
                href={`mailto:${site.careersEmail}`}
                className="text-ink/65 underline decoration-black/20 underline-offset-2 hover:text-ink"
              >
                {site.careersEmail}
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
