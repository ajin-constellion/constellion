import { useId } from 'react'

/**
 * About artwork — an engraved orbital sphere.
 *
 * Vector type: engraving. The sphere is built from clipped latitude rules,
 * meridians and a dashed orbit, so the density of the lines does the shading
 * rather than any fill. Monochrome, ink on paper.
 */

const latitude = Array.from({ length: 27 }, (_, index) => 20 + index * 8)

function chord(y) {
  const dy = (y - 140) / 94
  if (Math.abs(dy) >= 1) return null
  const half = 94 * Math.sqrt(1 - dy * dy)
  return [160 - half, 160 + half]
}

export default function EngravedArt({ className = '' }) {
  const clipId = `engrave-${useId().replace(/[:]/g, '')}`

  return (
    <svg
      viewBox="0 0 320 280"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="160" cy="140" r="94" />
        </clipPath>
      </defs>

      {/* engraved plate hatching */}
      <g opacity="0.16">
        {Array.from({ length: 8 }, (_, index) => (
          <path key={index} d={`M${20 + index * 9} 266 L${90 + index * 9} 196`} />
        ))}
        {Array.from({ length: 5 }, (_, index) => (
          <path key={index} d={`M${232 + index * 8} 78 L${292 + index * 8} 18`} />
        ))}
      </g>

      {/* dashed orbit and satellites */}
      <ellipse
        cx="160"
        cy="140"
        rx="138"
        ry="42"
        transform="rotate(-22 160 140)"
        strokeDasharray="5 7"
        opacity="0.45"
      />
      <circle cx="41" cy="165" r="4" fill="currentColor" stroke="none" />
      <circle cx="286" cy="105" r="2.6" fill="currentColor" stroke="none" opacity="0.6" />

      {/* latitude rules clipped to the sphere */}
      <g clipPath={`url(#${clipId})`}>
        {latitude.map((y) => {
          const span = chord(y)
          if (!span) return null
          return (
            <path
              key={y}
              d={`M${span[0].toFixed(2)} ${y} H${span[1].toFixed(2)}`}
              opacity="0.4"
            />
          )
        })}
      </g>

      {/* meridians */}
      <g clipPath={`url(#${clipId})`} opacity="0.32">
        <ellipse cx="160" cy="140" rx="34" ry="94" />
        <ellipse cx="160" cy="140" rx="66" ry="94" />
        <path d="M160 46 V234" />
      </g>
      <circle cx="160" cy="140" r="94" />
      <circle cx="160" cy="140" r="94" opacity="0.2" strokeDasharray="2 6" />

      {/* illuminated rim */}
      <path d="M86 108 A94 94 0 0 1 160 46" opacity="0.85" strokeWidth="1.6" />

      {/* crosshair + registration */}
      <path d="M160 30 V44 M160 236 V250 M50 140 H64 M256 140 H270" opacity="0.3" />
      <g opacity="0.22">
        <path d="M14 24 v-8 h14" />
        <path d="M306 256 v8 h-14" />
      </g>

      {/* sparkle */}
      <path
        d="M0 -7 C1 -1.8 1.8 -1 7 0 C1.8 1 1 1.8 0 7 C-1 1.8 -1.8 1 -7 0 C-1.8 -1 -1 -1.8 0 -7 Z"
        transform="translate(268 200) scale(1)"
        fill="currentColor"
        stroke="none"
        opacity="0.7"
      />
    </svg>
  )
}
