import Seo from '../components/Seo'
import Hero from '../components/home/Hero'
import About from '../components/home/About'
import WhatWeDo from '../components/home/WhatWeDo'
import WhyChooseUs from '../components/home/WhyChooseUs'
import Sectors from '../components/home/Sectors'
import CaseStudies from '../components/home/CaseStudies'
import Insights from '../components/home/Insights'
import Partners from '../components/home/Partners'
import Careers from '../components/home/Careers'
import Contact from '../components/home/Contact'

export default function Home() {
  return (
    <>
      <Seo
        title="Constellion — Engineering the Future | Enterprise Technology"
        description="Constellion Technologies engineers intelligent, scalable and secure technology for the enterprise — across digital transformation, AI, software, cloud, data, cybersecurity and advanced engineering."
        path="/"
      />

      <Hero />
      <About />
      <WhatWeDo />
      <WhyChooseUs />
      <Sectors />
      <CaseStudies />
      <Insights />
      <Partners />
      <Careers />
      <Contact />
    </>
  )
}
