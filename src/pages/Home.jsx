import Seo from '../components/Seo'
import Hero from '../components/home/Hero'

export default function Home() {
  return (
    <>
      <Seo
        title="Constellion — Engineering the Future | Enterprise Technology"
        description="Constellion Technologies engineers intelligent, scalable and secure technology for the enterprise — across AI, cloud, data, software and advanced engineering."
        path="/"
      />

      <Hero />
    </>
  )
}
