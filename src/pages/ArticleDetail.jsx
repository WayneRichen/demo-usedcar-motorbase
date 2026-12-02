import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Clock, Eye, Link2 } from 'lucide-react'
import { articles, getArticle } from '../data/articles'
import ArticleCard from '../components/ArticleCard'
import { FacebookIcon, LineIcon } from '../components/BrandIcons'
import { ArrowLink, SectionHeading } from '../components/ui'
import { useToast } from '../components/Layout'
import { formatDate, formatNumber, readingTime } from '../utils/format'
import { useViewCount } from '../utils/views'
import NotFound from './NotFound'

function Share({ title, vertical = false }) {
  const toast = useToast()
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const enc = encodeURIComponent(url)
  const items = [
    { label: '分享到 Facebook', icon: FacebookIcon, href: `https://www.facebook.com/sharer/sharer.php?u=${enc}` },
    { label: '分享到 LINE', icon: LineIcon, href: `https://social-plugins.line.me/lineit/share?url=${enc}&text=${encodeURIComponent(title)}` },
  ]
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      toast('已複製文章連結')
    } catch {
      toast('複製失敗，請手動複製網址')
    }
  }
  const btn = 'flex size-11 items-center justify-center rounded-full border border-ink/15 transition hover:border-accent hover:bg-accent'
  return (
    <div className={`flex items-center gap-3 ${vertical ? 'lg:flex-col' : ''}`}>
      <span className={`eyebrow text-subtle ${vertical ? 'lg:mb-2 lg:[writing-mode:vertical-rl]' : 'mr-2'}`}>Share</span>
      {items.map(({ label, icon: Icon, href }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className={btn}>
          <Icon className="size-4" />
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="複製連結" className={btn}>
        <Link2 className="size-4" />
      </button>
    </div>
  )
}

export default function ArticleDetail() {
  const { slug } = useParams()
  const a = getArticle(slug)
  const views = useViewCount(a?.id, a?.views ?? 0)

  useEffect(() => {
    if (a) document.title = `${a.seoTitle || a.title}｜MOTORBASE`
  }, [a])

  if (!a) return <NotFound />

  const related = [...articles.filter((x) => x.id !== a.id && x.category === a.category), ...articles.filter((x) => x.id !== a.id && x.category !== a.category)].slice(0, 3)

  return (
    <article>
      <header className="container-x pt-28 md:pt-40">
        <nav aria-label="麵包屑" className="rise flex items-center gap-2 text-xs text-subtle">
          <Link to="/articles" className="hover:text-ink">最新消息</Link>
          <span>/</span>
          <Link to={`/articles?cat=${encodeURIComponent(a.category)}`} className="text-accent-700 hover:underline">
            {a.category}
          </Link>
        </nav>
        <h1 className="rise mt-6 max-w-4xl text-3xl leading-[1.25] font-bold tracking-tight md:text-5xl md:leading-[1.2]" style={{ '--delay': '80ms' }}>
          {a.title}
        </h1>
        <div className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 text-sm text-subtle" style={{ '--delay': '160ms' }}>
          <time className="num font-medium text-ink" dateTime={a.publishedAt}>
            {formatDate(a.publishedAt)}
          </time>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" />
            約 {readingTime(a.content)} 分鐘閱讀
          </span>
          <span className="num inline-flex items-center gap-1.5">
            <Eye className="size-4" />
            {formatNumber(views)} 次瀏覽
          </span>
        </div>
      </header>

      <div className="rise container-x mt-10" style={{ '--delay': '240ms' }}>
        <div className="aspect-[16/9] overflow-hidden bg-mist md:aspect-[21/9]">
          <img src={a.cover} alt="" className="size-full object-cover" />
        </div>
      </div>

      <div className="container-x mt-14 grid gap-10 md:mt-20 lg:grid-cols-12">
        <aside className="hidden lg:col-span-2 lg:block">
          <div className="sticky top-28">
            <Share title={a.title} vertical />
          </div>
        </aside>
        <div className="lg:col-span-8 lg:col-start-3 xl:col-span-7 xl:col-start-4">
          <p className="text-xl leading-9 font-medium text-ink">{a.excerpt}</p>
          <div className="hairline-silver my-10" />
          <div className="article-body" dangerouslySetInnerHTML={{ __html: a.content }} />

          <div className="mt-16 flex flex-col gap-6 border-t border-ink pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Share title={a.title} />
            <ArrowLink to="/articles">回到文章列表</ArrowLink>
          </div>
        </div>
      </div>

      <section className="mt-24 bg-mist py-20 md:mt-32 md:py-28">
        <div className="container-x">
          <SectionHeading en="Related Articles" title="相關文章" action={<ArrowLink to="/articles">所有文章</ArrowLink>} />
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {related.map((x, i) => (
              <ArticleCard key={x.id} article={x} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
