import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import CTA from '../../components/CTA'
import PageHero from '../../components/PageHero'
import Reveal from '../../components/Reveal'
import SectionHead from '../../components/SectionHead'
import Seo from '../../components/Seo'
import { leadership } from '../../data/company'

export default function Leadership() {
  return (
    <>
      <Seo
        title="Leadership — Who we are | Constellion"
        description="Meet the Board of Directors of Constellion Technologies Pvt. Ltd. — Hima Rajan and Vishnu Vazheparambil Ravinathan."
        path="/who-we-are/leadership"
      />

      <PageHero
        eyebrow="Who we are · Leadership"
        title={
          <>
            Governed with clarity,
            <br />
            <span className="text-ink/40">accountable for outcomes.</span>
          </>
        }
        lede="Constellion Technologies Pvt. Ltd. is led by its Board of Directors, Hima Rajan and Vishnu Vazheparambil Ravinathan, who provide strategic oversight of the company’s practices, governance and growth."
        breadcrumbs={[
          { label: 'Who we are', href: '/who-we-are' },
          { label: 'Leadership' },
        ]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Board of directors</p>
            <p className="mt-4 font-display text-[23px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
              Hima Rajan · Vishnu Vazheparambil Ravinathan
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink/55">
              Registered office: Pune, Maharashtra. Incorporated on 9 September 2026.
            </p>
            <Link
              to="/careers"
              className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-signal transition-colors hover:text-eclipse"
            >
              Build your career here
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Board of directors"
          title="The people accountable for the company."
          lede="Profiles of the Directors of Constellion Technologies Pvt. Ltd., responsible for board governance and strategic oversight."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {leadership.map((leader, index) => (
            <Reveal key={leader.name} delay={(index % 2) * 60}>
              <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 md:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-none border border-black/10 bg-night font-display text-[20px] font-extrabold tracking-[-0.02em] text-ink"
                    >
                      {leader.initials}
                    </span>
                    <div>
                      <h3 className="font-display text-[21px] font-bold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
                        {leader.name}
                      </h3>
                      <p className="mt-1 text-[12.5px] font-medium text-signal">{leader.role}</p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-ink/45">
                        <MapPin className="h-3 w-3" strokeWidth={1.7} />
                        {leader.based}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className="mt-6 text-[13.5px] leading-[1.75] text-haze">{leader.bio}</p>

                <div className="mt-auto grid gap-2 border-t border-black/10 pt-5 text-[11.5px] sm:grid-cols-2">
                  <p className="text-ink/50">
                    <span className="mr-1.5 text-[10px] uppercase tracking-[0.12em] text-ink/35">
                      Focus
                    </span>
                    <br />
                    <span className="text-ink/65">{leader.focus}</span>
                  </p>
                  <p className="text-ink/50">
                    <span className="mr-1.5 text-[10px] uppercase tracking-[0.12em] text-ink/35">
                      Experience
                    </span>
                    <br />
                    <span className="text-ink/65">{leader.experience}</span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-black/10 bg-[#f7f7f8] py-20 md:py-24">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow text-dusk">Our people</p>
            <h2 className="mt-5 font-display text-[clamp(1.8rem,3.2vw,2.5rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-ink">
              Senior specialists who stay close to the work.
            </h2>
            <p className="mt-5 max-w-2xl text-[14px] leading-relaxed text-haze">
              Across our nine verticals, engineers, designers, data scientists and consultants
              share architecture standards, review each other’s work and learn together — with one
              standard of engineering from our Pune office.
            </p>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/careers/open-positions" className="btn btn-primary">
                View open positions
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/contact/partnerships" className="btn btn-ghost">
                Partner with us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Connect"
        title="Talk to the team behind your next programme."
        body="Tell us what you are trying to change. We will connect you with the right practice leader and a team who can deliver it."
        primary={{ label: 'Talk to our team', href: '/contact' }}
        secondary={{ label: 'About Constellion', href: '/who-we-are' }}
        className="py-20 md:py-28"
      />
    </>
  )
}
