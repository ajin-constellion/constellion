/**
 * Sectors artwork — topographic contour maps.
 *
 * Vector type: contours. Closed curves are generated from a deterministic
 * wobble so every sector card gets its own terrain without any imagery.
 */

function contour(cx, cy, radius, seed) {
  const points = 72
  let d = ''

  for (let index = 0; index < points; index += 1) {
    const angle = (index / points) * Math.PI * 2
    const wobble =
      1 +
      Math.sin(angle * 3 + seed) * 0.16 +
      Math.sin(angle * 5 - seed * 1.7) * 0.08 +
      Math.sin(angle * 2 + seed * 0.6) * 0.05
    const x = cx + Math.cos(angle) * radius * wobble
    const y = cy + Math.sin(angle) * radius * wobble * 0.78
    d += `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
  }

  return `${d}Z`
}

export default function TopoArt({ seed = 1, rings = 6, className = '' }) {
  const shapeSeed = (seed % 9) + 1

  return (
    <svg
      viewBox="0 0 300 170"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g opacity="0.9">
        {Array.from({ length: rings }, (_, index) => {
          const radius = 16 + index * 13
          const opacity = 0.9 - index * 0.1
          return (
            <path
              key={index}
              d={contour(150, 86, radius, shapeSeed + index * 0.35)}
              opacity={opacity}
            />
          )
        })}
      </g>

      {/* peak marker and survey ticks */}
      <circle cx="150" cy="86" r="2.4" fill="currentColor" stroke="none" />
      <g opacity="0.5" strokeWidth="1">
        <path d="M128 86 H120 M180 86 H188" />
        <path d="M150 66 V58 M150 106 V114" />
      </g>
    </svg>
  )
}
