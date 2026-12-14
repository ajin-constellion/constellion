import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import { contactRoutes, offices, site } from '../data/site'

const nextSteps = [
  'A response from our team within one business day.',
  'A focused conversation with the right practice lead.',
  'A tailored point of view — no obligation.',
]

export default function Contact() {
  const { id } = useParams()
  const route = contactRoutes.find((item) => item.id === id)

  return (
    <>
      <Seo
        title={route ? `${route.label} — Contact | Constellion` : 'Contact us — Constellion'}
        description={
          route
            ? route.description
            : 'Contact Constellion about a new programme, partnership, technology distribution or general enquiry. We reply within one business day.'
        }
        path={route ? `/contact/${route.id}` : '/contact'}
      />

      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Let&apos;s engineer your
            <br />
            <span className="text-ink/40">next advantage.</span>
          </>
        }
        lede="Tell us where you want to go. We will bring the engineering, the perspective and the right team to get you there."
        breadcrumbs={route ? [{ label: 'Contact', href: '/contact' }, { label: route.label }] : [{ label: 'Contact us' }]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">What happens next</p>
            <ol className="mt-5 space-y-3 border-t border-black/10 pt-5">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-[10px] text-signal/60">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[12px] leading-relaxed text-ink/60">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHead
              eyebrow="Choose a route"
              title="The right conversation, with the right people."
              lede="Use the form or write directly. For sensitive or procurement-related enquiries, ask for a secure channel and we will arrange one."
            />

            <div className="mt-9 flex flex-col divide-y divide-black/10 border-y border-black/10">
              {contactRoutes.map((item) => (
                <Link
                  key={item.id}
                  to={`/contact/${item.id}`}
                  className={`group flex items-start justify-between gap-4 py-4 ${
                    route?.id === item.id ? 'text-ink' : 'text-ink/70 hover:text-ink'
                  }`}
                >
                  <div>
                    <p className="text-[13.5px] font-medium">{item.label}</p>
                    <p className="mt-1 text-[11.5px] text-ink/45">{item.email}</p>
                    <p className="mt-2 max-w-sm text-[11.5px] leading-relaxed text-ink/40">
                      {item.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink/30 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                    strokeWidth={1.7}
                  />
                </Link>
              ))}
            </div>

            <Reveal delay={100} className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-ink/35">Write or call</p>
                <div className="mt-3 space-y-2 text-[12.5px] text-ink/60">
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
                <div className="mt-3 space-y-1.5 text-[12.5px] text-ink/60">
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
            <ContactForm defaultIntent={route?.intent ?? ''} />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-black/10 bg-[#f7f7f8] py-16 md:py-20">
        <div className="shell grid gap-8 md:grid-cols-3">
          {offices.map((office) => (
            <Reveal key={office.city}>
              <p className="eyebrow text-ink/35">{office.city}</p>
              <p className="mt-3 text-[13px] font-medium text-ink">{office.role}</p>
              <p className="mt-1.5 max-w-xs text-[11.5px] leading-relaxed text-ink/45">
                {office.address}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
