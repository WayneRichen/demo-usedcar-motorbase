import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, Check, ChevronDown, Clock, Mail, MapPin, Phone, X } from 'lucide-react'
import { getVehicle, vehicles } from '../data/vehicles'
import { site, telHref } from '../data/site'
import { PageHeader } from '../components/ui'
import { LineIcon } from '../components/BrandIcons'
import { toWan, vehicleName } from '../utils/format'

const TOPICS = ['預約賞車・試駕', '車輛詢價', '貸款試算', '舊車估價・收購', '委託找車', '其他']

const initial = { name: '', phone: '', email: '', topic: TOPICS[0], date: '', message: '', agree: false }

function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = '請填寫姓名'
  if (!/^0\d{1,3}-?\d{3,4}-?\d{3,4}$/.test(f.phone.replace(/\s/g, ''))) e.phone = '請填寫正確的電話，例如 0912-345-678'
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Email 格式不正確'
  if (!f.agree) e.agree = '請勾選同意個人資料使用說明'
  return e
}

function Field({ label, required, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-medium">
        {label}
        {required && <span className="ml-1 text-accent-700">*</span>}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red-600">{error}</span>}
    </label>
  )
}

export default function Contact() {
  const [params, setParams] = useSearchParams()
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const car = getVehicle(params.get('car') ?? '')
  const set = (k) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [k]: value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const er = validate(form)
    setErrors(er)
    if (Object.keys(er).length) {
      document.querySelector(`[name="${Object.keys(er)[0]}"]`)?.focus()
      return
    }
    // 作品集沒有後端：模擬送出
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSent(true)
    }, 900)
  }

  const reset = () => {
    setForm(initial)
    setSent(false)
  }

  const contacts = [
    { icon: Phone, label: '電話', value: site.phone, sub: `手機 ${site.mobile}`, href: telHref() },
    { icon: LineIcon, label: 'LINE 官方帳號', value: site.lineId, sub: '加入好友，即時回覆', href: site.lineUrl, external: true },
    { icon: Mail, label: 'Email', value: site.email, sub: '一個工作天內回覆', href: `mailto:${site.email}` },
  ]

  return (
    <>
      <PageHeader no="03" en="Contact" title="聯絡我們" desc="預約賞車、詢問車況、貸款試算或舊車估價，留下資料後專人會在營業時間內與你聯繫。" />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-16 lg:grid-cols-12">
          {/* 表單 */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="rise flex min-h-[520px] flex-col items-start justify-center border border-line p-8 md:p-14">
                <span className="flex size-14 items-center justify-center rounded-full bg-ink text-accent">
                  <Check className="size-7" strokeWidth={2.5} />
                </span>
                <p className="eyebrow mt-8 text-subtle">Message Sent</p>
                <h2 className="mt-2 text-3xl font-bold">感謝你的來信，{form.name}</h2>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-muted">
                  我們已收到你的「{form.topic}」需求{car ? `（${vehicleName(car)}）` : ''}，專人將於營業時間內致電 <span className="num font-medium text-ink">{form.phone}</span> 與你聯繫。
                </p>
                <p className="mt-2 text-xs text-subtle">※ 此為作品集示範，表單不會真的送出。</p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link to="/vehicles" className="btn-ink">
                    繼續看車
                  </Link>
                  <button type="button" onClick={reset} className="btn-line">
                    再填一份
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="rise space-y-6">
                <div className="flex items-baseline justify-between border-b-2 border-ink pb-4">
                  <h2 className="text-2xl font-bold">線上預約・詢問</h2>
                  <span className="eyebrow text-subtle">Inquiry Form</span>
                </div>

                {/* 詢問的車輛 */}
                <div>
                  <span className="mb-2 block text-sm font-medium">詢問車輛</span>
                  {car ? (
                    <div className="flex items-center gap-4 border border-ink p-3">
                      <img src={car.images[0]} alt="" className="h-14 w-20 object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold">
                          <span className="num">{car.year}</span> {vehicleName(car)}
                        </p>
                        <p className="num text-sm text-accent-700">{toWan(car.price)} 萬</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setParams({}, { replace: true })}
                        className="flex size-9 items-center justify-center text-subtle hover:text-ink"
                        aria-label="移除詢問車輛"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  ) : (
                    <span className="relative block">
                      <select
                        value=""
                        onChange={(e) => e.target.value && setParams({ car: e.target.value }, { replace: true })}
                        className="field appearance-none pr-9 text-muted"
                      >
                        <option value="">不指定車輛（選填）</option>
                        {vehicles
                          .filter((v) => v.status !== 'sold')
                          .map((v) => (
                            <option key={v.id} value={v.id}>
                              {v.year} {vehicleName(v)}｜{toWan(v.price)} 萬
                            </option>
                          ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-silver-500" />
                    </span>
                  )}
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="姓名" required error={errors.name}>
                    <input name="name" value={form.name} onChange={set('name')} autoComplete="name" className={`field ${errors.name ? 'field-error' : ''}`} placeholder="王小明" />
                  </Field>
                  <Field label="聯絡電話" required error={errors.phone}>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={set('phone')}
                      autoComplete="tel"
                      className={`field num ${errors.phone ? 'field-error' : ''}`}
                      placeholder="0912-345-678"
                    />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={set('email')}
                      autoComplete="email"
                      className={`field ${errors.email ? 'field-error' : ''}`}
                      placeholder="選填"
                    />
                  </Field>
                  <Field label="希望到店日期">
                    <input name="date" type="date" value={form.date} onChange={set('date')} min={new Date().toISOString().slice(0, 10)} className="field num" />
                  </Field>
                </div>

                <fieldset>
                  <legend className="mb-2 block text-sm font-medium">詢問項目</legend>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <label key={t} className="cursor-pointer">
                        <input type="radio" name="topic" value={t} checked={form.topic === t} onChange={set('topic')} className="peer sr-only" />
                        <span className="block rounded-full border border-ink/15 px-4 py-2 text-sm transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-ink">
                          {t}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <Field label="留言內容">
                  <textarea
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={set('message')}
                    className="field resize-y leading-7"
                    placeholder="想了解的車況、預算、方便聯絡的時段……"
                  />
                </Field>

                <div>
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
                    <input name="agree" type="checkbox" checked={form.agree} onChange={set('agree')} className="mt-0.5 size-4 accent-ink" />
                    我同意 MOTORBASE 使用以上資料與我聯繫，資料僅用於本次詢問，不會提供給第三方。
                  </label>
                  {errors.agree && <span className="mt-1.5 block pl-7 text-xs text-red-600">{errors.agree}</span>}
                </div>

                <button type="submit" disabled={sending} className="btn-ink w-full !py-4 sm:w-auto sm:!px-12">
                  {sending ? '送出中…' : '送出預約 →'}
                </button>
              </form>
            )}
          </div>

          {/* 聯絡資訊 */}
          <aside className="lg:col-span-4 lg:col-start-9">
            <ul className="border-t border-ink">
              {contacts.map(({ icon: Icon, label, value, sub, href, external }) => (
                <li key={label} className="border-b border-line">
                  <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className="group flex items-center gap-4 py-6">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mist transition group-hover:bg-accent">
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-subtle">{label}</span>
                      <span className="num block truncate text-lg font-bold">{value}</span>
                      <span className="block text-xs text-subtle">{sub}</span>
                    </span>
                    <ArrowUpRight className="size-5 text-silver-400 transition group-hover:text-ink" />
                  </a>
                </li>
              ))}
              <li className="flex gap-4 border-b border-line py-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mist">
                  <MapPin className="size-[18px]" />
                </span>
                <span>
                  <span className="block text-xs text-subtle">展示中心地址</span>
                  <span className="block text-lg font-bold">{site.address}</span>
                  <span className="block text-xs text-subtle">捷運文湖線 港墘站 步行約 8 分鐘・店內附停車位</span>
                </span>
              </li>
              <li className="flex gap-4 border-b border-line py-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mist">
                  <Clock className="size-[18px]" />
                </span>
                <span className="flex-1">
                  <span className="block text-xs text-subtle">營業時間</span>
                  {site.hours.map((h) => (
                    <span key={h.day} className="mt-1 flex justify-between gap-4 text-[15px]">
                      <span className="font-bold">{h.day}</span>
                      <span className="num text-muted">{h.time}</span>
                    </span>
                  ))}
                </span>
              </li>
            </ul>

            <div className="mt-8 bg-ink p-7 text-white">
              <p className="eyebrow text-silver-400">Line Official</p>
              <p className="mt-2 text-xl font-bold">最快的詢問方式</p>
              <p className="mt-2 text-sm leading-6 text-silver-300">加入 LINE 好友，直接傳車輛連結給我們，營業時間內 30 分鐘內回覆。</p>
              <a href={site.lineUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-[#06C755] py-3.5 text-sm font-semibold text-white transition hover:bg-[#05b34c]">
                <LineIcon className="size-4" />
                加入 LINE {site.lineId}
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Google Maps */}
      <section className="border-t border-line">
        <div className="relative h-[420px] bg-mist md:h-[520px]">
          <iframe
            title="MOTORBASE 展示中心地圖"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&z=16&hl=zh-TW&output=embed`}
            className="size-full grayscale-[85%] contrast-[1.05]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 md:top-1/2 md:right-auto md:bottom-auto md:left-12 md:-translate-y-1/2 md:p-0">
            <div className="pointer-events-auto max-w-sm bg-white p-7 shadow-2xl">
              <p className="eyebrow text-accent-700">Showroom</p>
              <p className="mt-2 text-xl font-bold">MOTORBASE 內湖展示中心</p>
              <p className="mt-2 text-sm text-muted">{site.address}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
                target="_blank"
                rel="noreferrer"
                className="eyebrow link-underline mt-5 pb-1 text-ink"
              >
                在 Google Maps 開啟 ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
