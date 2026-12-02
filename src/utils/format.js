const nf = new Intl.NumberFormat('zh-TW')

export const formatNumber = (n) => nf.format(Math.round(Number(n) || 0))

export const formatPrice = (n) => `NT$ ${formatNumber(n)}`

/** 758000 → 75.8 */
export const toWan = (n) => {
  const wan = (Number(n) || 0) / 10000
  return wan % 1 === 0 ? String(wan) : wan.toFixed(1)
}

/** 35000 → 3.5 萬 km */
export const formatMileageShort = (n) => {
  n = Number(n) || 0
  return n >= 10000 ? `${toWan(n)} 萬 km` : `${formatNumber(n)} km`
}

export const formatDisplacement = (cc, fuel) => (fuel === '純電' || !Number(cc) ? '電動' : `${formatNumber(cc)} cc`)

export const formatDate = (iso, sep = '.') => {
  if (!iso) return '—'
  const d = new Date(iso)
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join(sep)
}

export const vehicleName = (v) => [v.brand, v.model].filter(Boolean).join(' ')

export const daysSince = (iso) => Math.floor((Date.now() - new Date(iso).getTime()) / 86400000)

/** 上架 7 天內視為新到 */
export const isNew = (v) => v.status === 'published' && daysSince(v.createdAt) <= 7

/** 文章閱讀時間（中文約每分鐘 400 字） */
export const readingTime = (html) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, '').length / 400))
