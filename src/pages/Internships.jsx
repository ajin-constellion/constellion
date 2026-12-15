import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import JobApplicationForm from '../components/JobApplicationForm'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import { internships, lifeAtConstellion } from '../data/careers'
import { site } from '../data/site'

const eligibility = [
  'Final-year undergraduate or postgraduate students, or recent graduates within 12 months.',
  'Available for a full-time six-month internship based in Pune (hybrid or on-site as stated).',
  'A portfolio, GitHub repository or project that shows how you think and build.',
  'Curious, collaborative and comfortable asking questions early.',
]

export default function Internships() {
  const roleOptions = internships.map((track) => `Internship — ${track.title}`)

  return (
    <>
      <Seo
        title="Internship opportunities — Careers | Constellion"
        description="Paid six-month internships at Constellion across AI & data science, software engineering, cloud & DevOps and advanced engineering. Real projects, mentoring and a structured learning plan."
        path="/careers/internships"
      />

      <PageHero
        eyebrow="Careers · Internship opportunities"
        title={
          <>
            Start your career
            <br />
            <span className="text-ink/40">with real work.</span>
          </>
        }
        lede="Our paid six-month internships give students and recent graduates a real client project, a practice mentor and a structured learning plan — not a watching brief."
        breadcrumbs={[
          { label: 'Careers', href: '/careers' },
          { label: 'Internship opportunities' },
        ]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">The programme</p>
            <div className="mt-5 grid grid-cols-2 gap-5">
              <div>
                <p className="font-display text-[34px] leading-none tracking-[-0.05em] text-ink">6</p>
                <p className="mt-2 text-[11px] leading-snug text-ink/55">Months, full-time</p>
              </div>
              <div>
                <p className="font-display text-[34px] leading-none tracking-[-0.05em] text-ink">04</p>
                <p className="mt-2 text-[11px] leading-snug text-ink/55">Practice tracks</p>
              </div>
            </div>
            <p className="mt-5 border-t border-black/10 pt-4 text-[11.5px] leading-relaxed text-ink/45">
              Paid · Mentor-led · Rolling intakes in Pune
            </p>
            <a
              href="#apply"
              className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-medium text-signal transition-colors hover:text-eclipse"
            >
              Apply for an internship
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <SectionHead
          eyebrow="Practice tracks"
          title="Choose where you want to grow."
          lede="Each track is designed around real delivery work, with a senior mentor, regular reviews and a clear set of skills you will build."
        />
        <div className="mt-12 grid gap-3 md:grid-cols-2">
          {internships.map((track, index) => (
            <Reveal key={track.id} delay={(index % 2) * 60}>
              <article className="flex h-full flex-col rounded-none border border-black/10 bg-paper p-6 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="rounded-none border border-black/10 bg-[#f7f7f8] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-ink/55">
                    {track.stipend}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[22px] font-bold uppercase leading-[1.08] tracking-[-0.015em] text-ink">
                  {track.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-haze">{track.summary}</p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11.5px] text-ink/50">
                  <span>{track.duration}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3 w-3" strokeWidth={1.7} />
                    {track.location}
                  </span>
                  <span>{track.start}</span>
                </div>
                <div className="mt-6 border-t border-black/10 pt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                    What you will work on
                  </p>
                  <ul className="mt-3 grid gap-2">
                    {track.focus.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-ink/65">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-signal" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-auto border-t border-black/10 pt-5 text-[11.5px] leading-relaxed text-ink/50">
                  {track.eligibility}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-black/10 bg-[#f7f7f8] py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="How it works"
              title="A structured start to your career."
              lede="Our internships are designed to give you real responsibility with the support to succeed."
            />
          </div>
          <div className="lg:col-span-8">
            <div className="divide-y divide-black/10 border-y border-black/10">
              {lifeAtConstellion.hiringSteps.map((step) => (
                <div key={step.number} className="grid gap-3 py-5 sm:grid-cols-12 sm:gap-6">
                  <span className="font-mono text-[10px] text-ink/35 sm:col-span-1">{step.number}</span>
                  <h3 className="font-display text-[18px] font-bold uppercase leading-[1.1] text-ink sm:col-span-4">
                    {step.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-haze sm:col-span-7">{step.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-none border border-black/10 bg-paper p-6 md:p-8">
              <p className="eyebrow text-ink/40">Who can apply</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink/65">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-signal" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-black/10 pt-5 text-[12px] leading-relaxed text-ink/50">
                Questions about the programme? Write to{' '}
                <a
                  href={`mailto:${site.internshipsEmail}`}
                  className="text-ink underline decoration-black/20 underline-offset-4"
                >
                  {site.internshipsEmail}
                </a>{' '}
                or explore{' '}
                <Link to="/careers/learning-development" className="text-ink underline decoration-black/20 underline-offset-4">
                  learning & development
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="apply" className="shell scroll-mt-28 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Apply"
              title="Apply for an internship."
              lede="Choose your preferred track, attach your CV and tell us about a project you are proud of. We review applications on a rolling basis."
            />
            <div className="mt-8 space-y-3 text-[12.5px] leading-relaxed text-ink/50">
              <p>Prefer email? Send your CV and portfolio to {site.internshipsEmail}.</p>
              <p>Applications are reviewed by practice mentors, not automated filters.</p>
            </div>
          </div>
          <Reveal delay={100} className="lg:col-span-7">
            <JobApplicationForm
              roles={roleOptions}
              title="Internship application"
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}
