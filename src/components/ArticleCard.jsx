import { Link } from 'react-router-dom'
import { formatDate } from '../utils/format'

export default function ArticleCard({ article, delay = 0, light = false, featured = false }) {
  if (featured) {
    return (
      <Link to={`/articles/${article.slug}`} className="group reveal grid gap-8 md:grid-cols-12 md:items-center" style={{ '--delay': `${delay}ms` }}>
        <div className="relative aspect-[16/10] overflow-hidden bg-mist md:col-span-7">
          <img src={article.cover} alt="" className="img-zoom size-full object-cover" />
        </div>
        <div className="md:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-subtle">
            <span className="text-accent-700">{article.category}</span>
            <span className="h-px w-6 bg-ink/20" />
            <time className="num" dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </p>
          <h3 className="mt-4 text-2xl leading-snug font-bold transition group-hover:text-accent-700 md:text-3xl">{article.title}</h3>
          <p className="mt-4 text-[15px] leading-7 text-muted">{article.excerpt}</p>
          <span className="eyebrow link-underline mt-7 pb-1">Read Article →</span>
        </div>
      </Link>
    )
  }

  return (
    <Link to={`/articles/${article.slug}`} className="group reveal flex flex-col" style={{ '--delay': `${delay}ms` }}>
      <div className="relative aspect-[3/2] overflow-hidden bg-mist">
        <img src={article.cover} alt="" loading="lazy" className="img-zoom size-full object-cover" />
      </div>
      <p className={`eyebrow mt-5 flex items-center gap-3 ${light ? 'text-silver-400' : 'text-subtle'}`}>
        <span className={light ? 'text-accent' : 'text-accent-700'}>{article.category}</span>
        <span className={`h-px w-6 ${light ? 'bg-white/25' : 'bg-ink/20'}`} />
        <time className="num" dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      </p>
      <h3 className={`mt-3 text-lg leading-snug font-bold transition ${light ? 'text-white group-hover:text-accent' : 'group-hover:text-accent-700'}`}>
        {article.title}
      </h3>
      <p className={`mt-3 line-clamp-2 text-sm leading-6 ${light ? 'text-silver-400' : 'text-muted'}`}>{article.excerpt}</p>
    </Link>
  )
}
