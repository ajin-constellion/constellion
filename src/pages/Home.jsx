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
import ParallaxMark from '../components/home/ParallaxMark'
import CTA from '../components/CTA'

export default function Home() {
  return (
    <div className="home-page">
      <Seo
        title="Constellion — Engineering the Future | Enterprise Technology"
        description="Constellion Technologies engineers intelligent, scalable and secure technology for the enterprise — across digital transformation, AI, software, cloud, data, cybersecurity and advanced engineering."
        path="/"
      />

      <ParallaxMark />
      <Hero />
      <About />
      <WhatWeDo />
      <WhyChooseUs />
      <Sectors />
      <CaseStudies />
      <Insights />
      <Partners />
      <Careers />
      <CTA
        className="pb-24 md:pb-32"
        title="Have a project in mind?"
        body="Tell us what you want to build or improve. Let's find the right approach together."
        primary={{ label: 'Start a conversation', href: '/contact/sales-project-enquiries' }}
        secondary={{ label: 'Explore services', href: '/what-we-do' }}
        links={[]}
      />
      <Contact />
    </div>
  )
}
