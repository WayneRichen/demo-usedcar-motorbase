import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Expand,
  Eye,
  Fuel,
  Gauge,
  MapPin,
  MessageSquare,
  Palette,
  Phone,
  Settings2,
} from 'lucide-react'
import { getVehicle, vehicles } from '../data/vehicles'
import { colorHex, VEHICLE_STATUS } from '../data/options'
import { site, telHref } from '../data/site'
import VehicleCard, { PhotoBadges } from '../components/VehicleCard'
import Lightbox from '../components/Lightbox'
import { LineIcon } from '../components/BrandIcons'
import { ArrowLink, SectionHeading } from '../components/ui'
import { formatDate, formatDisplacement, formatNumber, toWan, vehicleName } from '../utils/format'
import { useViewCount } from '../utils/views'
import NotFound from './NotFound'

/** 相關推薦：同品牌或價格相近（±35%），在售優先 */
function related(v) {
  const score = (x) =>
    (x.brand === v.brand ? 2 : 0) + (Math.abs(x.price - v.price) / v.price <= 0.35 ? 1 : 0) + (x.status === 'published' ? 0.5 : x.status === 'sold' ? -1 : 0)
  return vehicles
    .filter((x) => x.id !== v.id)
    .map((x) => ({ x, s: score(x) }))
    .sort((a, b) => b.s - a.s || b.x.views - a.x.views)
    .slice(0, 4)
    .map(({ x }) => x)
}

function Gallery({ v }) {
  const [active, setActive] = useState(0)
  const [box, setBox] = useState(null)
  const name = vehicleName(v)
  const n = v.images.length
  const go = (d) => setActive((a) => (a + d + n) % n)

  return (
    <div>
      <div className="group relative aspect-[3/2] overflow-hidden bg-mist">
        <button type="button" onClick={() => setBox(active)} className="block size-full cursor-zoom-in" aria-label="放大檢視照片">
          <img key={active} src={v.images[active]} alt={`${name}（第 ${active + 1} 張）`} className="size-full object-cover" />
        </button>
        <PhotoBadges vehicle={v} size="lg" />
        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute top-1/2 left-4 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow transition group-hover:opacity-100 hover:bg-accent focus-visible:opacity-100"
              aria-label="上一張"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute top-1/2 right-4 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow transition group-hover:opacity-100 hover:bg-accent focus-visible:opacity-100"
              aria-label="下一張"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
        <span className="num pointer-events-none absolute right-4 bottom-4 flex items-center gap-2 bg-ink/70 px-2.5 py-1.5 text-xs text-white backdrop-blur-sm">
          <Expand className="size-3.5" />
          {active + 1} / {n}
        </span>
      </div>
      {n > 1 && (
        <div className="no-scrollbar mt-3 grid grid-cols-5 gap-2 sm:gap-3">
          {v.images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setActive(i)}
              className={`relative aspect-[3/2] overflow-hidden transition ${i === active ? 'opacity-100' : 'opacity-50 hover:opacity-100'}`}
              aria-label={`第 ${i + 1} 張`}
              aria-current={i === active}
            >
              <img src={src} alt="" className="size-full object-cover" />
              <span className={`absolute inset-x-0 bottom-0 h-0.5 transition ${i === active ? 'bg-accent' : 'bg-transparent'}`} />
            </button>
          ))}
        </div>
      )}
      <Lightbox images={v.images} index={box} onChange={setBox} onClose={() => setBox(null)} alt={name} />
    </div>
  )
}

export default function VehicleDetail() {
  const { id } = useParams()
  const v = getVehicle(id)
  const views = useViewCount(v?.id, v?.views ?? 0)

  useEffect(() => {
    if (v) document.title = `${v.year} ${vehicleName(v)}｜MOTORBASE`
  }, [v])

  if (!v) return <NotFound />

  const name = vehicleName(v)
  const sold = v.status === 'sold'
  const status = VEHICLE_STATUS[v.status]
  const code = `MB-${v.id.toUpperCase()}`

  const specs = [
    { icon: Calendar, label: '出廠年份', value: `${v.year} 年` },
    { icon: Gauge, label: '里程數', value: `${formatNumber(v.mileage)} km` },
    { icon: Droplets, label: '排氣量', value: formatDisplacement(v.displacement, v.fuel) },
    { icon: Settings2, label: '變速系統', value: v.transmission },
    { icon: Fuel, label: '燃料類型', value: v.fuel },
    {
      icon: Palette,
      label: '車身顏色',
      value: (
        <span className="inline-flex items-center gap-2">
          <span className="size-3 rounded-full ring-1 ring-ink/15" style={{ background: colorHex(v.color) }} />
          {v.color}
        </span>
      ),
    },
  ]

  const fullSpecs = [
    ['品牌', v.brand],
    ['車型', v.model],
    ['出廠年份', `${v.year} 年`],
    ['行駛里程', `${formatNumber(v.mileage)} km`],
    ['排氣量', formatDisplacement(v.displacement, v.fuel)],
    ['變速系統', v.transmission],
    ['燃料類型', v.fuel],
    ['車身顏色', v.color],
    ['車輛編號', code],
    ['上架日期', formatDate(v.createdAt)],
    ['車輛狀態', status.label],
    ['售後保固', site.warranty],
  ]

  const checks = ['第三方公證鑑定報告', '非重大事故・非泡水書面保證', '里程保證・未調整', '原廠保養紀錄可查', '可協辦貸款與過戶']

  return (
    <>
      <div className="container-x pt-24 md:pt-28">
        {/* 麵包屑 */}
        <nav aria-label="麵包屑" className="flex items-center gap-2 text-xs text-subtle">
          <Link to="/" className="hover:text-ink">首頁</Link>
          <span>/</span>
          <Link to="/vehicles" className="hover:text-ink">嚴選車輛</Link>
          <span>/</span>
          <span className="truncate text-ink">{name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-5 lg:gap-12">
          {/* 相簿 */}
          <div className="rise lg:col-span-3">
            <Gallery key={v.id} v={v} />
          </div>

          {/* 資訊 */}
          <div className="rise lg:col-span-2" style={{ '--delay': '120ms' }}>
            <div className="lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <p className="eyebrow text-accent-700">{v.brand}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle">
                  <span className={`size-1.5 rounded-full ${status.dot}`} />
                  {status.label} {status.en}
                </span>
              </div>
              <h1 className="mt-3 text-3xl leading-tight font-bold tracking-tight md:text-[40px]">
                <span className="num">{v.year}</span> {name}
              </h1>

              <div className="mt-6 flex items-end justify-between border-y border-line py-5">
                <div>
                  <p className="text-xs text-subtle">{sold ? '成交價' : '售價'}</p>
                  <p className={`num mt-1 font-bold tracking-tight ${sold ? 'text-silver-400 line-through decoration-2' : 'text-accent-600'}`}>
                    <span className="mr-1 text-base font-semibold">NT$</span>
                    <span className="text-4xl md:text-[44px]">{formatNumber(v.price)}</span>
                  </p>
                </div>
                <div className="text-right text-xs text-subtle">
                  <p className="num">約 {toWan(v.price)} 萬</p>
                  <p className="num mt-1 inline-flex items-center gap-1">
                    <Eye className="size-3.5" />
                    {formatNumber(views)} 次瀏覽
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3 lg:grid-cols-2">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-white p-4">
                    <p className="flex items-center gap-1.5 text-xs text-subtle">
                      <Icon className="size-3.5" />
                      {label}
                    </p>
                    <p className="num mt-1.5 text-[15px] font-semibold">{value}</p>
                  </div>
                ))}
              </div>

              {sold ? (
                <div className="mt-6 bg-mist p-6 text-center">
                  <p className="font-bold">此車已售出・感謝車主支持</p>
                  <p className="mt-1 text-sm text-muted">歡迎參考其他在售車輛，或委託我們幫你找同款車。</p>
                  <Link to="/vehicles?hideSold=1" className="btn-ink mt-5">
                    看其他在售車輛
                  </Link>
                </div>
              ) : (
                <div className="mt-6 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <a href={telHref()} className="btn-accent num !py-4">
                      <Phone className="size-4" />
                      {site.phone}
                    </a>
                    <a href={site.lineUrl} target="_blank" rel="noreferrer" className="inline-flex py-4 items-center justify-center gap-2 rounded-[3px] bg-[#06C755] text-sm font-semibold text-white transition hover:bg-[#05b34c]">
                      <LineIcon className="size-4" />
                      LINE 詢問
                    </a>
                  </div>
                  <Link to={`/contact?car=${v.id}`} className="btn-line w-full">
                    <MessageSquare className="size-4" />
                    {v.status === 'reserved' ? '預訂中，登記候補' : '線上預約賞車'}
                  </Link>
                </div>
              )}

              <p className="mt-5 flex items-center gap-1.5 text-xs text-subtle">
                <MapPin className="size-3.5" />
                展示中心：{site.address}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 詳細介紹 + 規格 */}
      <div className="container-x mt-20 md:mt-28">
        <div className="h-px bg-line" />
      </div>
      <section className="container-x grid gap-14 pt-16 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-subtle">
            <span className="text-accent-700">01</span>
            <span className="h-px w-8 bg-ink/20" />
            Overview
          </p>
          <h2 className="mt-4 text-2xl font-bold md:text-3xl">車況說明</h2>
          <p className="mt-6 text-[16px] leading-8 whitespace-pre-line text-ink/80">{v.description}</p>

          <ul className="mt-10 space-y-3">
            {checks.map((c) => (
              <li key={c} className="flex items-center gap-3 text-sm">
                <span className="flex size-5 items-center justify-center rounded-full bg-ink text-accent">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow flex items-center gap-3 text-subtle">
            <span className="text-accent-700">02</span>
            <span className="h-px w-8 bg-ink/20" />
            Specifications
          </p>
          <h2 className="mt-4 text-2xl font-bold md:text-3xl">車輛規格</h2>
          <dl className="mt-6 border-t border-ink">
            {fullSpecs.map(([k, val]) => (
              <div key={k} className="grid grid-cols-[120px_1fr] border-b border-line py-4 text-[15px]">
                <dt className="text-subtle">{k}</dt>
                <dd className="num font-medium">{val}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 相關推薦 */}
      <section className="mt-24 bg-mist py-20 md:mt-32 md:py-28">
        <div className="container-x">
          <SectionHeading no="03" en="You May Also Like" title="相關推薦車輛" action={<ArrowLink to="/vehicles">查看全部車輛</ArrowLink>} />
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related(v).map((x, i) => (
              <VehicleCard key={x.id} vehicle={x} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* 手機底部詢問列 */}
      {!sold && (
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-3 backdrop-blur md:hidden">
          <a href={telHref()} className="btn-accent !py-3">
            <Phone className="size-4" />
            來電詢問
          </a>
          <a href={site.lineUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-[3px] bg-[#06C755] py-3 text-sm font-semibold text-white">
            <LineIcon className="size-4" />
            LINE 詢問
          </a>
        </div>
      )}
      {!sold && <div className="h-16 md:hidden" />}
    </>
  )
}
