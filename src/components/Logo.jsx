import { useId } from 'react'

export default function Logo({ className = '', wordmark = true, markClassName = 'h-7 w-7' }) {
  const uid = useId().replace(/[:]/g, '')
  const gradId = `mark-${uid}`

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="14 14 168 136"
        className={markClassName}
        role="img"
        aria-label="Constellion"
      >
        <defs>
          <linearGradient id={gradId} x1="18" y1="18" x2="176" y2="142" gradientUnits="userSpaceOnUse">
            <stop stopColor="#73737c" />
            <stop offset="0.55" stopColor="#1c1c1f" />
            <stop offset="1" stopColor="#0b0b0c" />
          </linearGradient>
        </defs>

        <g fill={`url(#${gradId})`}>
          <path d="M124 36 A62 62 0 1 0 124 124 L108 108 A40 40 0 1 1 108 52 Z" />
          <rect x="78" y="18" width="98" height="26" />
          <rect x="150" y="18" width="26" height="124" />
        </g>
      </svg>

      {wordmark && (
        <span className="font-display text-[14px] font-extrabold uppercase tracking-[0.22em] text-ink">
          Constellion
        </span>
      )}
    </span>
  )
}
