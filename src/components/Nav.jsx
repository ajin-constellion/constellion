import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { navItems, site } from '../data/site'
import { verticals } from '../data/verticals'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef(null)
  const mobilePanelRef = useRef(null)
  const { pathname } = useLocation()

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMegaOpen(false)
        setMobileOpen(false)
      }
    }
    const onPopState = () => {
      setMegaOpen(false)
      setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  useEffect(() => {
    if (!mobileOpen) return undefined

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
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || megaOpen
            ? 'border-b border-black/10 bg-white/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="shell relative flex h-[68px] items-center justify-between gap-6">
          <Link
            to="/"
            className="inline-flex shrink-0 items-center"
            aria-label="Constellion — home"
            onClick={() => {
              closeAll()
              if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <Logo markClassName="h-7 w-8" />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            <Link
              to="/"
              onClick={() => {
                closeAll()
                if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className={`relative py-2 text-[13px] font-medium transition-colors ${
                isActive('/') ? 'text-ink' : 'text-ink/75 hover:text-ink'
              }`}
            >
              Home
            </Link>

            {navItems.map((item) => {
              const active = isActive(item.href)

              if (item.mega) {
                return (
                  <div key={item.label} className="relative">
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="what-we-do-menu"
                      onClick={() => setMegaOpen((open) => !open)}
                      className={`inline-flex items-center gap-1.5 py-2 text-[13px] font-medium transition-colors ${
                        megaOpen || active ? 'text-ink' : 'text-ink/75 hover:text-ink'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          megaOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.8}
                      />
                    </button>
                  </div>
                )
              }

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeAll}
                  className={`whitespace-nowrap py-2 text-[13px] font-medium transition-colors ${
                    active ? 'text-ink' : 'text-ink/75 hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <Link
              to="/contact"
              onClick={closeAll}
              className="group ml-2 hidden items-center gap-2 rounded-xl bg-signal px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-eclipse md:inline-flex"
            >
              Contact us
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.2}
              />
            </Link>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center text-ink transition-colors hover:bg-black/5 lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {megaOpen && (
          <div
            id="what-we-do-menu"
            className="absolute inset-x-0 top-full hidden border-t border-black/10 bg-[#f7f7f8] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.18)] lg:block"
          >
            <div className="shell grid gap-12 py-12 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="display text-[30px] text-ink">
                  What we do
                  <span className="ml-2 inline-flex h-7 w-7 translate-y-[-2px] items-center justify-center bg-signal text-white">
                    <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
                  </span>
                </p>
                <p className="mt-5 max-w-[16rem] text-[13px] leading-relaxed text-ink/55">
                  Nine verticals. One integrated partner — from strategy and engineering to
                  managed operations.
                </p>
                <Link
                  to="/what-we-do"
                  onClick={closeAll}
                  className="mt-7 inline-flex items-center gap-2 border-b border-black/20 pb-1 text-[12.5px] font-semibold text-ink transition-colors hover:border-signal"
                >
                  Explore all capabilities
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="lg:col-span-9">
                <p className="text-[10px] uppercase tracking-[0.2em] text-ink/40">Capabilities</p>
                <div className="mt-5 grid gap-x-10 gap-y-0.5 sm:grid-cols-2 lg:grid-cols-3">
                  {verticals.map((vertical) => (
                    <Link
                      key={vertical.id}
                      to={`/what-we-do/${vertical.id}`}
                      onClick={closeAll}
                      className="group flex items-baseline gap-3 border-b border-black/[0.07] py-3 transition-colors hover:text-signal"
                    >
                      <span className="font-mono text-[10px] text-ink/35 transition-colors group-hover:text-signal">
                        {vertical.number}
                      </span>
                      <span className="text-[13.5px] text-ink/60 transition-colors group-hover:text-ink">
                        {vertical.name}
                      </span>
                      <ArrowUpRight className="ml-auto h-3.5 w-3.5 -translate-x-1 self-center text-ink/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-signal" />
                    </Link>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[12px] text-ink/45">
                    Not sure where to start? We will help you find the right entry point.
                  </p>
                  <Link
                    to="/contact"
                    onClick={closeAll}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-signal transition-colors hover:text-ink"
                  >
                    Talk to us
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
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
          <div className="shell flex h-[68px] items-center justify-between border-b border-black/10">
            <Link
              to="/"
              onClick={() => {
                closeAll()
                if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              aria-label="Constellion — home"
            >
              <Logo markClassName="h-7 w-8" />
            </Link>
            <button
              type="button"
              data-close-menu
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center text-ink transition-colors hover:bg-black/5"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="shell flex min-h-[calc(100svh-4.25rem)] flex-col py-10">
            <nav aria-label="Mobile primary" className="flex flex-col">
              <Link
                to="/"
                onClick={() => {
                  closeAll()
                  if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="group flex items-center justify-between border-b border-black/10 py-4"
              >
                <span className="display text-[30px] text-ink">Home</span>
                <span className="font-mono text-[10px] text-ink/35">00</span>
              </Link>
              {navItems.map((item, index) => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeAll}
                  className="group flex items-center justify-between border-b border-black/10 py-4"
                >
                  <span className="display text-[30px] text-ink">{item.label}</span>
                  <span className="font-mono text-[10px] text-ink/35">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </Link>
              ))}
            </nav>

            <div className="mt-8">
              <p className="eyebrow text-ink/45">Our nine verticals</p>
              <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
                {verticals.map((vertical) => (
                  <Link
                    key={vertical.id}
                    to={`/what-we-do/${vertical.id}`}
                    onClick={closeAll}
                    className="flex items-center gap-2.5 border-b border-black/[0.07] py-2.5 text-[13.5px] text-ink/70 transition-colors hover:text-ink"
                  >
                    <span className="font-mono text-[10px] text-ink/35">{vertical.number}</span>
                    {vertical.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-10">
              <Link to="/contact" onClick={closeAll} className="btn btn-primary w-full sm:w-auto">
                Start a conversation
                <ArrowRight className="h-4 w-4" />
              </Link>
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
