import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import Constellation from '../Constellation'
import HeroArt from '../HeroArt'
import { heroSlides } from '../../data/site'
import { verticals } from '../../data/verticals'

const SLIDE_MS = 7500

/* Per-slide accent — aurora, artwork and headline tint follow the slider. */
const slideAccents = ['#0b0b0c', '#0891b2', '#d97706']

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [paused, setPaused] = useState(false)
  const sectionRef = useRef(null)
  const copyRef = useRef(null)
  const touchX = useRef(null)

  const slide = heroSlides[index]
  const accent = slideAccents[index % slideAccents.length]

  const tailWords = slide.title[1].split(' ')
  const accentWord = tailWords[tailWords.length - 1]
  const leadWords = tailWords.slice(0, -1).join(' ')

  const go = useCallback((next, direction = 1) => {
    setDir(direction < 0 ? -1 : 1)
    setIndex((next + heroSlides.length) % heroSlides.length)
  }, [])

  /* Autoplay — always forward */
  useEffect(() => {
    if (paused) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setTimeout(() => {
      setDir(1)
      setIndex((current) => (current + 1) % heroSlides.length)
    }, SLIDE_MS)

    return () => window.clearTimeout(timer)
  }, [index, paused])

  /* Arrow-key navigation */
  useEffect(() => {
    const node = sectionRef.current
    if (!node) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setDir(1)
        setIndex((current) => (current + 1) % heroSlides.length)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setDir(-1)
        setIndex((current) => (current - 1 + heroSlides.length) % heroSlides.length)
      }
    }

    node.addEventListener('keydown', onKeyDown)
    return () => node.removeEventListener('keydown', onKeyDown)
  }, [])

  /* Scroll-linked drift + fade: the copy recedes as the visitor moves on. */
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

  const onTouchStart = (event) => {
    touchX.current = event.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (event) => {
    if (touchX.current == null) return
    const end = event.changedTouches[0]?.clientX ?? touchX.current
    const distance = end - touchX.current
    touchX.current = null
    if (Math.abs(distance) > 48) {
      const forward = distance < 0
      go(index + (forward ? 1 : -1), forward ? 1 : -1)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      role="region"
      aria-roledescription="carousel"
      aria-label="Constellion introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void"
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Ambient aurora — hues crossfade with each slide */}
      <div aria-hidden="true" data-slide={index} className="hero-aurora pointer-events-none absolute inset-0">
        <div className="aurora-blob aurora-violet absolute left-1/2 top-[-22%] h-[720px] w-[1100px] -translate-x-1/2" />
        <div className="aurora-blob aurora-cyan absolute bottom-[-30%] left-[-12%] h-[560px] w-[560px]" />
        <div className="aurora-blob aurora-amber absolute right-[-8%] top-[28%] h-[420px] w-[420px]" />
      </div>

      {/* Custom vector artwork — oversized CT monogram waterline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <HeroArt
          accent={accent}
          className="hero-art-drift w-[min(1250px,98vw)] opacity-70 [mask-image:radial-gradient(ellipse_at_50%_44%,black_0%,black_48%,rgba(0,0,0,0.5)_70%,transparent_90%)]"
        />
      </div>

      {/* Fade the field under the navigation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-void via-void/80 to-transparent"
      />

      {/* Scrim keeps the copy crisp over the artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(251,251,253,0.22)_0%,rgba(251,251,253,0.1)_38%,transparent_70%)]"
      />

      <Constellation className="opacity-50" />

      {/* Blend the field into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-void"
      />

      <div className="shell relative z-10 flex flex-1 flex-col justify-center pb-24 pt-32 md:pt-36">
        <div ref={copyRef} className="hero-copy mx-auto w-full max-w-5xl text-left">
          <div key={`copy-${index}`} className={dir < 0 ? 'hero-slide-prev' : 'hero-slide-next'}>
            <p className="hero-rise font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-haze">
              {slide.kicker}
            </p>

            <h1
              aria-live="polite"
              className="mt-8 font-display text-[clamp(3rem,8.4vw,7.9rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink"
            >
              <span className="block overflow-hidden pb-[0.12em] text-left">
                <span className="hero-word block" style={{ '--hero-delay': '80ms' }}>
                  {slide.title[0]}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.14em] text-right">
                {leadWords ? (
                  <span className="hero-word mr-[0.22em] inline-block" style={{ '--hero-delay': '220ms' }}>
                    {leadWords}
                  </span>
                ) : null}
                <span className="hero-word inline-block" style={{ '--hero-delay': '300ms' }}>
                  {accentWord}
                </span>
                <span
                  className="hero-word inline-block text-ink"
                  style={{ '--hero-delay': '440ms' }}
                >
                  .
                </span>
              </span>
            </h1>

            <p
              className="hero-fade mt-7 max-w-2xl text-pretty text-[15.5px] leading-relaxed text-haze md:text-[17px]"
              style={{ '--rise-delay': '520ms' }}
            >
              {slide.body}
            </p>

            <div
              className="hero-fade mt-9 flex flex-col items-start gap-3 sm:flex-row"
              style={{ '--rise-delay': '660ms' }}
            >
              <Link to={slide.primary.href} className="btn btn-primary w-full sm:w-auto">
                {slide.primary.label}
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </Link>
              <Link to={slide.secondary.href} className="btn btn-ghost w-full sm:w-auto">
                {slide.secondary.label}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
              </Link>
            </div>
          </div>
        </div>

        {/* Slider rail — hovering the controls pauses the show */}
        <div
          className="mt-16 border-t border-black/10 pt-5 md:mt-20"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                className="inline-flex h-8 w-8 items-center justify-center border border-black/20 text-ink/60 transition-colors hover:border-black/40 hover:text-ink"
              >
                {paused ? (
                  <Play className="h-3.5 w-3.5" strokeWidth={2} />
                ) : (
                  <Pause className="h-3.5 w-3.5" strokeWidth={2} />
                )}
              </button>

              <div className="no-scrollbar flex items-center gap-0.5 overflow-x-auto">
                {heroSlides.map((item, position) => {
                  const active = position === index
                  return (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => go(position, position === index ? dir : position > index ? 1 : -1)}
                      aria-label={`Go to slide ${position + 1}: ${item.tab}`}
                      aria-current={active ? 'true' : undefined}
                      className={`group relative flex shrink-0 items-center gap-2 px-3 py-2 text-left transition-colors ${
                        active ? 'bg-black/[0.05] text-ink' : 'text-ink/45 hover:text-ink/75'
                      }`}
                    >
                      <span className="font-mono text-[10px] tracking-[0.1em]">
                        {String(position + 1).padStart(2, '0')}
                      </span>
                      <span className="hidden text-[12px] font-medium sm:block">{item.tab}</span>
                      {active ? (
                        <span
                          key={`progress-${index}`}
                          className="hero-progress absolute inset-x-3 bottom-0 h-[2px]"
                          style={{
                            backgroundColor: accent,
                            animationDuration: `${SLIDE_MS}ms`,
                            animationPlayState: paused ? 'paused' : 'running',
                          }}
                        />
                      ) : null}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 md:justify-end">
              <p className="font-mono text-[11px] tracking-[0.12em] text-ink/40">
                {String(index + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => go(index - 1, -1)}
                  aria-label="Previous slide"
                  className="flex h-10 w-10 items-center justify-center border border-black/15 bg-white text-ink/60 transition-[border-color,background-color,color] duration-300 hover:border-black/30 hover:bg-black/5 hover:text-ink"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1, 1)}
                  aria-label="Next slide"
                  className="flex h-10 w-10 items-center justify-center border border-black/15 bg-white text-ink/60 transition-[border-color,background-color,color] duration-300 hover:border-black/30 hover:bg-black/5 hover:text-ink"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Verticals ticker */}
      <div
        aria-hidden="true"
        className="marquee absolute inset-x-0 bottom-0 z-10 border-t border-ink bg-ink py-3.5"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {verticals.map((vertical) => (
                <span key={vertical.name} className="flex items-center">
                  <span className="px-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/75">
                    {vertical.name}
                  </span>
                  <span
                    className="h-1 w-1 rotate-45 transition-colors duration-1000"
                    style={{
                      backgroundColor:
                        accent === '#0b0b0c' ? 'rgba(255,255,255,0.55)' : accent,
                    }}
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
