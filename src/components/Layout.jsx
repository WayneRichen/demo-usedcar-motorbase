import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowUpRight, Check, Clock, MapPin, Menu, Phone, X } from 'lucide-react'
import { Logo } from './ui'
import { FacebookIcon, InstagramIcon, LineIcon } from './BrandIcons'
import { site, telHref } from '../data/site'
import { useRevealAll } from '../hooks/useReveal'

export const NAV = [
  { to: '/vehicles', label: '嚴選車輛', en: 'Vehicles' },
  { to: '/about', label: '關於我們', en: 'About' },
  { to: '/articles', label: '最新消息', en: 'Journal' },
  { to: '/contact', label: '聯絡我們', en: 'Contact' },
]

/* ---------------- Toast ---------------- */
const ToastContext = createContext(() => {})
export const useToast = () => useContext(ToastContext)

function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}

/* ---------------- Header ---------------- */
function Header() {
  const { pathname } = useLocation()
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  // 首頁 Hero 上方時導覽列透明、白字
  const overHero = pathname === '/' && !scrolled && !open

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => (document.body.style.overflow = '')
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          overHero ? 'bg-transparent' : open ? 'bg-ink' : 'border-b border-line bg-white/90 backdrop-blur-md'
        }`}
      >
        <div className={`container-x flex items-center justify-between transition-all duration-500 ${overHero ? 'h-20 md:h-24' : 'h-16 md:h-[72px]'}`}>
          <Link to="/" aria-label="MOTORBASE 首頁">
            <Logo light={overHero || open} />
          </Link>

          <nav className="hidden items-center gap-10 lg:flex">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `link-underline pb-1 text-[13px] font-medium tracking-wide transition ${
                    overHero ? 'text-white/85 hover:text-white' : isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  } ${isActive ? '!bg-[length:100%_1px]' : ''}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={telHref()}
              className={`num hidden items-center gap-2 text-[13px] font-medium md:flex ${overHero ? 'text-white/85 hover:text-white' : 'text-muted hover:text-ink'}`}
            >
              <Phone className="size-3.5" />
              {site.phone}
            </a>
            <Link to="/contact" className={`hidden !px-5 !py-2.5 !text-[13px] sm:inline-flex ${overHero ? 'btn-light' : 'btn-ink'}`}>
              預約賞車
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className={`-mr-2 flex size-10 items-center justify-center lg:hidden ${overHero || open ? 'text-white' : 'text-ink'}`}
              aria-label={open ? '關閉選單' : '開啟選單'}
              aria-expanded={open}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* 手機選單 */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-ink px-5 pt-24 pb-10 text-white transition-all duration-500 sm:px-8 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav className="flex flex-col">
          {[{ to: '/', label: '首頁', en: 'Home' }, ...NAV].map((n, i) => (
            <NavLink
              key={n.to}
              to={n.to}
              end
              className="group flex items-baseline justify-between border-b border-white/10 py-5"
              style={{ transitionDelay: open ? `${i * 50}ms` : '0ms' }}
            >
              <span className="text-2xl font-bold">{n.label}</span>
              <span className="eyebrow text-silver-400 group-[.active]:text-accent">{n.en}</span>
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto space-y-3 text-sm text-silver-300">
          <a href={telHref()} className="num flex items-center gap-2">
            <Phone className="size-4" /> {site.phone}
          </a>
          <a href={site.lineUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2">
            <LineIcon className="size-4" /> LINE {site.lineId}
          </a>
        </div>
      </div>
    </>
  )
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-silver-300">
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo light className="text-xl" />
            <p className="mt-6 max-w-sm text-2xl leading-snug font-bold text-white">{site.slogan}</p>
            <p className="mt-3 text-sm text-silver-400">{site.sloganEn}</p>
            <div className="mt-8 flex gap-3">
              {[
                { href: site.facebook, icon: FacebookIcon, label: 'Facebook' },
                { href: site.instagram, icon: InstagramIcon, label: 'Instagram' },
                { href: site.lineUrl, icon: LineIcon, label: 'LINE' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-accent hover:bg-accent hover:text-ink"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow text-silver-500">Menu</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <Link to="/" className="hover:text-white">首頁</Link>
                </li>
                {NAV.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className="hover:text-white">{n.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-silver-500">Showroom</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li className="flex gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-silver-500" />
                  {site.address}
                </li>
                {site.hours.map((h) => (
                  <li key={h.day} className="flex gap-2">
                    <Clock className="mt-0.5 size-4 shrink-0 text-silver-500" />
                    <span>
                      {h.day}
                      <br />
                      <span className="num text-silver-400">{h.time}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-silver-500">Contact</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a href={telHref()} className="num hover:text-white">{site.phone}</a>
                </li>
                <li>
                  <a href={telHref(site.mobile)} className="num hover:text-white">{site.mobile}</a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
                </li>
                <li>
                  <a href={site.lineUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                    LINE {site.lineId} <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="hairline-silver mt-16 opacity-30" />
        <div className="mt-6 flex flex-col gap-2 text-xs text-silver-500 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} MOTORBASE. 作品集示範網站，車輛與店家資訊皆為虛構。</p>
          <p>
            Photos from{' '}
            <a href="https://unsplash.com" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-white">
              Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ---------------- Layout ---------------- */
export default function Layout() {
  const { pathname } = useLocation()
  const [toast, setToast] = useState(null)
  useRevealAll()

  // 換頁回到頂端
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const showToast = useCallback((msg) => {
    setToast({ msg, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  return (
    <ToastContext.Provider value={showToast}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">
        跳到主要內容
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
        {toast && (
          <div key={toast.id} className="rise flex items-center gap-2.5 rounded-[3px] bg-ink px-5 py-3 text-sm text-white shadow-xl">
            <Check className="size-4 text-accent" />
            {toast.msg}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}
