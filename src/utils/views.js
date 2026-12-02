import { useEffect, useRef, useState } from 'react'

// 瀏覽次數：以後台資料為基礎，同一個瀏覽器每次進入頁面 +1（存在 localStorage）
const KEY = 'motorbase:front:views'

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

export const getViews = (id, base = 0) => base + (read()[id] || 0)

const bump = (id) => {
  const all = read()
  all[id] = (all[id] || 0) + 1
  try {
    localStorage.setItem(KEY, JSON.stringify(all))
  } catch {
    /* 無痕模式等情況寫不進去就算了 */
  }
}

/** 進入頁面時記一次瀏覽，回傳目前的瀏覽次數 */
export function useViewCount(id, base) {
  const counted = useRef(null)
  const [views, setViews] = useState(() => getViews(id, base))

  useEffect(() => {
    if (!id || counted.current === id) return // StrictMode 下 effect 會跑兩次，用 ref 擋掉
    counted.current = id
    bump(id)
    setViews(getViews(id, base))
  }, [id, base])

  return views
}
