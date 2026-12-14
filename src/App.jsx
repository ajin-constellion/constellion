import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'
import About from './pages/About'
import WhatWeDo from './pages/WhatWeDo'
import Vertical from './pages/Vertical'
import WhyChooseUs from './pages/WhyChooseUs'
import Sectors from './pages/Sectors'
import CaseStudies from './pages/CaseStudies'
import CaseStudy from './pages/CaseStudy'
import Insights from './pages/Insights'
import InsightArticle from './pages/InsightArticle'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()

  return (
    <>
      <ScrollManager />

      <a
        href="#main"
        className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-xl bg-signal px-4 py-2.5 text-[13px] font-semibold text-white transition-transform duration-200 focus:translate-y-0"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main" tabIndex={-1} key={location.pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about-us" element={<Navigate to="/about" replace />} />
          <Route path="/who-we-are" element={<Navigate to="/about" replace />} />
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
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact/:id" element={<Contact />} />
          <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}
