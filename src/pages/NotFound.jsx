import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found — Constellion"
        description="The page you were looking for is not in the constellation. Return to the homepage or explore our capabilities, case studies and insights."
        path="/404"
        noindex
      />

      <section
        id="top"
        className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-void"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(109,40,217,0.06),transparent_60%)]"
        />
        <div className="shell relative py-32">
          <p className="eyebrow text-dusk">404</p>
          <h1 className="mt-5 max-w-3xl text-balance font-display text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[0.98] tracking-[-0.045em] text-ink">
            This page is not in the constellation.
          </h1>
          <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-haze">
            The link may be out of date, or the page may have moved. Let us point you back to
            something useful.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="btn btn-primary">
              Back to home
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/what-we-do" className="btn btn-ghost">
              Explore what we do
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-ink/50">
            <Link to="/who-we-are" className="transition-colors hover:text-ink">
              Who we are
            </Link>
            <Link to="/case-studies" className="transition-colors hover:text-ink">
              Case studies
            </Link>
            <Link to="/insights" className="transition-colors hover:text-ink">
              Insights
            </Link>
            <Link to="/contact" className="transition-colors hover:text-ink">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
