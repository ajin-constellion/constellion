import { useEffect, useRef } from 'react'

/**
 * Lightweight constellation field for the hero.
 * Canvas based, DPR-aware, paused when off-screen, and static for
 * visitors who prefer reduced motion.
 */
export default function Constellation({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    let width = 0
    let height = 0
    let dpr = 1
    let stars = []
    let frame = 0
    let running = false
    let last = 0

    const makeStars = () => {
      const count = Math.min(150, Math.max(46, Math.round((width * height) / 15000)))
      stars = Array.from({ length: count }, () => {
        const depth = 0.25 + Math.random() * 0.75
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.07,
          vy: (Math.random() - 0.5) * 0.07,
          r: 0.35 + Math.random() * 1.15 * depth,
          depth,
          alpha: 0.18 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          speed: 0.0004 + Math.random() * 0.0011,
          glow: Math.random() > 0.93,
        }
      })
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      makeStars()
      if (reduceMotion) draw(0)
    }

    const draw = (time) => {
      if (!width || !height) return
      ctx.clearRect(0, 0, width, height)

      pointer.x += (pointer.tx - pointer.x) * 0.04
      pointer.y += (pointer.ty - pointer.y) * 0.04

      const px = pointer.x * 26
      const py = pointer.y * 26

      // Drift on higher depth layers for a subtle parallax.
      if (!reduceMotion && time) {
        const delta = Math.min(48, time - last || 16)
        last = time
        for (const star of stars) {
          star.x += star.vx * delta * 0.06
          star.y += star.vy * delta * 0.06
          if (star.x < -20) star.x = width + 20
          if (star.x > width + 20) star.x = -20
          if (star.y < -20) star.y = height + 20
          if (star.y > height + 20) star.y = -20
        }
      }

      const points = stars.map((star) => ({
        x: star.x + px * star.depth,
        y: star.y + py * star.depth,
        star,
      }))

      // Constellation lines.
      for (let i = 0; i < points.length; i += 1) {
        const a = points[i]
        for (let j = i + 1; j < points.length; j += 1) {
          const b = points[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq > 19000) continue
          const dist = Math.sqrt(distSq)
          const alpha = (1 - dist / 138) * 0.1 * Math.min(a.star.depth, b.star.depth)
          if (alpha <= 0.004) continue
          ctx.strokeStyle = `rgba(109, 40, 217, ${alpha.toFixed(4)})`
          ctx.lineWidth = 0.6
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      // Stars.
      for (const { x, y, star } of points) {
        const twinkle =
          star.alpha + Math.sin((time || 0) * star.speed + star.phase) * 0.16
        const alpha = Math.max(0.06, Math.min(0.55, twinkle))
        const hue = star.depth > 0.82 ? '109, 40, 217' : '29, 29, 31'

        if (star.glow) {
          const halo = ctx.createRadialGradient(x, y, 0, x, y, 14)
          halo.addColorStop(0, `rgba(139, 92, 246, ${(alpha * 0.3).toFixed(3)})`)
          halo.addColorStop(1, 'rgba(139, 92, 246, 0)')
          ctx.fillStyle = halo
          ctx.beginPath()
          ctx.arc(x, y, 14, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.fillStyle = `rgba(${hue}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(x, y, star.r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (running) frame = window.requestAnimationFrame(draw)
    }

    const start = () => {
      if (running || reduceMotion) return
      running = true
      last = 0
      frame = window.requestAnimationFrame(draw)
    }

    const stop = () => {
      running = false
      window.cancelAnimationFrame(frame)
    }

    const onPointerMove = (event) => {
      pointer.tx = event.clientX / window.innerWidth - 0.5
      pointer.ty = event.clientY / window.innerHeight - 0.5
    }

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start()
        else stop()
      },
      { threshold: 0 },
    )

    resize()
    io.observe(canvas)
    window.addEventListener('resize', resize)
    window.addEventListener('visibilitychange', onVisibility)
    if (!reduceMotion) window.addEventListener('pointermove', onPointerMove, { passive: true })
    else draw(0)

    return () => {
      stop()
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  )
}
