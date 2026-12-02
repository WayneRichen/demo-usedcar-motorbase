import { Clock, MapPin } from 'lucide-react'
import { PageHeader, SectionHeading, ArrowLink } from '../components/ui'
import { ContactCTA } from './Home'
import { site } from '../data/site'

const values = [
  {
    en: 'Transparency',
    title: '透明',
    desc: '鑑定報告、保養紀錄、車主數，所有資訊在你問之前就準備好。看不到的，我們不賣。',
  },
  {
    en: 'Honesty',
    title: '誠實',
    desc: '照片不修圖、不刻意避開瑕疵。小刮傷、輪框磨損都會標註清楚，讓你在現場不會有意外。',
  },
  {
    en: 'Long-term',
    title: '長期',
    desc: '我們希望你下一台車還來找我們。所以每一筆交易，都以十年後還能見面為標準。',
  },
]

const steps = [
  { en: 'Sourcing', title: '收車評估', desc: '只收一手車、原廠保養車與總代理車。進場前先由技師進行 200 項檢查，不合格直接退回。' },
  { en: 'Inspection', title: '第三方鑑定', desc: '委由第三方公證單位檢驗鈑件、底盤、引擎與電系，確認非事故、非泡水、里程未調整。' },
  { en: 'Reconditioning', title: '原廠級整備', desc: '更換耗材、全車美容與內裝消毒，整備項目與更換零件全部記錄在交車文件中。' },
  { en: 'Listing', title: '透明上架', desc: '實車拍攝、瑕疵標註、鑑定報告同步公開，網站上看到的就是現場的車。' },
  { en: 'Delivery', title: '交車與保固', desc: '專人說明車況與操作，代辦過戶、保險與貸款，交車即享 1 年保固。' },
]

const services = {
  pre: {
    en: 'Before You Buy',
    title: '售前服務',
    items: [
      ['預約賞車・試駕', '平日晚間與週日可預約，專人一對一接待。'],
      ['鑑定報告公開', '看車前就能先看報告，不用到現場才問。'],
      ['貸款規劃', '合作多家銀行與融資公司，協助試算月付與頭期款。'],
      ['舊車估價・收購', '以舊換新可直接折抵，估價透明不壓價。'],
      ['委託找車', '說出預算與需求，我們幫你在市場上找。'],
    ],
  },
  post: {
    en: 'After You Drive',
    title: '售後服務',
    items: [
      ['1 年保固', site.warranty + '，全台合作廠皆可維修。'],
      ['免費基礎保養', '交車後首次基礎保養免工資。'],
      ['24 小時道路救援', '保固期間拋錨免費拖吊。'],
      ['定期健檢提醒', '保養到期主動提醒，不用自己記。'],
      ['代辦過戶・保險', '過戶、驗車、保險一站處理。'],
    ],
  },
}

const gallery = [
  { src: 'images/extra/lot.jpg', alt: '展示中心戶外車位', className: 'md:col-span-2 md:row-span-2' },
  { src: 'images/articles/workshop.jpg', alt: '整備廠工具牆' },
  { src: 'images/extra/car-key.jpg', alt: '交車時遞交車鑰匙' },
  { src: 'images/articles/detail.jpg', alt: '整備完成的車輛細節' },
  { src: 'images/extra/showroom-3.jpg', alt: '明亮的室內展間' },
]

export default function About() {
  return (
    <>
      <PageHeader
        no="00"
        en="About MOTORBASE"
        title={<>我們不只賣車，<br />我們介紹車。</>}
        desc={`${site.founded} 年創立於台北內湖。十多年來，我們用同一套標準挑車、驗車、介紹車——因為每一台好車，都值得被認真介紹。`}
      />

      <div className="rise container-x mt-10 md:mt-14" style={{ '--delay': '240ms' }}>
        <div className="relative aspect-[16/9] overflow-hidden md:aspect-[21/9]">
          <img src="images/extra/showroom-1.jpg" alt="MOTORBASE 展示中心" className="kenburns size-full object-cover" />
        </div>
      </div>

      {/* 品牌故事 */}
      <section className="py-24 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading no="01" en="Our Story" title="品牌故事" />
            <p className="reveal num mt-10 text-[96px] leading-none font-extrabold tracking-tighter text-silver-200 md:text-[140px]">{site.founded}</p>
          </div>
          <div className="reveal space-y-6 text-[16px] leading-8 text-ink/80 lg:col-span-6 lg:col-start-7 lg:pt-16">
            <p className="text-xl leading-9 font-medium text-ink md:text-2xl md:leading-10">
              {site.founded} 年，兩位在原廠服務廠工作超過十年的技師，在內湖一間 30 坪的車庫裡成立了 MOTORBASE。
            </p>
            <p>
              他們看過太多被包裝得光鮮亮麗的事故車，也看過太多買家因為資訊不對等而吃虧。於是決定換一種方式賣車：
              每一台車都先經過自己的眼睛和第三方鑑定，再把所有資訊原原本本地交給買家。
            </p>
            <p>
              MOTOR 是車，BASE 是基地，也是基礎。我們希望這裡是愛車人的基地，而信任，是我們做生意的基礎。
              從第一年賣出 37 台車，到今天累積超過 1,280 位車主，這個標準從來沒有改變過。
            </p>
            <div className="pt-4">
              <ArrowLink to="/vehicles">看看我們的車</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* 經營理念 */}
      <section className="border-t border-line pb-24 md:pb-36">
        <div className="container-x">
          <div className="grid md:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.en} className={`reveal py-12 md:py-16 ${i > 0 ? 'border-t border-line md:border-t-0 md:border-l md:pl-10' : ''} ${i < 2 ? 'md:pr-10' : ''}`} style={{ '--delay': `${i * 100}ms` }}>
                <p className="eyebrow flex items-center gap-3 text-subtle">
                  <span className="text-accent-700">02.{i + 1}</span>
                  {v.en}
                </p>
                <h3 className="mt-6 text-5xl font-bold md:text-6xl">{v.title}</h3>
                <p className="mt-6 text-[15px] leading-7 text-muted">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 品質把關流程 */}
      <section className="bg-ink py-24 text-white md:py-36">
        <div className="container-x">
          <SectionHeading
            light
            no="03"
            en="Quality Process"
            title="車輛品質把關流程"
            desc="從收車到交車，每台車都要通過五道關卡。大約只有三成的評估車輛，最後能出現在我們的展間。"
          />
          <ol className="mt-16 grid gap-px bg-white/10 md:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.en} className="reveal group relative bg-ink p-7 transition duration-500 hover:bg-ink-3 md:pt-10" style={{ '--delay': `${i * 90}ms` }}>
                <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition duration-700 group-hover:scale-x-100" />
                <p className="num text-5xl font-extrabold text-white/15 transition group-hover:text-accent">0{i + 1}</p>
                <p className="eyebrow mt-8 text-silver-400">{s.en}</p>
                <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
                <p className="mt-4 text-sm leading-7 text-silver-300">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 售前與售後服務 */}
      <section className="py-24 md:py-36">
        <div className="container-x">
          <SectionHeading no="04" en="Services" title="售前與售後服務" desc="買車前把功課做足，買車後有人照顧。交車不是服務的終點。" />
          <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-10 lg:gap-20">
            {Object.values(services).map((g) => (
              <div key={g.en} className="reveal">
                <div className="flex items-baseline justify-between border-b-2 border-ink pb-4">
                  <h3 className="text-2xl font-bold">{g.title}</h3>
                  <span className="eyebrow text-subtle">{g.en}</span>
                </div>
                <ul>
                  {g.items.map(([t, d], i) => (
                    <li key={t} className="grid grid-cols-[40px_1fr] gap-2 border-b border-line py-5">
                      <span className="num pt-0.5 text-xs font-semibold text-accent-700">0{i + 1}</span>
                      <div>
                        <p className="font-bold">{t}</p>
                        <p className="mt-1 text-sm leading-6 text-muted">{d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 展示中心 */}
      <section className="bg-mist py-24 md:py-36">
        <div className="container-x">
          <SectionHeading
            no="05"
            en="Showroom"
            title="內湖展示中心"
            desc="600 坪室內展間可同時展示 30 台車，另設整備廠、客休區與獨立交車室。下雨天看車也不用撐傘。"
          />
          <div className="mt-14 grid auto-rows-[220px] gap-3 md:grid-cols-4 md:auto-rows-[240px]">
            {gallery.map((g, i) => (
              <div key={g.src} className={`reveal group overflow-hidden bg-silver-200 ${g.className ?? ''}`} style={{ '--delay': `${i * 70}ms` }}>
                <img src={g.src} alt={g.alt} loading="lazy" className="img-zoom size-full object-cover" />
              </div>
            ))}
          </div>
          <div className="reveal mt-10 grid gap-6 border-t border-ink/10 pt-8 text-sm sm:grid-cols-2 lg:grid-cols-3">
            <p className="flex gap-3">
              <MapPin className="size-5 shrink-0 text-accent-700" />
              <span>
                <span className="font-bold">{site.address}</span>
                <br />
                <span className="text-muted">{site.addressEn}</span>
              </span>
            </p>
            <p className="flex gap-3">
              <Clock className="size-5 shrink-0 text-accent-700" />
              <span>
                {site.hours.map((h) => (
                  <span key={h.day} className="block">
                    <span className="font-bold">{h.day}</span> <span className="num text-muted">{h.time}</span>
                  </span>
                ))}
              </span>
            </p>
            <div className="lg:text-right">
              <ArrowLink to="/contact">交通方式與預約</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
