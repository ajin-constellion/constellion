import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { navItems, site, verticals } from '../data/site'

const SECTION_IDS = ['about', 'capabilities', 'work', 'insights', 'careers', 'contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('')
  const headerRef = useRef(null)
  const mobilePanelRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.15, 0.5] },
    )

    SECTION_IDS.forEach((id) => {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMegaOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const panel = mobilePanelRef.current
    const focusable = panel
      ? Array.from(panel.querySelectorAll('a[href], button:not([disabled])'))
      : []
    const closeButton = panel?.querySelector('[data-close-menu]')
    closeButton?.focus()

    const onKeyDown = (event) => {
      if (event.key !== 'Tab' || focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    panel?.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previous
      panel?.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  useEffect(() => {
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMegaOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])

  const closeAll = () => {
    setMegaOpen(false)
    setMobileOpen(false)
  }

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || megaOpen
            ? 'border-black/[0.08] bg-white/80 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="shell relative flex h-16 items-center justify-between">
          <a
            href="#top"
            className="inline-flex items-center rounded-md"
            aria-label="Constellion — back to top"
            onClick={closeAll}
          >
            <Logo />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            <a
              href="#top"
              onClick={closeAll}
              className="text-[13px] text-ink/70 transition-colors hover:text-ink"
            >
              Home
            </a>

            {navItems.map((item) =>
              item.mega ? (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls="capability-menu"
                    onClick={() => setMegaOpen((open) => !open)}
                    className={`inline-flex items-center gap-1.5 py-2 text-[13px] transition-colors ${
                      megaOpen || active === item.href
                        ? 'text-ink'
                        : 'text-ink/70 hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        megaOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeAll}
                  className={`relative py-2 text-[13px] transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-signal after:transition-[width] after:duration-300 ${
                    active === item.href
                      ? 'text-ink after:w-full'
                      : 'text-ink/70 after:w-0 hover:text-ink hover:after:w-full'
                  }`}
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              onClick={closeAll}
              className="group hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-black sm:inline-flex"
            >
              Contact us
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </a>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-black/5 lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {megaOpen && (
          <div
            id="capability-menu"
            className="absolute inset-x-0 top-full hidden border-t border-black/10 bg-[#fbfbfd] shadow-[0_40px_90px_-40px_rgba(29,29,31,0.28)] lg:block"
          >
            <div className="shell grid gap-10 py-10 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="eyebrow text-dusk">What we do</p>
                <p className="mt-4 font-display text-[26px] leading-[1.1] tracking-[-0.02em] text-ink">
                  Nine verticals.
                  <br />
                  <span className="text-ink/45">One integrated partner.</span>
                </p>
                <a
                  href="#capabilities"
                  onClick={closeAll}
                  className="mt-7 inline-flex items-center gap-1.5 text-[13px] text-ink/65 transition-colors hover:text-ink"
                >
                  Explore the capability map
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="lg:col-span-9">
                <div className="grid gap-x-8 gap-y-0.5 sm:grid-cols-2 lg:grid-cols-3">
                  {verticals.map((vertical) => (
                    <a
                      key={vertical.id}
                      href={`#capability-${vertical.id}`}
                      onClick={closeAll}
                      className="group flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-black/[0.04]"
                    >
                      <span className="font-mono text-[10px] text-ink/40 transition-colors group-hover:text-signal">
                        {vertical.number}
                      </span>
                      <span className="text-[13.5px] text-ink/70 transition-colors group-hover:text-ink">
                        {vertical.name}
                      </span>
                      <ArrowUpRight className="ml-auto h-3.5 w-3.5 -translate-x-1 text-ink/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-ink/50" />
                    </a>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
                  <p className="text-[12px] text-ink/50">
                    Not sure where to start? We will help you find the right entry point.
                  </p>
                  <a
                    href="#contact"
                    onClick={closeAll}
                    className="inline-flex items-center gap-1.5 text-[12.5px] text-ink transition-colors hover:text-signal"
                  >
                    Talk to us
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div
          ref={mobilePanelRef}
          className="fixed inset-0 z-[100] overflow-y-auto bg-void lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="shell flex h-16 items-center justify-between border-b border-black/10">
            <a href="#top" onClick={closeAll} aria-label="Constellion — back to top">
              <Logo />
            </a>
            <button
              type="button"
              data-close-menu
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-black/5"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="shell flex min-h-[calc(100svh-4rem)] flex-col py-10">
            <nav aria-label="Mobile primary" className="flex flex-col">
              <a
                href="#top"
                onClick={closeAll}
                className="group flex items-center justify-between border-b border-black/10 py-4"
              >
                <span className="font-display text-3xl tracking-[-0.03em] text-ink">Home</span>
                <span className="eyebrow text-ink/40">00</span>
              </a>
              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeAll}
                  className="group flex items-center justify-between border-b border-black/10 py-4"
                >
                  <span className="font-display text-3xl tracking-[-0.03em] text-ink">
                    {item.label}
                  </span>
                  <span className="eyebrow text-ink/40">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-8">
              <p className="eyebrow text-ink/40">Our nine verticals</p>
              <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                {verticals.map((vertical) => (
                  <a
                    key={vertical.id}
                    href={`#capability-${vertical.id}`}
                    onClick={closeAll}
                    className="flex items-center gap-2.5 py-1.5 text-[13.5px] text-ink/65 transition-colors hover:text-ink"
                  >
                    <span className="font-mono text-[10px] text-ink/40">{vertical.number}</span>
                    {vertical.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-10">
              <a
                href="#contact"
                onClick={closeAll}
                className="btn btn-primary w-full sm:w-auto"
              >
                Start a conversation
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="mt-6 flex flex-col gap-1.5 text-[13px] text-ink/55">
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-ink">
                  {site.email}
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
