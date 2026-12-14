import { Link } from 'react-router-dom'

export default function TopicBar({ label = 'Reinvention topics', items = [], sticky = false, className = '' }) {
  return (
    <div
      className={`border-y border-black/10 bg-[#6b00ad] ${sticky ? 'sticky top-[68px] z-40' : ''} ${className}`}
    >
      <div className="shell no-scrollbar flex items-center gap-8 overflow-x-auto">
        <span className="shrink-0 py-3 text-[12.5px] font-bold text-white">{label}</span>
        <nav aria-label={label} className="ml-auto flex shrink-0 items-stretch">
          {items.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              aria-current={item.active ? 'true' : undefined}
              className={`flex items-center px-3 py-3 text-[11.5px] font-medium transition-colors ${
                item.active
                  ? 'bg-white/15 text-white'
                  : 'text-white/75 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
