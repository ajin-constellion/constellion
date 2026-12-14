import { artThemes } from './artThemes'

function wavePath(offset, amplitude, phase) {
  let path = `M -40 ${200 + offset + Math.sin(phase) * amplitude}`
  for (let x = -20; x <= 440; x += 20) {
    const y = 200 + offset + Math.sin(x / 62 + phase) * amplitude
    path += ` L ${x} ${y}`
  }
  return path
}

export default function CardArt({ tone = 'violet', id = 'art' }) {
  const theme = artThemes[tone]

  if (tone === 'cyan') {
    const gradientId = `card-wave-${id}`
    return (
      <div className="absolute inset-0" style={{ background: theme.art }}>
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 400 400"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
              <stop offset="22%" stopColor="#38bdf8" />
              <stop offset="52%" stopColor="#8b5cf6" />
              <stop offset="78%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[-42, -20, 0, 22, 46].map((offset, index) => (
            <path
              key={offset}
              d={wavePath(offset, index === 2 ? 44 : 30, index * 0.7)}
              stroke={`url(#${gradientId})`}
              strokeWidth={index === 2 ? 2.4 : 1.1}
              opacity={index === 2 ? 0.95 : 0.4}
              strokeLinecap="round"
            />
          ))}
        </svg>
        <div className="absolute inset-0" style={{ background: theme.glow }} />
      </div>
    )
  }

  if (tone === 'amber') {
    return (
      <div className="absolute inset-0" style={{ background: theme.art }}>
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{
            background:
              'repeating-conic-gradient(from -8deg at 50% 54%, #fff7ed 0deg 3deg, #fdba74 3deg 8deg, #ffedd5 8deg 12deg, #fbbf24 12deg 16deg, #ffffff 16deg 21deg)',
            maskImage:
              'radial-gradient(circle at 50% 54%, #000 0%, rgba(0, 0, 0, 0.82) 38%, transparent 70%)',
            WebkitMaskImage:
              'radial-gradient(circle at 50% 54%, #000 0%, rgba(0, 0, 0, 0.82) 38%, transparent 70%)',
          }}
        />
        <div className="absolute inset-0" style={{ background: theme.orb }} />
      </div>
    )
  }

  return (
    <div className="absolute inset-0" style={{ background: theme.art }}>
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[66%] aspect-square w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-700 group-hover:scale-105"
        style={{ background: theme.orb }}
      />
      <div className="absolute inset-0" style={{ background: theme.glow }} />
    </div>
  )
}
