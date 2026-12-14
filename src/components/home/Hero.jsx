import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  Scale,
  ShoppingBag,
  Truck,
  Zap,
} from 'lucide-react'
import Constellation from '../Constellation'
import { industries } from '../../data/site'
import { requestEnquiry } from '../../lib/enquiry'

const industryIcons = [
  Factory,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Building2,
  Truck,
  Zap,
  Plane,
  GraduationCap,
  Scale,
]

export default function Hero() {
  const trackRef = useRef(null)
  const dragRef = useRef({ active: false, startX: 0, startLeft: 0, moved: false, suppressUntil: 0 })
  const [edges, setEdges] = useState({ start: false, end: false })

  const syncEdges = () => {
    const track = trackRef.current
    if (!track) return
    setEdges({
      start: track.scrollLeft > 4,
      end: track.scrollLeft + track.clientWidth < track.scrollWidth - 4,
    })
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    syncEdges()
    const observer = new ResizeObserver(syncEdges)
    observer.observe(track)
    window.addEventListener('resize', syncEdges)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncEdges)
    }
  }, [])

  const scrollCards = (direction) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('li')
    const gap = parseFloat(getComputedStyle(track).columnGap) || 16
    const step = card ? card.offsetWidth + gap : track.clientWidth
    track.scrollBy({
      left: direction * step * (track.clientWidth > 720 ? 2 : 1),
      behavior: 'smooth',
    })
  }

  const startDrag = (event) => {
    if (event.pointerType !== 'mouse') return
    const track = trackRef.current
    if (!track) return
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startLeft: track.scrollLeft,
      moved: false,
      suppressUntil: 0,
    }
    track.dataset.dragging = 'true'
    track.setPointerCapture(event.pointerId)
  }

  const moveDrag = (event) => {
    const track = trackRef.current
    if (!track || !dragRef.current.active) return
    const distance = event.clientX - dragRef.current.startX
    if (Math.abs(distance) > 6) dragRef.current.moved = true
    track.scrollLeft = dragRef.current.startLeft - distance
  }

  const endDrag = (event) => {
    const track = trackRef.current
    if (!track || !dragRef.current.active) return
    if (dragRef.current.moved) dragRef.current.suppressUntil = Date.now() + 150
    dragRef.current.active = false
    dragRef.current.moved = false
    delete track.dataset.dragging
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId)
  }

  const guardClick = (event) => {
    if (Date.now() >= dragRef.current.suppressUntil) return
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void"
    >
      {/* A single, soft brand wash — the light equivalent of the dark field. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(105,41,196,0.05),transparent_62%)]"
      />

      {/* The monogram, held behind the copy and faded at the edges. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-start justify-center pt-28 sm:items-center sm:pt-0"
      >
        <img
          src="/brand/constellion-ct-hero.svg"
          alt=""
          className="w-[155%] max-w-none shrink-0 -translate-y-[8%] opacity-70 [mask-image:radial-gradient(ellipse_at_50%_42%,black_0%,black_45%,rgba(0,0,0,0.55)_68%,transparent_86%)]"
        />
      </div>

      {/* Fade the artwork under the navigation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-void via-void/80 to-transparent"
      />

      {/* Keep the copy crisp over the artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(255,255,255,0.24)_0%,rgba(255,255,255,0.1)_38%,transparent_70%)]"
      />

      <Constellation className="opacity-60" />

      {/* Blend the field into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-void"
      />

      <div className="shell relative z-10 flex flex-1 flex-col justify-center pb-10 pt-32 md:pt-36">
        <div className="mx-auto w-full max-w-5xl">
          <p className="flex items-center gap-3 text-dusk">
            <span aria-hidden="true" className="h-px w-7 bg-black/15" />
            <span className="eyebrow">Enabling Enterprise Digital Transformation</span>
          </p>
          <h1 className="mt-6 text-left font-display text-[clamp(3.15rem,8.8vw,8.4rem)] font-medium leading-[0.9] tracking-[-0.05em] text-ink">
            <span className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
              <span className="block">Engineering</span>
            </span>
            <span className="block overflow-hidden pb-2 text-right">
              <span className="inline-block">the</span>{' '}
              <span className="inline-block">Future</span>
              <span className="-ml-1 inline-block text-signal">.</span>
            </span>
          </h1>
        </div>

        <p className="mx-auto mt-7 max-w-2xl text-pretty text-center text-[15.5px] leading-relaxed text-haze md:text-[17px]">
          We help enterprises transform, innovate and thrive through intelligent, scalable and
          secure technology — bringing software, AI, cloud, data and advanced engineering together
          to turn ambition into competitive advantage.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#capabilities" className="btn btn-primary w-full sm:w-auto">
            Explore our capabilities
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          </a>
          <a href="#contact" className="btn btn-ghost w-full sm:w-auto">
            Talk to our team
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
          </a>
        </div>

        <div className="mt-14 flex w-full items-center justify-end gap-4 md:mt-16">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCards(-1)}
              disabled={!edges.start}
              aria-label="Scroll industries left"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-ink/60 transition-[border-color,color,opacity] duration-300 hover:border-black/25 hover:text-ink disabled:cursor-default disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => scrollCards(1)}
              disabled={!edges.end}
              aria-label="Scroll industries right"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-ink/60 transition-[border-color,color,opacity] duration-300 hover:border-black/25 hover:text-ink disabled:cursor-default disabled:opacity-30"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          onScroll={syncEdges}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDragStart={(event) => event.preventDefault()}
          onClickCapture={guardClick}
          className="no-scrollbar -mx-6 mt-4 flex w-auto cursor-grab select-none snap-x snap-mandatory scroll-pl-6 scroll-pr-6 gap-3 overflow-x-auto px-6 pb-1 pt-1 data-[dragging=true]:cursor-grabbing data-[dragging=true]:snap-none md:-mx-10 md:scroll-pl-10 md:scroll-pr-10 md:gap-4 md:px-10 xl:-mx-14 xl:scroll-pl-14 xl:scroll-pr-14 xl:px-14"
        >
          {industries.map((industry, index) => {
            const Icon = industryIcons[index % industryIcons.length]

            return (
              <li
                key={industry.name}
                className="flex w-[236px] shrink-0 snap-start sm:w-[272px] lg:w-[292px]"
              >
                <a
                  href="#contact"
                  onClick={() => requestEnquiry(industry.name)}
                  className="group relative flex h-[330px] w-full flex-col overflow-hidden rounded-[22px] bg-[#f1edf9] p-5 transition-[background-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:bg-[#ebe4f7] hover:shadow-[0_26px_60px_-40px_rgba(29,29,31,0.5)] sm:h-[348px] md:p-6"
                >
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <p className="text-[9.5px] font-medium uppercase leading-none tracking-[0.16em] text-ink/45">
                      Industry
                    </p>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-ink/35">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-3.5 min-h-[2.26em] font-display text-[21px] font-semibold leading-[1.13] tracking-[-0.025em] text-ink sm:text-[22.5px]">
                    {industry.name}
                  </h3>
                  <p className="relative z-10 mt-2.5 line-clamp-3 max-w-[94%] text-[12px] leading-[1.55] text-ink/55">
                    {industry.focus}
                  </p>

                  <Icon
                    aria-hidden="true"
                    strokeWidth={1}
                    className="pointer-events-none absolute -bottom-11 -left-8 h-44 w-44 text-[#d1c4eb] transition-transform duration-700 ease-out group-hover:-rotate-3 group-hover:scale-105"
                  />

                  <span className="relative z-10 mt-auto flex justify-end pt-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-[0_1px_3px_rgba(29,29,31,0.08)] transition-[background-color,color,transform] duration-300 group-hover:bg-ink group-hover:text-white">
                      <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
