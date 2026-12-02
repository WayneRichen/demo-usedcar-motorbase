import { Link } from 'react-router-dom'
import { ArrowUpRight, Eye } from 'lucide-react'
import { VEHICLE_STATUS } from '../data/options'
import { formatDisplacement, formatMileageShort, formatNumber, isNew, toWan, vehicleName } from '../utils/format'
import { getViews } from '../utils/views'

/** 狀態文字（● 在售 / ● 已預訂 / ● 已售出） */
export function StatusDot({ status, light = false }) {
  const s = VEHICLE_STATUS[status] ?? VEHICLE_STATUS.published
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${light ? 'text-silver-300' : 'text-subtle'}`}>
      <span className={`size-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  )
}

/** 照片上的狀態標示（照後台前台預覽的規則） */
export function PhotoBadges({ vehicle, size = 'md' }) {
  const big = size === 'lg'
  return (
    <>
      {vehicle.status === 'reserved' && (
        <span
          className={`absolute top-4 left-0 flex items-center gap-2 bg-ink font-semibold tracking-wider text-white ${big ? 'px-4 py-2 text-sm' : 'px-3 py-1.5 text-[11px]'}`}
        >
          <span className="size-1.5 rounded-full bg-amber-400" />
          已預訂 RESERVED
        </span>
      )}
      {vehicle.status === 'sold' && (
        <div className="absolute inset-0 flex items-center justify-center bg-ink/50">
          <span className={`-rotate-6 border-2 border-white font-extrabold tracking-[0.2em] text-white ${big ? 'px-6 py-2 text-2xl' : 'px-4 py-1 text-base'}`}>
            SOLD 已售出
          </span>
        </div>
      )}
      {isNew(vehicle) && (
        <span className={`absolute top-4 left-0 bg-accent font-bold tracking-[0.18em] text-ink ${big ? 'px-4 py-2 text-xs' : 'px-3 py-1.5 text-[10px]'}`}>
          NEW ARRIVAL
        </span>
      )}
    </>
  )
}

function Price({ vehicle, className = '' }) {
  const sold = vehicle.status === 'sold'
  return (
    <p className={`num font-bold tracking-tight ${sold ? 'text-silver-400 line-through decoration-1' : 'text-accent-600'} ${className}`}>
      <span className="text-[1.6em] leading-none">{toWan(vehicle.price)}</span>
      <span className="ml-1 text-[0.85em] font-semibold">萬</span>
    </p>
  )
}

const specLine = (v) => [`${v.year}`, formatMileageShort(v.mileage), v.fuel].join('　/　')

export default function VehicleCard({ vehicle, view = 'grid', delay = 0, className = '' }) {
  const name = vehicleName(vehicle)
  const sold = vehicle.status === 'sold'

  if (view === 'list') {
    return (
      <Link
        to={`/vehicles/${vehicle.id}`}
        className={`group reveal grid gap-5 border-b border-line py-6 sm:grid-cols-[280px_1fr] md:grid-cols-[340px_1fr_auto] md:gap-8 ${className}`}
        style={{ '--delay': `${delay}ms` }}
      >
        <div className="relative aspect-[3/2] overflow-hidden bg-mist">
          <img src={vehicle.images[0]} alt={name} loading="lazy" className={`img-zoom size-full object-cover ${sold ? 'grayscale-[40%]' : ''}`} />
          <PhotoBadges vehicle={vehicle} />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow text-subtle">{vehicle.brand}</p>
            <StatusDot status={vehicle.status} />
          </div>
          <h3 className="mt-2 text-xl leading-snug font-bold transition group-hover:text-accent-700 md:text-2xl">
            <span className="num">{vehicle.year}</span> {name}
          </h3>
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-4 md:max-w-xl">
            {[
              ['里程', formatMileageShort(vehicle.mileage)],
              ['排氣量', formatDisplacement(vehicle.displacement, vehicle.fuel)],
              ['變速', vehicle.transmission],
              ['燃料', vehicle.fuel],
            ].map(([k, val]) => (
              <div key={k}>
                <dt className="text-xs text-subtle">{k}</dt>
                <dd className="num mt-0.5 font-medium">{val}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 line-clamp-2 max-w-xl text-sm leading-6 text-muted">{vehicle.description}</p>
        </div>
        <div className="flex items-end justify-between gap-4 sm:col-span-2 md:col-span-1 md:flex-col md:items-end md:justify-between">
          <Price vehicle={vehicle} className="text-xl" />
          <div className="flex items-center gap-4">
            <span className="num inline-flex items-center gap-1.5 text-xs text-subtle">
              <Eye className="size-3.5" />
              {formatNumber(getViews(vehicle.id, vehicle.views))}
            </span>
            <span className="flex size-10 items-center justify-center rounded-full border border-ink/15 transition group-hover:border-accent group-hover:bg-accent">
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link to={`/vehicles/${vehicle.id}`} className={`group reveal flex flex-col ${className}`} style={{ '--delay': `${delay}ms` }}>
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <img src={vehicle.images[0]} alt={name} loading="lazy" className={`img-zoom size-full object-cover ${sold ? 'grayscale-[40%]' : ''}`} />
        <PhotoBadges vehicle={vehicle} />
        <span className="num absolute right-3 bottom-3 rounded-[2px] bg-ink/60 px-2 py-1 text-[10px] text-white backdrop-blur-sm">
          {vehicle.images.length} PHOTOS
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="eyebrow text-subtle">{vehicle.brand}</p>
          <StatusDot status={vehicle.status} />
        </div>
        <h3 className="mt-2 text-lg leading-snug font-bold transition group-hover:text-accent-700">{vehicle.model}</h3>
        <p className="num mt-2 text-[13px] text-muted">{specLine(vehicle)}</p>
        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between border-t border-line pt-4">
            <Price vehicle={vehicle} className="text-base" />
            <span className="num inline-flex items-center gap-1.5 text-xs text-subtle">
              <Eye className="size-3.5" />
              {formatNumber(getViews(vehicle.id, vehicle.views))}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
