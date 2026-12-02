import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown, LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react'
import { vehicles } from '../data/vehicles'
import { DISPLACEMENT_OPTIONS, FUELS, MILEAGE_OPTIONS, SORT_OPTIONS, TRANSMISSIONS, YEAR_OPTIONS } from '../data/options'
import VehicleCard from '../components/VehicleCard'
import { PageHeader, Select } from '../components/ui'
import { getViews } from '../utils/views'
import { vehicleName } from '../utils/format'

const FILTER_KEYS = ['q', 'brand', 'min', 'max', 'year', 'mileage', 'cc', 'trans', 'fuel']

const brandOptions = Object.entries(
  vehicles.reduce((acc, v) => ({ ...acc, [v.brand]: (acc[v.brand] || 0) + 1 }), {}),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([b, n]) => ({ value: b, label: `${b}（${n}）` }))

const present = (list, key) => list.filter((x) => vehicles.some((v) => v[key] === x)).map((x) => ({ value: x, label: x }))
const transOptions = present(TRANSMISSIONS, 'transmission')
const fuelOptions = present(FUELS, 'fuel')

function applyFilters(list, f) {
  const q = f.q.trim().toLowerCase()
  const min = f.min !== '' ? Number(f.min) * 10000 : null
  const max = f.max !== '' ? Number(f.max) * 10000 : null
  const cc = DISPLACEMENT_OPTIONS.find((o) => o.value === f.cc)
  return list.filter(
    (v) =>
      (!q || [vehicleName(v), v.description, v.color, v.fuel, String(v.year)].join(' ').toLowerCase().includes(q)) &&
      (!f.brand || v.brand === f.brand) &&
      (min === null || v.price >= min) &&
      (max === null || v.price <= max) &&
      (!f.year || v.year >= Number(f.year)) &&
      (!f.mileage || v.mileage <= Number(f.mileage)) &&
      (!cc || cc.test(Number(v.displacement))) &&
      (!f.trans || v.transmission === f.trans) &&
      (!f.fuel || v.fuel === f.fuel) &&
      (!f.hideSold || v.status !== 'sold'),
  )
}

const SORTERS = {
  latest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  views: (a, b) => getViews(b.id, b.views) - getViews(a.id, a.views),
}

function sortList(list, sort) {
  const by = SORTERS[sort] ?? SORTERS.latest
  // 已售出的車固定排在最後，作為成交實績
  return [...list].sort((a, b) => (a.status === 'sold') - (b.status === 'sold') || by(a, b))
}

/* ---------------- 篩選面板 ---------------- */
function FilterPanel({ f, set, onClear, activeCount }) {
  const [min, setMin] = useState(f.min)
  const [max, setMax] = useState(f.max)
  useEffect(() => setMin(f.min), [f.min])
  useEffect(() => setMax(f.max), [f.max])

  const commitPrice = () => set({ min: min.replace(/[^\d.]/g, ''), max: max.replace(/[^\d.]/g, '') })

  return (
    <div className="space-y-5">
      <Select label="品牌" value={f.brand} onChange={(v) => set({ brand: v })} options={brandOptions} placeholder="全部品牌" />

      <div>
        <span className="mb-1.5 block text-xs font-medium text-subtle">價格區間（萬）</span>
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            commitPrice()
          }}
        >
          <input
            inputMode="decimal"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            onBlur={commitPrice}
            placeholder="Min"
            aria-label="最低價格（萬）"
            className={`field num ${f.min ? 'border-ink' : ''}`}
          />
          <span className="text-silver-400">–</span>
          <input
            inputMode="decimal"
            value={max}
            onChange={(e) => setMax(e.target.value)}
            onBlur={commitPrice}
            placeholder="Max"
            aria-label="最高價格（萬）"
            className={`field num ${f.max ? 'border-ink' : ''}`}
          />
          <button type="submit" className="sr-only">
            套用價格
          </button>
        </form>
      </div>

      <Select label="出廠年份" value={f.year} onChange={(v) => set({ year: v })} options={YEAR_OPTIONS} />
      <Select label="里程數" value={f.mileage} onChange={(v) => set({ mileage: v })} options={MILEAGE_OPTIONS} />
      <Select label="排氣量" value={f.cc} onChange={(v) => set({ cc: v })} options={DISPLACEMENT_OPTIONS} />
      <Select label="變速系統" value={f.trans} onChange={(v) => set({ trans: v })} options={transOptions} />
      <Select label="燃料類型" value={f.fuel} onChange={(v) => set({ fuel: v })} options={fuelOptions} />

      <label className="flex cursor-pointer items-center justify-between border-t border-line pt-5 text-sm">
        隱藏已售出車輛
        <span className="relative">
          <input type="checkbox" className="peer sr-only" checked={f.hideSold} onChange={(e) => set({ hideSold: e.target.checked ? '1' : '' })} />
          <span className="block h-6 w-11 rounded-full bg-silver-300 transition peer-checked:bg-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent" />
          <span className="absolute top-1 left-1 size-4 rounded-full bg-white transition peer-checked:translate-x-5" />
        </span>
      </label>

      {activeCount > 0 && (
        <button type="button" onClick={onClear} className="btn-line w-full">
          清除全部條件（{activeCount}）
        </button>
      )}
    </div>
  )
}

/* ---------------- 頁面 ---------------- */
export default function Vehicles() {
  const [params, setParams] = useSearchParams()
  const [drawer, setDrawer] = useState(false)

  const f = useMemo(() => {
    const o = Object.fromEntries(FILTER_KEYS.map((k) => [k, params.get(k) ?? '']))
    o.hideSold = params.get('hideSold') === '1'
    return o
  }, [params])
  const sort = params.get('sort') || 'latest'
  const view = params.get('view') === 'list' ? 'list' : 'grid'

  const [q, setQ] = useState(f.q)
  useEffect(() => setQ(f.q), [f.q])

  const set = (patch) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        Object.entries(patch).forEach(([k, v]) => (v === '' || v == null ? next.delete(k) : next.set(k, v)))
        return next
      },
      { replace: true },
    )

  // 搜尋輸入防抖
  useEffect(() => {
    if (q === f.q) return
    const t = setTimeout(() => set({ q }), 250)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    return () => (document.body.style.overflow = '')
  }, [drawer])

  const result = useMemo(() => sortList(applyFilters(vehicles, f), sort), [f, sort])

  // 已選條件 chips
  const label = (opts, v) => opts.find((o) => o.value === v)?.label ?? v
  const chips = [
    f.q && { key: 'q', text: `「${f.q}」` },
    f.brand && { key: 'brand', text: f.brand },
    (f.min || f.max) && { key: ['min', 'max'], text: `${f.min || 0} – ${f.max || '∞'} 萬` },
    f.year && { key: 'year', text: label(YEAR_OPTIONS, f.year) },
    f.mileage && { key: 'mileage', text: label(MILEAGE_OPTIONS, f.mileage) },
    f.cc && { key: 'cc', text: label(DISPLACEMENT_OPTIONS, f.cc) },
    f.trans && { key: 'trans', text: f.trans },
    f.fuel && { key: 'fuel', text: f.fuel },
    f.hideSold && { key: 'hideSold', text: '隱藏已售出' },
  ].filter(Boolean)

  const clearAll = () => {
    const next = new URLSearchParams()
    if (params.get('sort')) next.set('sort', sort)
    if (view === 'list') next.set('view', 'list')
    setParams(next, { replace: true })
    setQ('')
  }
  const removeChip = (key) => set(Object.fromEntries([key].flat().map((k) => [k, ''])))
  const activeCount = chips.length

  const counts = {
    available: vehicles.filter((v) => v.status === 'published').length,
    reserved: vehicles.filter((v) => v.status === 'reserved').length,
    sold: vehicles.filter((v) => v.status === 'sold').length,
  }

  return (
    <>
      <PageHeader
        no="01"
        en="Vehicles"
        title="嚴選車輛"
        desc={`目前在售 ${counts.available} 台、已預訂 ${counts.reserved} 台。每台車皆附第三方鑑定報告，已售出車輛保留作為成交實績。`}
      >
        <div className="rise mt-10 flex items-center gap-3 border-b-2 border-ink pb-3" style={{ '--delay': '240ms' }}>
          <Search className="size-5 shrink-0 text-ink" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜尋品牌、車款、關鍵字，例如：Porsche、油電、一手車"
            aria-label="搜尋車輛"
            className="w-full bg-transparent text-lg outline-none placeholder:text-silver-400 md:text-xl"
          />
        </div>
      </PageHeader>

      <section className="container-x py-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr] xl:gap-14">
          {/* 桌機篩選 */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="eyebrow mb-6 flex items-center gap-2 text-ink">
                <SlidersHorizontal className="size-3.5" /> Filter
              </p>
              <FilterPanel f={f} set={set} onClear={clearAll} activeCount={activeCount} />
            </div>
          </aside>

          <div>
            {/* 工具列 */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
              <p className="text-sm text-muted">
                共 <span className="num text-xl font-bold text-ink">{result.length}</span> 台車輛
              </p>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setDrawer(true)} className="btn-line !px-4 !py-2.5 lg:hidden">
                  <SlidersHorizontal className="size-4" />
                  篩選{activeCount > 0 && <span className="num ml-0.5 rounded-full bg-ink px-1.5 text-[11px] text-white">{activeCount}</span>}
                </button>
                <label className="relative">
                  <span className="sr-only">排序方式</span>
                  <select value={sort} onChange={(e) => set({ sort: e.target.value === 'latest' ? '' : e.target.value })} className="field appearance-none !py-2.5 pr-9 font-medium">
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-silver-500" />
                </label>
                <div className="hidden border border-line p-0.5 sm:flex" role="group" aria-label="顯示方式">
                  {[
                    { v: 'grid', icon: LayoutGrid, label: '格狀顯示' },
                    { v: 'list', icon: List, label: '列表顯示' },
                  ].map(({ v, icon: Icon, label: l }) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => set({ view: v === 'grid' ? '' : v })}
                      aria-label={l}
                      aria-pressed={view === v}
                      className={`flex size-9 items-center justify-center transition ${view === v ? 'bg-ink text-white' : 'text-subtle hover:text-ink'}`}
                    >
                      <Icon className="size-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {chips.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {chips.map((c) => (
                  <button
                    key={String(c.key)}
                    type="button"
                    onClick={() => removeChip(c.key)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1.5 text-xs font-medium transition hover:border-ink"
                  >
                    {c.text}
                    <X className="size-3" />
                  </button>
                ))}
                <button type="button" onClick={clearAll} className="ml-1 text-xs text-accent-700 underline underline-offset-4">
                  全部清除
                </button>
              </div>
            )}

            {result.length === 0 ? (
              <div className="py-28 text-center">
                <p className="eyebrow text-subtle">No Results</p>
                <p className="mt-3 text-2xl font-bold">找不到符合條件的車輛</p>
                <p className="mt-3 text-sm text-muted">試著放寬篩選條件，或直接告訴我們你想找的車，我們幫你找。</p>
                <div className="mt-8 flex justify-center gap-3">
                  <button type="button" onClick={clearAll} className="btn-ink">
                    清除條件
                  </button>
                  <a href="#/contact" className="btn-line">
                    委託找車
                  </a>
                </div>
              </div>
            ) : view === 'grid' ? (
              <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
                {result.map((v, i) => (
                  <VehicleCard key={v.id} vehicle={v} delay={(i % 3) * 70} />
                ))}
              </div>
            ) : (
              <div className="mt-2">
                {result.map((v) => (
                  <VehicleCard key={v.id} vehicle={v} view="list" />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 手機篩選抽屜 */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${drawer ? 'visible' : 'invisible'}`} role="dialog" aria-modal="true" aria-label="篩選條件">
        <div className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${drawer ? 'opacity-100' : 'opacity-0'}`} onClick={() => setDrawer(false)} />
        <div
          className={`absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-white transition-transform duration-500 ease-(--ease-out-expo) ${
            drawer ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <p className="font-bold">篩選條件</p>
            <button type="button" onClick={() => setDrawer(false)} className="-mr-2 flex size-10 items-center justify-center" aria-label="關閉">
              <X className="size-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">
            <FilterPanel f={f} set={set} onClear={clearAll} activeCount={activeCount} />
          </div>
          <div className="border-t border-line p-5">
            <button type="button" onClick={() => setDrawer(false)} className="btn-ink w-full">
              顯示 {result.length} 台車輛
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
