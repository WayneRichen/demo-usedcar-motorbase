// 與後台一致的選項定義，加上前台篩選用的區間
export const COLORS = {
  白色: '#f8fafc',
  黑色: '#0f172a',
  銀色: '#cbd5e1',
  灰色: '#64748b',
  藍色: '#1d4ed8',
  紅色: '#dc2626',
  橘色: '#f97316',
  黃色: '#facc15',
  綠色: '#15803d',
  棕色: '#78350f',
}
export const colorHex = (name) => COLORS[name] ?? '#e2e8f0'

export const TRANSMISSIONS = ['自排', '手自排', '手排', 'CVT 無段變速', '雙離合', '電動單速']
export const FUELS = ['汽油', '柴油', '油電混合', '插電式油電', '純電']

export const VEHICLE_STATUS = {
  published: { label: '在售', en: 'Available', dot: 'bg-emerald-500' },
  reserved: { label: '已預訂', en: 'Reserved', dot: 'bg-amber-400' },
  sold: { label: '已售出', en: 'Sold', dot: 'bg-silver-400' },
}

/** 出廠年份：○○ 年（含）以後 */
export const YEAR_OPTIONS = [2022, 2021, 2020, 2019, 2018].map((y) => ({ value: String(y), label: `${y} 年（含）以後` }))

/** 里程數：○ 萬公里以內 */
export const MILEAGE_OPTIONS = [10000, 30000, 50000, 100000].map((m) => ({ value: String(m), label: `${m / 10000} 萬公里以內` }))

/** 排氣量區間 */
export const DISPLACEMENT_OPTIONS = [
  { value: 'ev', label: '電動車', test: (cc) => !cc },
  { value: '1600', label: '1,600 cc 以下', test: (cc) => cc > 0 && cc <= 1600 },
  { value: '2000', label: '1,601 – 2,000 cc', test: (cc) => cc > 1600 && cc <= 2000 },
  { value: '3000', label: '2,001 – 3,000 cc', test: (cc) => cc > 2000 && cc <= 3000 },
  { value: '3001', label: '3,000 cc 以上', test: (cc) => cc > 3000 },
]

export const SORT_OPTIONS = [
  { value: 'latest', label: '最新上架' },
  { value: 'price-asc', label: '價格由低至高' },
  { value: 'price-desc', label: '價格由高至低' },
  { value: 'views', label: '瀏覽次數最高' },
]
