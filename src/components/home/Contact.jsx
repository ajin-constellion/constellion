import { ChevronRight, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import ContactForm from '../ContactForm'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { contactRoutes, offices, site } from '../../data/site'

export default function Contact() {
  return (
    <section id="contact" className="shell border-t border-black/10 py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHead
            eyebrow="Contact us"
            title={
              <>
                Start with the problem.
                <br />
                <span className="text-ink/35">We will bring the team.</span>
              </>
            }
            lede="A conversation is usually enough to find a sensible first move. Tell us what you are trying to change and we will route you to the right practice."
          />

          <Reveal
            delay={100}
            className="mt-9 flex flex-col divide-y divide-black/10 border-y border-black/10"
          >
            {contactRoutes.map((route) => (
              <Link
                key={route.id}
                to={`/contact/${route.id}`}
                className="group flex items-start justify-between gap-4 py-4"
              >
                <div>
                  <p className="text-[13.5px] font-semibold text-ink">{route.label}</p>
                  <p className="mt-1 text-[11.5px] text-ink/50">{route.email}</p>
                </div>
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center bg-black/5 text-ink/55 transition-colors group-hover:bg-signal group-hover:text-white">
                  <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
                </span>
              </Link>
            ))}
          </Reveal>

          <Reveal delay={160} className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="eyebrow text-ink/35">Write or call</p>
              <div className="mt-4 space-y-2 text-[12.5px] text-ink/60">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 transition-colors hover:text-ink"
                >
                  <Mail className="h-3.5 w-3.5 text-ink/35" strokeWidth={1.6} />
                  {site.email}
                </a>
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2 transition-colors hover:text-ink"
                >
                  <Phone className="h-3.5 w-3.5 text-ink/35" strokeWidth={1.6} />
                  {site.phone}
                </a>
              </div>
            </div>
            <div>
              <p className="eyebrow text-ink/35">Offices</p>
              <div className="mt-4 space-y-1.5 text-[12.5px] text-ink/60">
                {offices.map((office) => (
                  <p key={office.city} className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-ink/35" strokeWidth={1.6} />
                    {office.city}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
