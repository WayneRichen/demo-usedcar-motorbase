# MOTORBASE — 前台網站

**每一台好車，都值得被認真介紹。**

專業、透明、有質感的中古車商前台網站（作品集專案，無後端 API）。
車輛與文章資料沿用後台專案 [motorbase](../motorbase)，前台照後台「即時前台預覽」的版型實作。

## 技術

- React 18 + Vite 6
- Tailwind CSS v4
- React Router（HashRouter，支援 GitHub Pages）
- lucide-react（圖示）

## 設計

| 項目 | 規劃 |
| --- | --- |
| 設計風格 | Modern Automotive Editorial |
| 主色 | 黑 `#0A0A0A`、白 |
| 輔助色 | 淺灰 `#F4F4F3`、金屬銀 `#A4AAB1` |
| 強調色 | 橘（與後台同色相，依背景分級使用） |
| 字體 | Inter + Noto Sans TC |

橘色使用規則（依 WCAG 對比度）：

| 色碼 | 用途 |
| --- | --- |
| `#FF6A13` | Logo、黑底上的文字、按鈕底色（配黑字，對比 6.9:1） |
| `#E85A08` | 白底上的大字（售價） |
| `#C2470A` | 白底上的小字、連結（對比 5.0:1） |

## 頁面

| 頁面 | 路徑 | 內容 |
| --- | --- | --- |
| 首頁 | `/` | 全螢幕 Hero、品牌理念與服務特色、本月精選、品牌跑馬燈、最新上架、最新文章、聯絡 CTA |
| 車輛列表 | `/vehicles` | 關鍵字搜尋；品牌、價格區間、年份、里程、排氣量、變速系統、燃料篩選；4 種排序；Grid / List 切換；條件同步網址；手機篩選抽屜 |
| 車輛詳細 | `/vehicles/:id` | 多張照片 Gallery + 全螢幕大圖瀏覽、售價與基本資訊、規格表、車況說明、瀏覽次數、電話 / LINE / 線上預約、相關推薦 |
| 關於我們 | `/about` | 品牌故事、經營理念、品質把關流程、售前售後服務、展示中心 |
| 最新消息 | `/articles` | 分類 Tab、文章搜尋、頭條文章、封面與日期 |
| 文章內頁 | `/articles/:slug` | 封面、標題日期、內文、瀏覽次數、分享（Facebook / LINE / 複製連結）、相關文章 |
| 聯絡我們 | `/contact` | 預約表單（驗證、從車輛頁自動帶入車輛）、電話、LINE、地址、營業時間、Google Maps |

## 車輛狀態（與後台一致）

| 狀態 | 前台 |
| --- | --- |
| 上架 | 正常顯示，開放詢問；上架 7 天內標示 NEW ARRIVAL |
| 已預訂 | 照片標示「已預訂」，可登記候補 |
| 已售出 | SOLD 標示、售價劃線、隱藏詢問按鈕，列表中固定排在最後（可切換隱藏） |
| 下架 | 不顯示 |

## 開發

```bash
npm install
npm run dev
```

## 部署到 GitHub Pages

與後台相同，使用 GitHub Actions（[.github/workflows/deploy.yml](.github/workflows/deploy.yml)）：

1. GitHub repo → **Settings → Pages**，Source 選 **GitHub Actions**
2. push 到 `main` 分支即自動部署

## 資料說明

- 車輛：[src/data/vehicles.js](src/data/vehicles.js)，複製自後台 seed，補上多張相簿照片
- 文章：[src/data/articles.js](src/data/articles.js)，只顯示已發布文章
- 店家資訊：[src/data/site.js](src/data/site.js)，電話、地址、LINE 沿用後台設定，其餘為示範用資料
- 瀏覽次數：以後台數字為基礎，同一瀏覽器每次進入頁面 +1（localStorage）
- 聯絡表單為前端模擬送出

## 圖片來源

照片來自 [Unsplash](https://unsplash.com)，依 [Unsplash License](https://unsplash.com/license) 免費使用，已下載至 `public/images/`。
相簿中部分照片為同車款或同品牌的不同車輛，以及通用的內裝、細節照，僅作示範。
