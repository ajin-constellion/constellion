import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail } from 'lucide-react'
import CTA from '../components/CTA'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Seo from '../components/Seo'
import { legalPages } from '../data/legal'
import { legalLinks, site } from '../data/site'

export default function Legal({ page = 'privacy' }) {
  const content = legalPages[page] ?? legalPages.privacy

  return (
    <>
      <Seo
        title={`${content.title} — Legal | Constellion`}
        description={content.description}
        path={content.path}
      />

      <PageHero
        eyebrow={`${content.eyebrow} · ${content.title}`}
        title={content.title}
        lede={content.description}
        breadcrumbs={[{ label: 'Legal' }, { label: content.title }]}
        aside={
          <div className="rounded-none border border-black/10 bg-night p-6">
            <p className="eyebrow text-ink/35">Document details</p>
            <dl className="mt-5 space-y-3 border-t border-black/10 pt-5 text-[12px]">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink/45">Effective date</dt>
                <dd className="text-right font-medium text-ink">{content.updated}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink/45">Entity</dt>
                <dd className="text-right font-medium text-ink">{site.legalName}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink/45">CIN</dt>
                <dd className="text-right font-medium text-ink">{site.cin}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-ink/45">Status</dt>
                <dd className="text-right font-medium text-ink">{site.status}</dd>
              </div>
            </dl>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 inline-flex items-center gap-2 text-[12.5px] font-medium text-signal transition-colors hover:text-eclipse"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={1.7} />
              {site.email}
            </a>
          </div>
        }
      />

      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-dusk">On this page</p>
              <nav aria-label="Document sections" className="mt-5 border-t border-black/10 pt-4">
                <ol className="space-y-2.5">
                  {content.sections.map((section, index) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-3 text-[12.5px] text-ink/55 transition-colors hover:text-ink"
                      >
                        <span className="font-mono text-[10px] text-ink/30">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="mt-8 border-t border-black/10 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
                  Other policies
                </p>
                <ul className="mt-3 space-y-2">
                  {legalLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className={`inline-flex items-center gap-1.5 text-[12.5px] transition-colors hover:text-ink ${
                          link.href === content.path ? 'font-semibold text-ink' : 'text-ink/55'
                        }`}
                      >
                        {link.label}
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-[15px] leading-[1.8] text-haze">{content.intro}</p>
            </Reveal>

            {content.sections.map((section, index) => (
              <Reveal
                key={section.id}
                id={section.id}
                delay={index * 30}
                className="mt-10 scroll-mt-28 border-t border-black/10 pt-8 first-of-type:mt-12"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink/30">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.02em] text-ink">
                    {section.heading}
                  </h2>
                </div>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)} className="text-[14.5px] leading-[1.8] text-haze">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.list ? (
                  <ul className="mt-5 space-y-2.5 rounded-none border border-black/10 bg-[#f7f7f8] p-5">
                    {section.list.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink/65">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-signal" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Questions?"
        title="We are happy to clarify anything in this policy."
        body="If you have a question about how we handle personal information, our terms or our use of cookies, write to our team."
        primary={{ label: 'Contact us', href: '/contact' }}
        secondary={{ label: 'Privacy Policy', href: '/privacy-policy' }}
        className="pb-20 md:pb-28"
      />
    </>
  )
}
