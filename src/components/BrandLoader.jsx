import { useEffect, useState } from 'react'

const INTRO_DURATION = 1850
const EXIT_DURATION = 650
const LETTERS = 'CONSTELLION'.split('')

export default function BrandLoader() {
  const [phase, setPhase] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'intro',
  )

  useEffect(() => {
    if (phase !== 'intro') return undefined

    const exitTimer = window.setTimeout(() => setPhase('exit'), INTRO_DURATION)
    return () => window.clearTimeout(exitTimer)
  }, [phase])

  useEffect(() => {
    if (phase !== 'exit') return undefined

    const doneTimer = window.setTimeout(() => setPhase('done'), EXIT_DURATION)
    return () => window.clearTimeout(doneTimer)
  }, [phase])

  if (phase === 'done') return null

  return (
    <div className={`brand-loader ${phase === 'exit' ? 'brand-loader--exit' : ''}`} role="status" aria-label="Loading Constellion">
      <div className="brand-loader__center" aria-hidden="true">
        <div className="brand-loader__orbit">
          <span className="brand-loader__orbit-dot" />
        </div>
        <div className="brand-loader__word-wrap">
          <span className="brand-loader__word">
            {LETTERS.map((letter, index) => (
              <span className="brand-loader__letter" style={{ '--i': index }} key={`${letter}-${index}`}>{letter}</span>
            ))}
          </span>
        </div>
      </div>
    </div>
  )
}
