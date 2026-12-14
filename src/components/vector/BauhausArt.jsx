/**
 * Case-study artwork — aligned solid geometry.
 *
 * Vector type: solid composition. No outlines at all: circles, wedges, bars and
 * triangle forms are filled with ink at different opacities, in the spirit of a
 * cut-paper poster.
 */

const compositions = [
  <g key="0">
    <rect x="18" y="46" width="11" height="88" fill="currentColor" fillOpacity="0.75" />
    <rect x="36" y="22" width="11" height="112" fill="currentColor" fillOpacity="0.4" />
    <rect x="54" y="64" width="11" height="70" fill="currentColor" fillOpacity="0.9" />
    <circle cx="152" cy="58" r="42" fill="currentColor" fillOpacity="0.95" />
    <path d="M96 150 A46 46 0 0 1 188 150 Z" fill="currentColor" fillOpacity="0.38" />
    <rect x="198" y="104" width="26" height="26" fill="currentColor" fillOpacity="0.85" />
  </g>,

  <g key="1">
    <path d="M24 126 L96 16 L168 126 Z" fill="currentColor" fillOpacity="0.85" />
    <circle cx="176" cy="48" r="32" fill="currentColor" fillOpacity="0.45" />
    <rect x="150" y="104" width="72" height="16" fill="currentColor" fillOpacity="0.9" />
    <rect x="186" y="78" width="14" height="14" fill="currentColor" fillOpacity="0.7" />
    <path d="M18 150 H96" stroke="currentColor" strokeWidth="1.4" opacity="0.3" />
  </g>,

  <g key="2">
    <path d="M96 150 L30 20 L60 20 L126 150 Z" fill="currentColor" fillOpacity="0.35" />
    <path d="M126 0 A120 120 0 0 1 246 120 L126 120 Z" fill="currentColor" fillOpacity="0.28" />
    <circle cx="154" cy="56" r="20" fill="currentColor" fillOpacity="0.95" />
    <rect x="78" y="96" width="28" height="28" fill="currentColor" fillOpacity="0.8" />
    <path d="M0 140 H60" stroke="currentColor" strokeWidth="1.4" opacity="0.35" />
  </g>,
]

export default function BauhausArt({ variant = 0, className = '' }) {
  return (
    <svg
      viewBox="0 0 240 150"
      fill="none"
      stroke="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {compositions[variant % compositions.length]}
    </svg>
  )
}
