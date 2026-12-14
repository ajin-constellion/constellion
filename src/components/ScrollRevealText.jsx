import { useEffect, useRef } from 'react'

/**
 * Progressive word-by-word reveal tied to scroll position.
 * Falls back to fully visible text when reduced motion is preferred.
 */
export default function ScrollRevealText({
  text,
  highlights = [],
  className = '',
  highlightClassName = 'text-[#6d28d9]',
}) {
  const containerRef = useRef(null)
  const wordRefs = useRef([])
  const frame = useRef(0)
  const words = text.split(' ')
  const highlightSet = new Set(highlights.map((word) => word.toLowerCase()))

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nodes = wordRefs.current.filter(Boolean)

    if (reduceMotion) {
      nodes.forEach((node) => {
        node.style.opacity = '1'
      })
      return
    }

    const update = () => {
      frame.current = 0
      const element = containerRef.current
      if (!element || nodes.length === 0) return

      const rect = element.getBoundingClientRect()
      const viewport = window.innerHeight
      const start = viewport * 0.92
      const end = viewport * 0.42
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)))
      const total = Math.max(1, nodes.length - 1)

      nodes.forEach((node, index) => {
        const threshold = (index / total) * 0.78
        const local = Math.min(1, Math.max(0, (progress - threshold) / 0.22))
        node.style.opacity = (0.14 + local * 0.86).toFixed(3)
      })
    }

    const requestUpdate = () => {
      if (frame.current) return
      frame.current = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (frame.current) window.cancelAnimationFrame(frame.current)
    }
  }, [])

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        const normalized = word.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase()
        const highlighted = highlightSet.has(normalized)
        return (
          <span key={`${word}-${index}`}>
            <span
              ref={(node) => {
                wordRefs.current[index] = node
              }}
              className={highlighted ? highlightClassName : undefined}
              style={{ opacity: 0.14, transition: 'opacity 120ms linear' }}
            >
              {word}
            </span>
            {index < words.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </p>
  )
}
