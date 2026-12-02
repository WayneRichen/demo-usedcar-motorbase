import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-24">
      <p className="eyebrow text-accent-700">404 — Not Found</p>
      <h1 className="mt-4 text-4xl font-bold md:text-6xl">這條路好像走錯了。</h1>
      <p className="mt-4 text-muted">你要找的頁面不存在，或這台車已經下架。</p>
      <div className="mt-10 flex gap-3">
        <Link to="/" className="btn-ink">
          回到首頁
        </Link>
        <Link to="/vehicles" className="btn-line">
          看在庫車輛
        </Link>
      </div>
    </section>
  )
}
