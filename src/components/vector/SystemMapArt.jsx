/**
 * Section artwork for "What we do" — a 2D technical system map.
 *
 * Nine satellite nodes orbit one integrated core, echoing the section line
 * "Nine verticals. One integrated partner." Drawn in a single ink colour so it
 * inherits the page palette; the outer orbit rotates slowly.
 */

const nodes = [
  [180, 32],
  [236.6, 52.6],
  [266.7, 104.7],
  [256.2, 164],
  [210.1, 202.7],
  [149.9, 202.7],
  [103.8, 164],
  [93.3, 104.7],
  [123.4, 52.6],
]

const ring = nodes.map(([x, y]) => `${x},${y}`).join(' ')

const SPARK =
  'M0 -8 C1.2 -2.1 2.1 -1.2 8 0 C2.1 1.2 1.2 2.1 0 8 C-1.2 2.1 -2.1 1.2 -8 0 C-2.1 -1.2 -1.2 -2.1 0 -8 Z'

export default function SystemMapArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 240"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* faint drafting grid */}
      <g opacity="0.08">
        {[40, 80, 120, 160, 200, 240, 280, 320].map((x) => (
          <path key={`v-${x}`} d={`M${x} 24 V216`} />
        ))}
        {[40, 80, 120, 160, 200].map((y) => (
          <path key={`h-${y}`} d={`M28 ${y} H332`} />
        ))}
      </g>

      {/* crosshair axes */}
      <g opacity="0.22">
        <path d="M180 8 V232" strokeDasharray="2 6" />
        <path d="M28 120 H332" strokeDasharray="2 6" />
      </g>

      {/* orbital rings */}
      <circle cx="180" cy="120" r="104" strokeDasharray="4 7" opacity="0.35" />
      <g className="vector-orbit">
        <circle cx="180" cy="120" r="66" strokeDasharray="2 8" opacity="0.5" />
        <circle cx="180" cy="54" r="2.2" fill="currentColor" stroke="none" />
      </g>

      {/* spokes from the core to each vertical */}
      <g opacity="0.3">
        {nodes.map(([x, y]) => (
          <path key={`spoke-${x}-${y}`} d={`M180 120 L${x} ${y}`} />
        ))}
      </g>

      {/* connecting ring through the nine nodes */}
      <polygon points={ring} opacity="0.14" />

      {/* satellite nodes */}
      {nodes.map(([x, y], index) => {
        const active = index === 2
        return (
          <g key={`node-${x}-${y}`}>
            <circle cx={x} cy={y} r="14" opacity="0.16" />
            {active ? (
              <rect
                x={x - 4.5}
                y={y - 4.5}
                width="9"
                height="9"
                fill="currentColor"
                stroke="none"
              />
            ) : (
              <rect x={x - 4} y={y - 4} width="8" height="8" />
            )}
            <path d={`M${x} ${y - 14} v-4`} opacity="0.3" />
          </g>
        )
      })}

      {/* integrated core */}
      <g>
        <circle cx="180" cy="120" r="30" />
        <circle cx="180" cy="120" r="18" opacity="0.4" />
        <circle cx="180" cy="120" r="5" fill="currentColor" stroke="none" />
        <path d="M180 82 v-6 M180 164 v6 M142 120 h-6 M224 120 h6" opacity="0.4" />
      </g>

      {/* sparkle accents */}
      <g opacity="0.55">
        <path d={SPARK} transform="translate(306 36) scale(.9)" fill="currentColor" stroke="none" />
        <path d={SPARK} transform="translate(52 196) scale(.65)" fill="currentColor" stroke="none" />
      </g>

      {/* guarantee rail — nine ticks for nine verticals */}
      <g opacity="0.3">
        <path d="M46 224 H314" />
        {nodes.map((_, index) => (
          <path
            key={`tick-${index}`}
            d={`M${46 + index * 33.5} 220 v${index % 3 === 0 ? 8 : 4}`}
          />
        ))}
        <path d="M314 220 v8" />
      </g>

      {/* registration ticks */}
      <g opacity="0.2">
        <path d="M18 26 v-8 h8" />
        <path d="M342 214 v8 h-8" />
      </g>
    </svg>
  )
}
