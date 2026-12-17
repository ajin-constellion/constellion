import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import BrandLoader from './components/BrandLoader'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const WhoWeAre = lazy(() => import('./pages/WhoWeAre'))
const CompanyOverview = lazy(() => import('./pages/who-we-are/CompanyOverview'))
const VisionMission = lazy(() => import('./pages/who-we-are/VisionMission'))
const OurApproach = lazy(() => import('./pages/who-we-are/OurApproach'))
const Leadership = lazy(() => import('./pages/who-we-are/Leadership'))
const Partners = lazy(() => import('./pages/who-we-are/Partners'))
const WhatWeDo = lazy(() => import('./pages/WhatWeDo'))
const Vertical = lazy(() => import('./pages/Vertical'))
const WhyChooseUs = lazy(() => import('./pages/WhyChooseUs'))
const Sectors = lazy(() => import('./pages/Sectors'))
const CaseStudies = lazy(() => import('./pages/CaseStudies'))
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const Insights = lazy(() => import('./pages/Insights'))
const InsightArticle = lazy(() => import('./pages/InsightArticle'))
const Careers = lazy(() => import('./pages/Careers'))
const LifeAtConstellion = lazy(() => import('./pages/LifeAtConstellion'))
const OpenPositions = lazy(() => import('./pages/OpenPositions'))
const JobDetail = lazy(() => import('./pages/JobDetail'))
const Internships = lazy(() => import('./pages/Internships'))
const LearningDevelopment = lazy(() => import('./pages/LearningDevelopment'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))

function RouteFallback() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="shell flex min-h-[70svh] items-center justify-center pt-24 text-[11px] font-medium uppercase tracking-[0.2em] text-ink/40"
    >
      Loading…
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <BrandLoader />
      <ScrollManager />

      <a
        href="#main"
        className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-xl bg-signal px-4 py-2.5 text-[13px] font-semibold text-white transition-transform duration-200 focus:translate-y-0"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main" tabIndex={-1} key={location.pathname} className="page-enter">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/who-we-are" element={<WhoWeAre />} />
            <Route path="/who-we-are/company-overview" element={<CompanyOverview />} />
            <Route path="/who-we-are/vision-mission" element={<VisionMission />} />
            <Route path="/who-we-are/our-approach" element={<OurApproach />} />
            <Route path="/who-we-are/leadership" element={<Leadership />} />
            <Route path="/who-we-are/partners" element={<Partners />} />
            <Route path="/about" element={<Navigate to="/who-we-are" replace />} />
            <Route path="/about-us" element={<Navigate to="/who-we-are" replace />} />

            <Route path="/what-we-do" element={<WhatWeDo />} />
            <Route path="/what-we-do/:id" element={<Vertical />} />

            <Route path="/why-choose-us" element={<WhyChooseUs />} />
            <Route path="/why-us" element={<Navigate to="/why-choose-us" replace />} />
            <Route path="/sectors-we-serve" element={<Sectors />} />
            <Route path="/sectors" element={<Navigate to="/sectors-we-serve" replace />} />

            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/case-studies/:id" element={<CaseStudy />} />

            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/article/:id" element={<InsightArticle />} />
            <Route path="/insights/:category" element={<Insights />} />

            <Route path="/careers" element={<Careers />} />
            <Route path="/careers/life-at-constellion" element={<LifeAtConstellion />} />
            <Route path="/careers/open-positions" element={<OpenPositions />} />
            <Route path="/careers/open-positions/:id" element={<JobDetail />} />
            <Route path="/careers/internships" element={<Internships />} />
            <Route path="/careers/learning-development" element={<LearningDevelopment />} />
            <Route path="/careers/learning-and-development" element={<Navigate to="/careers/learning-development" replace />} />

            <Route path="/contact" element={<Contact />} />
            <Route path="/contact/:id" element={<Contact />} />
            <Route path="/contact-us" element={<Navigate to="/contact" replace />} />

            <Route path="/privacy-policy" element={<Legal page="privacy" />} />
            <Route path="/terms-of-use" element={<Legal page="terms" />} />
            <Route path="/cookie-policy" element={<Legal page="cookies" />} />
            <Route path="/legal/privacy-policy" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="/legal/terms-of-use" element={<Navigate to="/terms-of-use" replace />} />
            <Route path="/legal/cookie-policy" element={<Navigate to="/cookie-policy" replace />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </>
  )
}
