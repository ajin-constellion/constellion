import { useEffect, useRef } from 'react'
import HeroArt from '../HeroArt'

export default function ParallaxMark() {
  const markRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let frame = 0
    const update = () => {
      frame = 0
      const mark = markRef.current
      if (!mark) return
      const scroll = window.scrollY
      mark.style.transform = `translate3d(-50%, calc(-50% + ${Math.sin(scroll / 1100) * 95}px), 0) rotate(${Math.sin(scroll / 1900) * 5}deg)`
      mark.style.setProperty('--mark-opacity', String(1 - Math.min(scroll / window.innerHeight, 1) * 0.5))
    }
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={markRef} className="site-parallax-mark" aria-hidden="true">
      <HeroArt className="h-full w-full" />
    </div>
  )
}
