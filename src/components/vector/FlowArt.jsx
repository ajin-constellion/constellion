/**
 * Contact artwork — a flow-field of signal lines.
 *
 * Vector type: flow lines. Evenly spaced strokes drift and cross the frame,
 * with route markers, so the piece reads as messages moving through a system.
 */

const lines = Array.from({ length: 13 }, (_, index) => {
  const y = 20 + index * 15
  const amp = 10 + (index % 4) * 6
  return {
    y,
    amp,
    d: `M-12 ${y} C 52 ${y - amp}, 86 ${y + amp}, 148 ${y - 2} S 244 ${y + amp}, 306 ${y - 5} S 382 ${y + amp}, 408 ${y - 10}`,
  }
})

export default function FlowArt({ className = '', ...rest }) {
  return (
    <svg
      viewBox="0 0 380 220"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      <g>
        {lines.map((line, index) => (
          <path
            key={line.y}
            d={line.d}
            opacity={index % 3 === 0 ? 0.75 : index % 3 === 1 ? 0.4 : 0.22}
          />
        ))}
      </g>

      {/* routed path with nodes */}
      <path
        d="M24 168 C 96 120, 130 196, 196 150 S 288 92, 350 118"
        strokeDasharray="4 6"
        opacity="0.55"
      />
      <g>
        <circle cx="24" cy="168" r="3" fill="currentColor" stroke="none" />
        <circle cx="196" cy="150" r="3" fill="currentColor" stroke="none" />
        <circle cx="350" cy="118" r="4" fill="currentColor" stroke="none" />
        <circle cx="350" cy="118" r="9" opacity="0.4" />
      </g>

      {/* direction markers */}
      <g opacity="0.5">
        <path d="M304 108 l10 4 -8 7" />
        <path d="M96 150 l9 5 -8 6" />
      </g>

      {/* registration ticks */}
      <g opacity="0.22">
        <path d="M14 18 v-6 h6" />
        <path d="M366 202 v6 h-6" />
      </g>
    </svg>
  )
}
