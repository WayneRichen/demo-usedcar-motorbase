import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function Lightbox({ images, index, onChange, onClose, alt }) {
  const open = index !== null
  const go = (d) => onChange((index + d + images.length) % images.length)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  })

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[80] flex flex-col bg-ink/97 text-white" role="dialog" aria-modal="true" aria-label="照片瀏覽">
      <div className="flex h-16 items-center justify-between px-5">
        <p className="num text-sm text-silver-300">
          {index + 1} / {images.length}
        </p>
        <button type="button" onClick={onClose} className="-mr-2 flex size-11 items-center justify-center hover:text-accent" aria-label="關閉">
          <X className="size-6" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20" onClick={onClose}>
        <img key={index} src={images[index]} alt={`${alt}（第 ${index + 1} 張）`} className="rise max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(-1)
              }}
              className="absolute left-2 flex size-12 items-center justify-center rounded-full border border-white/20 bg-ink/60 transition hover:border-accent hover:bg-accent hover:text-ink md:left-6"
              aria-label="上一張"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(1)
              }}
              className="absolute right-2 flex size-12 items-center justify-center rounded-full border border-white/20 bg-ink/60 transition hover:border-accent hover:bg-accent hover:text-ink md:right-6"
              aria-label="下一張"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>

      <div className="no-scrollbar flex justify-center gap-2 overflow-x-auto px-5 py-5">
        {images.map((src, i) => (
          <button
            key={src + i}
            type="button"
            onClick={() => onChange(i)}
            className={`h-14 w-20 shrink-0 overflow-hidden transition ${i === index ? 'ring-2 ring-accent' : 'opacity-40 hover:opacity-100'}`}
            aria-label={`第 ${i + 1} 張`}
          >
            <img src={src} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  )
}
