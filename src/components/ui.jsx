import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'

/** 文字 Logo：MOTOR + 橘色 BASE（沿用後台） */
export function Logo({ light = false, className = '' }) {
  return (
    <span className={`text-[15px] font-extrabold tracking-[0.2em] ${light ? 'text-white' : 'text-ink'} ${className}`}>
      MOTOR<span className="text-accent">BASE</span>
    </span>
  )
}

/** 區塊標題：01 — FEATURED ／ 中文大標 */
export function SectionHeading({ no, en, title, desc, light = false, action, className = '' }) {
  return (
    <div className={`reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-2xl">
        <p className={`eyebrow flex items-center gap-3 ${light ? 'text-silver-300' : 'text-subtle'}`}>
          {no && <span className={light ? 'text-accent' : 'text-accent-700'}>{no}</span>}
          {no && <span className={`h-px w-8 ${light ? 'bg-white/30' : 'bg-ink/20'}`} />}
          {en}
        </p>
        <h2 className={`mt-4 text-3xl leading-tight font-bold tracking-tight md:text-[42px] ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
        {desc && <p className={`mt-4 max-w-xl text-[15px] leading-7 ${light ? 'text-silver-300' : 'text-muted'}`}>{desc}</p>}
      </div>
      {action}
    </div>
  )
}

/** 其他頁面的頁首 */
export function PageHeader({ no, en, title, desc, children }) {
  return (
    <header className="border-b border-line bg-paper pt-32 pb-12 md:pt-40 md:pb-16">
      <div className="container-x">
        <p className="eyebrow rise flex items-center gap-3 text-subtle">
          <span className="text-accent-700">{no}</span>
          <span className="h-px w-8 bg-ink/20" />
          {en}
        </p>
        <div className="mt-5 grid gap-6 md:grid-cols-12 md:items-end">
          <h1 className="rise text-4xl leading-[1.1] font-bold tracking-tight md:col-span-7 md:text-6xl" style={{ '--delay': '80ms' }}>
            {title}
          </h1>
          {desc && (
            <p className="rise text-[15px] leading-7 text-muted md:col-span-5 md:pb-2" style={{ '--delay': '160ms' }}>
              {desc}
            </p>
          )}
        </div>
        {children}
      </div>
    </header>
  )
}

/** 帶箭頭的文字連結 */
export function ArrowLink({ to, children, light = false }) {
  return (
    <Link to={to} className={`group eyebrow inline-flex items-center gap-3 ${light ? 'text-white' : 'text-ink'}`}>
      <span className="link-underline pb-1">{children}</span>
      <span className={`flex size-9 items-center justify-center rounded-full border transition duration-300 group-hover:bg-accent group-hover:border-accent group-hover:text-ink ${light ? 'border-white/30' : 'border-ink/15'}`}>
        →
      </span>
    </Link>
  )
}

/** 原生 select 加上自訂外觀 */
export function Select({ label, value, onChange, options, placeholder = '不限', className = '' }) {
  const active = value !== ''
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium text-subtle">{label}</span>
      <span className="relative block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`field appearance-none pr-9 ${active ? 'border-ink font-medium' : ''}`}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-silver-500" />
      </span>
    </label>
  )
}
