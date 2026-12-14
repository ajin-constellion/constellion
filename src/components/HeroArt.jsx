/**
 * Background artwork for the home hero — the old layered CT look.
 *
 * An oversized, barely-there ink outline of the Constellion CT monogram
 * runs past the edges of the frame, with a faint starfield of scattered dots
 * and a few twinkling sparkles behind the copy. The slide accent still tints
 * the occasional dot so the piece responds to the slider.
 */

/* The CT mark's real bounding-box centre is (97, 80) in its own units. */
const MONOGRAM = {
  x: 600,
  y: 380,
  scale: 5.8,
  originX: 97,
  originY: 80,
}

/* Scattered starfield dots across the frame. */
const dots = [
  [92, 120, 2.0], [186, 64, 1.4], [300, 150, 2.4], [244, 262, 1.6],
  [128, 330, 1.3], [204, 430, 2.2], [96, 540, 1.5], [176, 650, 2.0],
  [300, 700, 1.4], [368, 588, 2.3], [452, 668, 1.6], [536, 120, 2.1],
  [470, 214, 1.4], [392, 96, 2.2], [660, 84, 1.5], [724, 170, 2.4],
  [848, 120, 1.6], [944, 66, 2.0], [1046, 150, 1.3], [1130, 240, 2.2],
  [1084, 344, 1.5], [1170, 468, 2.0], [1040, 556, 1.4], [1120, 650, 2.3],
  [988, 700, 1.6], [880, 620, 2.1], [812, 690, 1.4], [736, 560, 2.0],
  [744, 300, 1.5], [864, 380, 2.2], [944, 470, 1.4], [688, 430, 2.1],
  [622, 520, 1.3], [586, 300, 2.0], [520, 420, 1.5], [420, 340, 2.3],
  [356, 240, 1.4], [640, 660, 2.0], [1100, 86, 1.5], [1010, 270, 2.2],
]

const accentDots = new Set(['300,150', '724,170', '944,470', '420,340', '1120,650'])

const sparkles = [
  { x: 1030, y: 190, scale: 0.3, accent: true, delay: '0.6s' },
  { x: 268, y: 520, scale: 0.24, accent: false, delay: '2.1s' },
  { x: 612, y: 116, scale: 0.21, accent: true, delay: '3.4s' },
]

export default function HeroArt({ accent = '#0b0b0c', className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 760"
      fill="none"
      aria-hidden="true"
      style={{ color: accent }}
      className={className}
    >
      <defs>
        <path
          id="heroSparkle"
          d="M0 -20 C2.6 -5.2 5.2 -2.6 20 0 C5.2 2.6 2.6 5.2 0 20 C-5.2 2.6 -5.2 -2.6 -20 0 C-5.2 -2.6 -2.6 -5.2 0 -20 Z"
        />
      </defs>

      {/* Starfield */}
      <g>
        {dots.map(([x, y, r]) => {
          const isAccent = accentDots.has(`${x},${y}`)
          return (
            <circle
              key={`dot-${x}-${y}`}
              cx={x}
              cy={y}
              r={r}
              fill={isAccent ? 'currentColor' : '#0b0b0c'}
              fillOpacity={isAccent ? 0.42 : 0.24}
            />
          )
        })}
      </g>

      {/* Oversized CT monogram outline — the old hero's layered mark */}
      <g
        transform={`translate(${MONOGRAM.x} ${MONOGRAM.y}) scale(${MONOGRAM.scale}) translate(${-MONOGRAM.originX} ${-MONOGRAM.originY})`}
        fill="none"
        stroke="#0b0b0c"
        strokeOpacity="0.3"
        strokeWidth="1.5"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M124 36 A62 62 0 1 0 124 124 L108 108 A40 40 0 1 1 108 52 Z" />
        <rect x="78" y="18" width="98" height="26" />
        <rect x="150" y="18" width="26" height="124" />
      </g>

      {/* Twinkling sparkles */}
      {sparkles.map((spark) => (
        <g key={`sparkle-${spark.x}-${spark.y}`} transform={`translate(${spark.x} ${spark.y}) scale(${spark.scale})`}>
          <use
            href="#heroSparkle"
            className="hero-art-sparkle"
            style={{ animationDelay: spark.delay }}
            fill={spark.accent ? 'currentColor' : 'rgba(11,11,12,0.4)'}
          />
        </g>
      ))}
    </svg>
  )
}
