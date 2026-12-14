/**
 * Insights artwork — halftone dot field.
 *
 * Vector type: halftone. Dot radii fall away from a corner origin, producing a
 * photographic gradient made only of circles.
 */

const STEP = 8.5

function buildDots(seed) {
  const originX = 176 + (seed % 3) * 8
  const originY = 186 + (seed % 2) * 7
  const dots = []

  for (let x = 0; x <= 160; x += STEP) {
    for (let y = 0; y <= 160; y += STEP) {
      const dx = x - originX
      const dy = y - originY
      const distance = Math.sqrt(dx * dx + dy * dy)
      const falloff = Math.max(0, 1 - distance / 215)
      const wobble = 1 + Math.sin(x * 0.16 + seed) * 0.12
      const radius = 4.6 * falloff * falloff * wobble

      if (radius > 0.35) {
        dots.push({ x, y, radius })
      }
    }
  }

  return dots
}

const cache = new Map()

export default function HalftoneArt({ seed = 0, className = '' }) {
  if (!cache.has(seed)) cache.set(seed, buildDots(seed))
  const dots = cache.get(seed)

  return (
    <svg
      viewBox="0 0 160 160"
      fill="currentColor"
      stroke="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {dots.map((dot) => (
        <circle
          key={`${dot.x}-${dot.y}`}
          cx={dot.x}
          cy={dot.y}
          r={dot.radius.toFixed(2)}
        />
      ))}
    </svg>
  )
}
