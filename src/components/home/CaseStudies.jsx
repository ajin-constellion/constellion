import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import CaseStudyCard from '../CaseStudyCard'
import Reveal from '../Reveal'
import SectionHead from '../SectionHead'
import { caseStudies } from '../../data/caseStudies'

export default function CaseStudies() {
  return (
    <section id="case-studies" className="shell py-24 md:py-32">
      <SectionHead
        eyebrow="Case studies"
        title={
          <>
            Outcomes, not
            <br />
            <span className="text-ink/35">activity reports.</span>
          </>
        }
        lede="A selection of programmes where architecture, data, AI and engineering came together to change a business measure."
        action={{ label: 'All case studies', href: '/case-studies' }}
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.slice(0, 3).map((study, index) => (
          <Reveal key={study.id} delay={index * 70}>
            <CaseStudyCard study={study} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 flex flex-col gap-4 border-t border-black/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] text-ink/45">
          Representative engagements. Client names withheld where confidentiality requires it.
        </p>
        <Link
          to="/contact"
          className="group inline-flex items-center gap-2 text-[13px] font-semibold text-ink transition-colors hover:text-signal"
        >
          Have a challenge like these? Talk to us
          <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </section>
  )
}
