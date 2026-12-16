const LOGO = {
  full: {
    src: '/brand/constellion-logo.png',
    width: 814,
    height: 249,
    alt: 'Constellion Technologies Private Limited',
  },
  mark: {
    src: '/brand/constellion-mark.png',
    width: 630,
    height: 666,
    alt: 'Constellion',
  },
}

/**
 * Official Constellion brand logo.
 * `full` renders the mark plus wordmark lockup; `mark` renders the emblem only.
 */
export default function Logo({ className = '', variant = 'full', alt }) {
  const asset = LOGO[variant] ?? LOGO.full

  return (
    <img
      src={asset.src}
      alt={alt ?? asset.alt}
      width={asset.width}
      height={asset.height}
      draggable="false"
      decoding="async"
      className={`block w-auto shrink-0 select-none ${className}`}
    />
  )
}
