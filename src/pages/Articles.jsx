import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { articles, ARTICLE_CATEGORIES } from '../data/articles'
import ArticleCard from '../components/ArticleCard'
import { PageHeader } from '../components/ui'

export default function Articles() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') ?? ''
  const qParam = params.get('q') ?? ''
  const [q, setQ] = useState(qParam)

  const set = (patch) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
        return next
      },
      { replace: true },
    )

  useEffect(() => {
    if (q === qParam) return
    const t = setTimeout(() => set({ q }), 250)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q])

  const result = useMemo(() => {
    const k = qParam.trim().toLowerCase()
    return articles.filter(
      (a) => (!cat || a.category === cat) && (!k || [a.title, a.excerpt, a.content.replace(/<[^>]+>/g, '')].join(' ').toLowerCase().includes(k)),
    )
  }, [cat, qParam])

  const tabs = [{ value: '', label: '全部', n: articles.length }, ...ARTICLE_CATEGORIES.map((c) => ({ value: c, label: c, n: articles.filter((a) => a.category === c).length }))]
  const [first, ...rest] = result
  const showFeatured = !cat && !qParam && first

  return (
    <>
      <PageHeader no="02" en="Journal" title="最新消息" desc="驗車重點、保養知識、車款介紹與店內活動。買車之前，先讀一讀。">
        <div className="rise mt-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between" style={{ '--delay': '240ms' }}>
          <div className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 md:mx-0 md:px-0" role="tablist" aria-label="文章分類">
            {tabs.map((t) => (
              <button
                key={t.value || 'all'}
                type="button"
                role="tab"
                aria-selected={cat === t.value}
                onClick={() => set({ cat: t.value })}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${cat === t.value ? 'bg-ink text-white' : 'text-muted hover:bg-mist hover:text-ink'}`}
              >
                {t.label}
                <span className={`num ml-1.5 text-xs ${cat === t.value ? 'text-silver-400' : 'text-silver-500'}`}>{t.n}</span>
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 border-b border-ink/30 pb-2 focus-within:border-ink md:w-72">
            <Search className="size-4 shrink-0 text-subtle" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜尋文章" aria-label="搜尋文章" className="w-full bg-transparent text-sm outline-none placeholder:text-silver-500" />
          </label>
        </div>
      </PageHeader>

      <section className="container-x py-16 md:py-24">
        {result.length === 0 ? (
          <div className="py-24 text-center">
            <p className="eyebrow text-subtle">No Results</p>
            <p className="mt-3 text-2xl font-bold">找不到相關文章</p>
            <button
              type="button"
              onClick={() => {
                setQ('')
                setParams({}, { replace: true })
              }}
              className="btn-ink mt-8"
            >
              顯示全部文章
            </button>
          </div>
        ) : (
          <>
            {showFeatured && (
              <div className="mb-20 border-b border-line pb-20">
                <ArticleCard article={first} featured />
              </div>
            )}
            <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {(showFeatured ? rest : result).map((a, i) => (
                <ArticleCard key={a.id} article={a} delay={(i % 3) * 80} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  )
}
