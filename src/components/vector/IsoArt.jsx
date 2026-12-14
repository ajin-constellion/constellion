/**
 * Why choose us artwork — isometric solid blocks.
 *
 * Vector type: isometric solids. Unlike the outlined schematics elsewhere,
 * these forms are made of filled faces in three ink tones, so the shape reads
 * as a solid object without any gradients.
 */

function Block({ x, baseY, s = 40, height = 20, tone = 1 }) {
  const half = s / 2
  const topY = baseY - half - height

  return (
    <g>
      <path
        d={`M${x} ${topY - half} L${x + half} ${topY} L${x} ${topY + half} L${x - half} ${topY} Z`}
        fill="currentColor"
        fillOpacity={0.95 * tone}
      />
      <path
        d={`M${x - half} ${topY} L${x} ${topY + half} L${x} ${baseY} L${x - half} ${baseY - half} Z`}
        fill="currentColor"
        fillOpacity={0.3 * tone}
      />
      <path
        d={`M${x + half} ${topY} L${x} ${topY + half} L${x} ${baseY} L${x + half} ${baseY - half} Z`}
        fill="currentColor"
        fillOpacity={0.58 * tone}
      />
    </g>
  )
}

const emblems = [
  // 01 — one integrated partner: two blocks sharing one platform
  <g key="0">
    <Block x={21} baseY={50} s={17} height={7} />
    <Block x={36} baseY={50} s={17} height={7} />
    <Block x={28.5} baseY={38} s={19} height={6} />
  </g>,

  // 02 — outcome-led: a stepped rise
  <g key="1">
    <Block x={16} baseY={50} s={15} height={5} />
    <Block x={29} baseY={50} s={15} height={13} />
    <Block x={42} baseY={50} s={15} height={22} />
  </g>,

  // 03 — engineering depth: a tall column
  <g key="2">
    <Block x={28} baseY={51} s={20} height={10} />
    <Block x={28} baseY={35} s={17} height={9} />
    <Block x={28} baseY={20} s={13} height={6} />
  </g>,

  // 04 — security by design: two pillars and a lintel
  <g key="3">
    <Block x={17} baseY={51} s={15} height={20} />
    <Block x={41} baseY={51} s={15} height={20} />
    <Block x={29} baseY={22} s={24} height={5} />
  </g>,

  // 05 — capability transfer: a cluster that stands on its own
  <g key="4">
    <Block x={16} baseY={51} s={16} height={8} />
    <Block x={41} baseY={51} s={16} height={8} />
    <Block x={28.5} baseY={38} s={16} height={7} />
  </g>,

  // 06 — local presence, global standards: a spread base, one core
  <g key="5">
    <Block x={13} baseY={52} s={13} height={9} />
    <Block x={29} baseY={52} s={13} height={16} />
    <Block x={45} baseY={52} s={13} height={9} />
  </g>,
]

export function IsoArt({ variant = 0, className = '' }) {
  return (
    <svg
      viewBox="0 0 57 57"
      fill="none"
      stroke="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {emblems[variant % emblems.length]}
    </svg>
  )
}

export function IsoScene({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 300"
      fill="none"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* ground orbit */}
      <ellipse
        cx="180"
        cy="258"
        rx="140"
        ry="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeDasharray="4 7"
        opacity="0.3"
      />

      {/* ascending platforms */}
      <Block x={100} baseY={252} s={56} height={34} tone={0.55} />
      <Block x={180} baseY={252} s={56} height={62} tone={0.8} />
      <Block x={260} baseY={252} s={56} height={92} tone={1} />

      {/* floating unit above the tallest platform */}
      <Block x={260} baseY={132} s={26} height={13} tone={1} />

      {/* ink accent lines and dots */}
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <path d="M44 252 H70" opacity="0.35" />
        <path d="M44 252 v-6 M44 252 h6" opacity="0.35" />
        <path d="M290 116 V96" strokeDasharray="3 5" opacity="0.35" />
        <circle cx="290" cy="90" r="3" fill="currentColor" stroke="none" opacity="0.7" />
      </g>

      {/* registration ticks */}
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.2">
        <path d="M18 26 v-8 h10" />
        <path d="M342 274 v8 h-10" />
      </g>
    </svg>
  )
}
