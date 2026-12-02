import { Link } from 'react-router-dom'
import { ClipboardCheck, Droplets, FileText, ShieldCheck } from 'lucide-react'
import { vehicles } from '../data/vehicles'
import { articles } from '../data/articles'
import { promises, site, telHref } from '../data/site'
import VehicleCard, { PhotoBadges } from '../components/VehicleCard'
import ArticleCard from '../components/ArticleCard'
import { ArrowLink, SectionHeading } from '../components/ui'
import { LineIcon } from '../components/BrandIcons'
import { formatMileageShort, toWan, vehicleName } from '../utils/format'

const ICONS = { inspection: ClipboardCheck, clean: Droplets, records: FileText, warranty: ShieldCheck }

const onSale = vehicles.filter((v) => v.status !== 'sold')
const latest = [...onSale].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4)
const featured = onSale
  .filter((v) => v.status === 'published' && !latest.includes(v))
  .sort((a, b) => b.views - a.views)
  .slice(0, 3)
const years = new Date().getFullYear() - site.founded

/* ---------------- Hero ---------------- */
function Hero() {
  const stats = [
    { value: onSale.length, unit: '台', label: '現場在庫車輛' },
    { value: '1,280', unit: '+', label: '累積成交台數' },
    { value: '100', unit: '%', label: '第三方鑑定' },
    { value: years, unit: '年', label: '專注中古車' },
  ]
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      <img src="images/extra/hero.jpg" alt="黑色 Porsche Panamera 行駛於道路" className="kenburns absolute inset-0 size-full object-cover object-[70%_center]" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-ink/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />

      <div className="container-x relative flex flex-1 flex-col justify-end pt-32 pb-10 md:pb-14">
        <p className="eyebrow rise flex items-center gap-3 text-silver-300">
          <span className="h-px w-10 bg-accent" />
          Certified Pre-owned · Taipei
        </p>
        <h1 className="rise mt-6 max-w-4xl text-[34px] leading-[1.12] font-bold tracking-tight min-[400px]:text-[38px] sm:text-6xl lg:text-[88px]" style={{ '--delay': '120ms' }}>
          每一台好車，
          <br />
          <span className="whitespace-nowrap">
            都值得被<span className="text-accent">認真</span>介紹。
          </span>
        </h1>
        <p className="rise mt-6 max-w-lg text-base leading-8 text-silver-300 md:text-lg" style={{ '--delay': '240ms' }}>
          第三方鑑定、保養紀錄全公開、非事故非泡水書面保證。
          <br className="hidden sm:block" />
          我們只賣自己也願意開回家的車。
        </p>
        <div className="rise mt-10 flex flex-wrap gap-3" style={{ '--delay': '360ms' }}>
          <Link to="/vehicles" className="btn-accent">
            瀏覽在庫車輛 →
          </Link>
          <Link to="/contact" className="btn-line-light">
            預約賞車
          </Link>
        </div>

        <dl className="rise mt-16 grid grid-cols-2 border-t border-white/15 md:mt-24 md:grid-cols-4" style={{ '--delay': '480ms' }}>
          {stats.map((s, i) => (
            <div key={s.label} className={`pt-6 pb-2 ${i % 2 ? 'pl-6' : ''} md:pl-0 ${i > 0 ? 'md:border-l md:border-white/15 md:pl-8' : ''}`}>
              <dd className="num text-3xl font-bold md:text-4xl">
                {s.value}
                <span className="ml-1 text-base font-medium text-silver-400">{s.unit}</span>
              </dd>
              <dt className="mt-1 text-xs tracking-wide text-silver-400">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="absolute right-8 bottom-10 hidden flex-col items-center gap-3 lg:flex">
        <span className="eyebrow text-silver-400 [writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <span className="scrollcue absolute inset-0 bg-white" />
        </span>
      </div>
    </section>
  )
}

/* ---------------- 品牌理念 ---------------- */
function Philosophy() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading no="01" en="Our Philosophy" title={<>買車不該靠運氣，<br />而是靠資訊。</>} />
          <p className="reveal mt-8 text-[15px] leading-8 text-muted">
            中古車最讓人不安的，是看不見的部分。MOTORBASE 把每一台車的來歷、鑑定結果與保養紀錄攤在陽光下——
            你看到的照片就是現場的車，你聽到的車況就是報告上寫的車況。
          </p>
          <div className="reveal mt-10">
            <ArrowLink to="/about">認識 MOTORBASE</ArrowLink>
          </div>
        </div>

        <div className="grid gap-px self-start bg-line sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          {promises.map((p, i) => {
            const Icon = ICONS[p.key]
            return (
              <div key={p.key} className="reveal group bg-paper p-8 transition duration-500 hover:bg-ink md:p-10" style={{ '--delay': `${i * 80}ms` }}>
                <div className="flex items-start justify-between">
                  <Icon className="size-7 stroke-[1.4] text-ink transition group-hover:text-accent" />
                  <span className="num text-xs font-semibold text-silver-400">0{i + 1}</span>
                </div>
                <p className="eyebrow mt-10 text-subtle transition group-hover:text-silver-400">{p.en}</p>
                <h3 className="mt-2 text-xl font-bold transition group-hover:text-white">{p.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted transition group-hover:text-silver-300">{p.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 精選車輛 ---------------- */
function FeatureBig({ v }) {
  return (
    <Link to={`/vehicles/${v.id}`} className="group reveal relative block overflow-hidden bg-ink lg:row-span-2">
      <div className="aspect-[4/3] lg:aspect-auto lg:h-full">
        <img src={v.images[0]} alt={vehicleName(v)} className="img-zoom size-full object-cover opacity-90" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent" />
      <PhotoBadges vehicle={v} size="lg" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-10">
        <p className="eyebrow text-silver-300">{v.brand}</p>
        <h3 className="mt-2 text-2xl font-bold md:text-4xl">{v.model}</h3>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <p className="num text-sm text-silver-300">
            {v.year}　/　{formatMileageShort(v.mileage)}　/　{v.transmission}
          </p>
          <p className="num font-bold text-accent">
            <span className="text-3xl md:text-4xl">{toWan(v.price)}</span>
            <span className="ml-1">萬</span>
          </p>
        </div>
      </div>
    </Link>
  )
}

function FeatureSmall({ v, delay }) {
  return (
    <Link to={`/vehicles/${v.id}`} className="group reveal grid bg-mist sm:grid-cols-[1.1fr_1fr]" style={{ '--delay': `${delay}ms` }}>
      <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto">
        <img src={v.images[0]} alt={vehicleName(v)} loading="lazy" className="img-zoom absolute inset-0 size-full object-cover" />
      </div>
      <div className="flex flex-col p-6 md:p-8">
        <p className="eyebrow text-subtle">{v.brand}</p>
        <h3 className="mt-2 text-lg leading-snug font-bold transition group-hover:text-accent-700 md:text-xl">{v.model}</h3>
        <p className="num mt-2 text-[13px] text-muted">
          {v.year}　/　{formatMileageShort(v.mileage)}
        </p>
        <p className="num mt-auto pt-8 font-bold text-accent-600">
          <span className="text-2xl">{toWan(v.price)}</span>
          <span className="ml-1 text-sm">萬</span>
        </p>
      </div>
    </Link>
  )
}

function Featured() {
  const [big, ...rest] = featured
  return (
    <section className="bg-paper pb-24 md:pb-36">
      <div className="container-x">
        <SectionHeading
          no="02"
          en="Featured Vehicles"
          title="本月精選"
          desc="從在庫車輛中挑出最受關注的幾台，每一台都附完整鑑定報告。"
          action={<ArrowLink to="/vehicles?sort=views">看最熱門車款</ArrowLink>}
        />
        <div className="mt-14 grid gap-4 lg:grid-cols-2 lg:grid-rows-2">
          <FeatureBig v={big} />
          {rest.map((v, i) => (
            <FeatureSmall key={v.id} v={v} delay={(i + 1) * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 品牌跑馬燈 ---------------- */
function BrandMarquee() {
  const brands = [...new Set(vehicles.map((v) => v.brand))]
  const row = [...brands, ...brands]
  return (
    <div className="overflow-hidden border-y border-white/10 bg-ink py-7" aria-hidden="true">
      <div className="marquee flex w-max gap-14">
        {[...row, ...row].map((b, i) => (
          <span key={i} className="flex items-center gap-14 text-2xl font-extrabold tracking-[0.12em] whitespace-nowrap text-white/25 uppercase md:text-3xl">
            {b}
            <span className="size-1.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------- 最新上架 ---------------- */
function Latest() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          no="03"
          en="New Arrivals"
          title="最新上架"
          desc="剛完成整備與鑑定的車輛，好車通常不會等太久。"
          action={<ArrowLink to="/vehicles">查看全部車輛</ArrowLink>}
        />
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {latest.map((v, i) => (
            <VehicleCard key={v.id} vehicle={v} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 最新文章 ---------------- */
function Journal() {
  return (
    <section className="bg-mist py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          no="04"
          en="Journal"
          title="最新消息與購車知識"
          desc="驗車重點、保養知識與店內消息，買車前先做好功課。"
          action={<ArrowLink to="/articles">所有文章</ArrowLink>}
        />
        <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {articles.slice(0, 3).map((a, i) => (
            <ArticleCard key={a.id} article={a} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- 聯絡 CTA ---------------- */
export function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <img src="images/extra/showroom-3.jpg" alt="" className="absolute inset-0 size-full object-cover opacity-45" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <div className="container-x relative grid gap-12 py-24 md:py-32 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="eyebrow reveal flex items-center gap-3 text-silver-300">
            <span className="h-px w-10 bg-accent" />
            Visit Our Showroom
          </p>
          <h2 className="reveal mt-6 text-4xl leading-tight font-bold tracking-tight md:text-6xl">
            親自來看看，
            <br />
            再決定也不遲。
          </h2>
          <p className="reveal mt-6 max-w-md text-[15px] leading-7 text-silver-300">
            預約賞車可安排專人接待與試駕，平日晚間與週日也能預約。有任何問題，歡迎直接打電話或加 LINE。
          </p>
        </div>
        <div className="reveal grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          <Link to="/contact" className="btn-accent justify-between !py-5">
            線上預約賞車 <span>→</span>
          </Link>
          <a href={telHref()} className="btn-line-light num justify-between !py-5">
            {site.phone} <span>→</span>
          </a>
          <a href={site.lineUrl} target="_blank" rel="noreferrer" className="btn-line-light justify-between !py-5">
            <span className="flex items-center gap-2">
              <LineIcon className="size-4" /> LINE {site.lineId}
            </span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Philosophy />
      <Featured />
      <BrandMarquee />
      <Latest />
      <Journal />
      <ContactCTA />
    </>
  )
}
