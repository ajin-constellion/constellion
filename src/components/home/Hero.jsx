import { useEffect, useRef } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Constellation from '../Constellation'
import CardArt from './CardArt'
import { artThemes } from './artThemes'
import { industries } from '../../data/site'

const cardTones = ['violet', 'cyan', 'amber', 'iris']

export default function Hero() {
  const copyRef = useRef(null)

  // Scroll-linked drift + fade: the headline recedes as the visitor moves on.
  useEffect(() => {
    const node = copyRef.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0

    const update = () => {
      frame = 0
      const scrolled = Math.min(window.scrollY, window.innerHeight * 1.4)
      node.style.setProperty('--hero-shift', `${(scrolled * 0.16).toFixed(2)}px`)
      node.style.opacity = Math.max(0, 1 - scrolled / (window.innerHeight * 0.82)).toFixed(3)
    }

    const requestUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void"
    >
      {/* Ambient light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-22%] h-[720px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(167,139,250,0.3),transparent_62%)] blur-[70px]" />
        <div className="absolute bottom-[-30%] left-[-12%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(125,211,252,0.24),transparent_68%)] blur-[70px]" />
        <div className="absolute right-[-8%] top-[28%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.14),transparent_70%)] blur-[60px]" />
      </div>

      {/* Layered brand artwork, softly blended into the field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-start justify-center pt-28 sm:items-center sm:pt-0"
      >
        <img
          src="/brand/constellion-ct-hero.svg"
          alt=""
          className="w-[155%] max-w-none shrink-0 -translate-y-[8%] opacity-70 sm:w-[92%] [mask-image:radial-gradient(ellipse_at_50%_42%,black_0%,black_45%,rgba(0,0,0,0.55)_68%,transparent_86%)]"
        />
      </div>

      {/* Fade the artwork under the navigation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-void via-void/80 to-transparent"
      />

      {/* Scrim keeps the copy crisp over the artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(251,251,253,0.18)_0%,rgba(251,251,253,0.08)_38%,transparent_70%)]"
      />

      <Constellation className="opacity-70" />

      {/* Blend the field into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-void"
      />

      <div className="shell relative z-10 flex flex-1 flex-col justify-center pb-10 pt-32 md:pt-36">
        <div ref={copyRef} className="hero-copy mx-auto w-full max-w-5xl text-center">
          <h1 className="mt-8 text-left font-display text-[clamp(3.15rem,8.2vw,7.85rem)] font-medium leading-[0.9] tracking-[-0.05em] text-ink">
            <span className="hero-mask block overflow-hidden pb-[0.2em] -mb-[0.2em]">
              <span
                className="hero-word block"
                style={{ '--hero-delay': '80ms' }}
              >
                Engineering
              </span>
            </span>
            <span className="hero-mask block overflow-hidden pb-2 text-right">
              <span
                className="hero-word inline-block"
                style={{ '--hero-delay': '220ms' }}
              >
                the
              </span>{' '}
              <span
                className="hero-word hero-sheen inline-block"
                style={{ '--hero-delay': '300ms' }}
              >
                Future
              </span>
              <span
                className="hero-word -ml-1 inline-block text-signal"
                style={{ '--hero-delay': '440ms' }}
              >
                .
              </span>
            </span>
          </h1>

          <p
            className="hero-fade mx-auto mt-7 max-w-2xl text-pretty text-[15.5px] leading-relaxed text-haze md:text-[17px]"
            style={{ animation: 'fade-up 1s 0.8s cubic-bezier(0.16, 1, 0.3, 1) both' }}
          >
            We help enterprises transform, innovate and thrive through intelligent, scalable and
            secure technology — bringing software, AI, cloud, data and advanced engineering
            together to turn ambition into competitive advantage.
          </p>

          <div
            className="hero-fade mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animation: 'fade-up 1s 0.95s cubic-bezier(0.16, 1, 0.3, 1) both' }}
          >
            <a href="#capabilities" className="btn btn-primary w-full sm:w-auto">
              Explore our capabilities
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </a>
            <a href="#contact" className="btn btn-ghost w-full sm:w-auto">
              Talk to our team
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </a>
          </div>
        </div>

        <div
          className="hero-fade mx-auto mt-14 w-full max-w-6xl sm:mt-16"
          style={{ animation: 'fade-up 1s 1.1s cubic-bezier(0.16, 1, 0.3, 1) both' }}
        >
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {industries.map((industry, index) => {
              const tone = cardTones[index % cardTones.length]
              const theme = artThemes[tone]

              return (
                <li
                  key={industry.name}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border border-black/[0.07] transition-[border-color,box-shadow] duration-500 hover:border-black/15 hover:shadow-[0_18px_44px_-30px_rgba(29,29,31,0.4)] ${theme.surface}`}
                >
                  <div className="relative z-10 shrink-0 px-4 pb-4 pt-4">
                    <p
                      className={`text-[9px] font-medium uppercase leading-none tracking-[0.16em] ${theme.eyebrow}`}
                    >
                      Industry
                    </p>
                    <h3
                      className={`mt-3 font-display text-[15px] font-medium leading-[1.2] tracking-[-0.01em] ${theme.title}`}
                    >
                      {industry.name}
                    </h3>
                    <p className={`mt-2 text-[10.5px] leading-[1.6] ${theme.body}`}>
                      {industry.focus}
                    </p>
                  </div>

                  <div className="relative mt-auto h-20 shrink-0 overflow-hidden sm:h-24">
                    <CardArt tone={tone} id={`industry-${index}`} />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
