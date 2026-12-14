import { verticals } from '../../data/site'

export default function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee relative overflow-hidden border-y border-black/[0.06] bg-white py-4"
    >
      <div className="marquee-track">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center gap-10 pr-10">
            {verticals.map((vertical) => (
              <span key={vertical.id} className="flex items-center gap-10">
                <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.24em] text-ink/50">
                  {vertical.name}
                </span>
                <span className="text-[9px] text-signal/60">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
    </div>
  )
}
