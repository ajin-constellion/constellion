import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import Seo from '../components/Seo'
import NotFound from './NotFound'
import { companyFacts, contactRoutes, offices, site } from '../data/site'

const nextSteps = [
  'A response from our team within one business day.',
  'A focused conversation with the right practice lead.',
  'A tailored point of view — no obligation.',
]

export default function Contact() {
  const { id } = useParams()
  const route = contactRoutes.find((item) => item.id === id)

  if (id && !route) return <NotFound />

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

            <p className="mt-6 text-[11.5px] leading-relaxed text-ink/45">
              We use the details you share only to respond to your enquiry, as described in our{' '}
              <Link
                to="/privacy-policy"
                className="text-ink/65 underline decoration-black/20 underline-offset-2 hover:text-ink"
              >
                Privacy Policy
              </Link>
              .
            </p>

            <Reveal delay={100} className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-ink/35">Write to us</p>
                <div className="mt-3 space-y-2 text-[12.5px] text-ink/60">
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2 transition-colors hover:text-ink"
                  >
                    <Mail className="h-3.5 w-3.5 text-ink/35" strokeWidth={1.6} />
                    {site.email}
                  </a>
                  {site.phone ? (
                    <a
                      href={`tel:${site.phone.replace(/\s/g, '')}`}
                      className="flex items-center gap-2 transition-colors hover:text-ink"
                    >
                      {site.phone}
                    </a>
                  ) : null}
                </div>
              </div>
              <div>
                <p className="eyebrow text-ink/35">Registered office</p>
                <div className="mt-3 space-y-1.5 text-[12.5px] text-ink/60">
                  {offices.map((office) => (
                    <p key={office.city} className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink/35" strokeWidth={1.6} />
                      <span>
                        {office.city}
                        <span className="block text-[11px] leading-snug text-ink/40">
                          {office.address}
                        </span>
                      </span>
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
        <div className="shell">
          <SectionHead
            eyebrow="Registered office"
            title="Company & registration details."
          />
          <Reveal className="mt-8 grid gap-px overflow-hidden border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-4">
            {companyFacts.map((fact) => (
              <div
                key={fact.label}
                className={`bg-paper px-5 py-5 ${
                  fact.label === 'Registered address'
                    ? 'sm:col-span-2 lg:col-span-4'
                    : fact.label === 'Directors'
                      ? 'sm:col-span-2'
                      : ''
                }`}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                  {fact.label}
                </p>
                <p className="mt-2 text-[13px] font-medium leading-relaxed text-ink/75">
                  {fact.value}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
