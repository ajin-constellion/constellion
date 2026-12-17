import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { careerLinks, navItems, site, whoLinks } from '../data/site'
import { verticals } from '../data/verticals'
import { insightCategories } from '../data/insights'

function PanelLink({ href, label, note, onClick }) {
  return (
    <Link
      to={href}
      onClick={onClick}
      className="group flex items-start justify-between gap-3 border-b border-black/[0.07] py-3 transition-colors hover:text-signal"
    >
      <span>
        <span className="block text-[13.5px] text-ink/65 transition-colors group-hover:text-ink">
          {label}
        </span>
        {note ? (
          <span className="mt-0.5 block text-[11px] leading-snug text-ink/40">{note}</span>
        ) : null}
      </span>
      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 -translate-x-1 text-ink/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-signal" />
    </Link>
  )
}

function MegaShell({ title, description, href, linkLabel, eyebrow, children, onClose }) {
  return (
    <div className="shell grid gap-12 py-12 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <Link to={href} onClick={onClose} className="group inline-flex items-start gap-2">
          <span className="display text-[30px] leading-none text-ink transition-colors group-hover:text-signal">
            {title}
          </span>
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center bg-signal text-white transition-colors group-hover:bg-eclipse">
            <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
          </span>
        </Link>
        <p className="mt-5 max-w-[16rem] text-[13px] leading-relaxed text-ink/55">{description}</p>
        <Link
          to={href}
          onClick={onClose}
          className="mt-7 inline-flex items-center gap-2 border-b border-black/20 pb-1 text-[12.5px] font-semibold text-ink transition-colors hover:border-signal"
        >
          {linkLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="lg:col-span-9">
        <p className="text-[10px] uppercase tracking-[0.2em] text-ink/40">{eyebrow}</p>
        {children}
      </div>
    </div>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef(null)
  const mobilePanelRef = useRef(null)
  const { pathname } = useLocation()

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  const isItemActive = (item) => {
    if (item.menu === 'who') {
      return ['/who-we-are', '/why-choose-us', '/sectors-we-serve'].some((href) =>
        isActive(href),
      )
    }
    if (item.menu === 'insights') {
      return isActive('/insights')
    }
    return isActive(item.href)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    const onPopState = () => {
      setOpenMenu(null)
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
      ? Array.from(panel.querySelectorAll('a[href], button:not([disabled]), summary'))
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
        setOpenMenu(null)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])

  const closeAll = () => {
    setOpenMenu(null)
    setMobileOpen(false)
  }

  const toggleMenu = (key) => {
    setOpenMenu((current) => (current === key ? null : key))
  }

  const menuButtonClass = (active, open) =>
    `inline-flex items-center gap-1.5 whitespace-nowrap py-2 text-[13px] font-medium transition-colors ${
      open || active ? 'text-ink' : 'text-ink/75 hover:text-ink'
    }`

  return (
    <>
      <header
        ref={headerRef}
        className={`glass-nav fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || openMenu
            ? 'border-b border-white/70 bg-white/75 shadow-[0_12px_36px_-30px_rgba(15,84,173,0.4)] backdrop-blur-2xl'
            : 'border-b border-transparent bg-transparent'
        }`}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="shell relative flex h-[68px] items-center justify-between gap-5">
          <Link
            to="/"
            className="inline-flex shrink-0 items-center"
            aria-label="Constellion — home"
            onClick={() => {
              closeAll()
              if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <Logo className="h-12 xl:h-[52px]" />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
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
              const active = isItemActive(item)

              if (item.menu) {
                const open = openMenu === item.menu
                return (
                  <div key={item.label} className="relative">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`nav-menu-${item.menu}`}
                      onClick={() => toggleMenu(item.menu)}
                      className={menuButtonClass(active, open)}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          open ? 'rotate-180' : ''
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
              className="glass-nav-cta group ml-2 hidden items-center gap-2 rounded-xl bg-signal px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-eclipse md:inline-flex"
            >
              Talk to our team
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

        {openMenu && (
          <div
            id={`nav-menu-${openMenu}`}
            className="glass-menu absolute inset-x-0 top-full hidden border-t border-black/10 bg-[#f7f7f8] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.18)] lg:block"
          >
            {openMenu === 'what' ? (
              <MegaShell
                title="What we do"
                description="Nine verticals. One integrated partner — from strategy and engineering to managed operations."
                href="/what-we-do"
                linkLabel="Explore all capabilities"
                eyebrow="Capabilities"
                onClose={closeAll}
              >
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
              </MegaShell>
            ) : null}

            {openMenu === 'who' ? (
              <MegaShell
                title="Who we are"
                description="An enterprise technology company built for the whole problem — nine verticals, one accountable team."
                href="/who-we-are"
                linkLabel="Explore who we are"
                eyebrow="The company"
                onClose={closeAll}
              >
                <div className="mt-5 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
                  {whoLinks.slice(1).map((link) => (
                    <PanelLink
                      key={link.href}
                      href={link.href}
                      label={link.label}
                      note={link.note}
                      onClick={closeAll}
                    />
                  ))}
                </div>
              </MegaShell>
            ) : null}

            {openMenu === 'insights' ? (
              <MegaShell
                title="Insights"
                description="Research, points of view and practical guidance from the teams doing the work."
                href="/insights"
                linkLabel="Visit the insights hub"
                eyebrow="Topics"
                onClose={closeAll}
              >
                <div className="mt-5 grid gap-x-10 gap-y-0 sm:grid-cols-2">
                  {insightCategories.map((category) => (
                    <PanelLink
                      key={category.id}
                      href={`/insights/${category.id}`}
                      label={category.name}
                      note={category.short}
                      onClick={closeAll}
                    />
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-[12px] text-ink/45">
                    Looking for client outcomes? Case studies live in their own section.
                  </p>
                  <Link
                    to="/case-studies"
                    onClick={closeAll}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-signal transition-colors hover:text-ink"
                  >
                    Explore case studies
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </MegaShell>
            ) : null}

            {openMenu === 'careers' ? (
              <MegaShell
                title="Careers"
                description="Do the best work of your career — small teams, senior craft and real outcomes."
                href="/careers"
                linkLabel="Explore careers"
                eyebrow="Join Constellion"
                onClose={closeAll}
              >
                <div className="mt-5 grid gap-x-10 gap-y-0 sm:grid-cols-2">
                  {careerLinks.slice(1).map((link) => (
                    <PanelLink
                      key={link.href}
                      href={link.href}
                      label={link.label}
                      note={link.note}
                      onClick={closeAll}
                    />
                  ))}
                </div>
              </MegaShell>
            ) : null}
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
              <Logo className="h-11" />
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

            <div className="mt-8 flex flex-col gap-0 border-t border-black/10">
              <details className="group border-b border-black/10">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60 [&::-webkit-details-marker]:hidden">
                  Our nine verticals
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="grid grid-cols-1 gap-x-6 gap-y-1 pb-4 sm:grid-cols-2">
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
              </details>

              <details className="group border-b border-black/10">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60 [&::-webkit-details-marker]:hidden">
                  Who we are
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="flex flex-col pb-4">
                  {whoLinks.slice(1).map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={closeAll}
                      className="border-b border-black/[0.07] py-2.5 text-[13.5px] text-ink/70 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </details>

              <details className="group border-b border-black/10">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60 [&::-webkit-details-marker]:hidden">
                  Insights topics
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="flex flex-col pb-4">
                  {insightCategories.map((category) => (
                    <Link
                      key={category.id}
                      to={`/insights/${category.id}`}
                      onClick={closeAll}
                      className="border-b border-black/[0.07] py-2.5 text-[13.5px] text-ink/70 transition-colors hover:text-ink"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </details>

              <details className="group border-b border-black/10">
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60 [&::-webkit-details-marker]:hidden">
                  Careers
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="flex flex-col pb-4">
                  {careerLinks.slice(1).map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={closeAll}
                      className="border-b border-black/[0.07] py-2.5 text-[13.5px] text-ink/70 transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </details>
            </div>

            <div className="mt-auto pt-10">
              <Link to="/contact" onClick={closeAll} className="btn btn-primary w-full sm:w-auto">
                Talk to our team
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
