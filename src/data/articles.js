// 文章資料：複製自後台專案（motorbase/src/data/seed.js）
const daysAgo = (n, hour = 10) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  d.setHours(hour, (n * 17) % 60, 0, 0)
  return d.toISOString()
}

const a = (o, i) => ({
  id: `a${String(i + 1).padStart(3, '0')}`,
  seoTitle: '',
  seoDescription: '',
  updatedAt: o.createdAt,
  ...o,
})

const raw = [
  {
    title: '中古車購買前必看！10 個驗車重點一次搞懂',
    slug: 'used-car-inspection-checklist',
    category: '購車指南',
    cover: 'images/articles/garage.jpg',
    excerpt: '買中古車最怕買到事故車、泡水車。整理 10 個看車必檢查的重點，從外觀、底盤到行車紀錄，讓你買得安心。',
    seoTitle: '中古車驗車 10 大重點｜MOTORBASE 購車指南',
    seoDescription: '買中古車怕踩雷？從鈑件、底盤、引擎到保養紀錄，10 個驗車重點教你分辨事故車與泡水車，第一次買車也不怕。',
    status: 'published', views: 3420, createdAt: daysAgo(3), publishedAt: daysAgo(3),
    content: `<p>中古車價格親民，但車況差異很大。看車時只要掌握以下重點，就能過濾掉大部分有問題的車輛。</p>
<h2>外觀與鈑件</h2>
<ul><li><p>檢查車身縫隙是否一致，縫隙不均可能曾經撞擊</p></li><li><p>從側面斜看漆面，確認有無色差或橘皮</p></li><li><p>打開引擎蓋，看螺絲是否有拆裝痕跡</p></li></ul>
<h2>內裝與泡水跡象</h2>
<p>泡水車常見的線索包含：安全帶底部有泥沙、座椅滑軌生鏽、車內有霉味。建議把安全帶完全拉出檢查。</p>
<blockquote><p>小提醒：MOTORBASE 每台車皆附第三方鑑定報告，並保證非事故、非泡水。</p></blockquote>
<h2>保養紀錄</h2>
<p>完整的原廠保養紀錄是車況最好的證明，也能核對里程數是否被調整。</p>`,
  },
  {
    title: '油電車電池會壞嗎？二手 Hybrid 選購全攻略',
    slug: 'used-hybrid-buying-guide',
    category: '購車指南',
    cover: 'images/cars/camry-1.jpg',
    excerpt: '油電車越來越普及，二手油電車的電池壽命、保固與更換成本是許多人的疑問，這篇一次說明。',
    status: 'published', views: 2180, createdAt: daysAgo(9), publishedAt: daysAgo(9),
    content: `<p>Toyota 油電系統的妥善率早已被市場驗證，多數車主開到 20 萬公里都不需要更換電池。</p>
<h2>電池健康度怎麼看？</h2>
<p>可以透過原廠診斷電腦讀取電池模組電壓差，數值平均代表電池狀況良好。</p>
<h2>更換成本</h2>
<p>即使需要更換，目前副廠或整新電池價格已大幅下降，約新台幣 3～6 萬元即可完成。</p>`,
  },
  {
    title: '機油多久換一次？保養週期與選油建議',
    slug: 'engine-oil-change-interval',
    category: '保養知識',
    cover: 'images/articles/oil.jpg',
    excerpt: '5000 公里還是一萬公里？依照車種、用車習慣與機油等級，教你找出最適合的更換週期。',
    status: 'published', views: 2760, createdAt: daysAgo(15), publishedAt: daysAgo(15),
    content: `<p>機油是引擎的血液，定期更換能大幅延長引擎壽命。</p>
<h2>建議週期</h2>
<ul><li><p>礦物油：約 5,000 公里或 6 個月</p></li><li><p>半合成機油：約 7,500 公里</p></li><li><p>全合成機油：約 10,000 公里或 1 年</p></li></ul>
<p>若經常短程市區行駛、塞車，建議縮短更換週期。</p>`,
  },
  {
    title: '冬季用車保養：輪胎、電瓶與冷卻系統檢查',
    slug: 'winter-car-maintenance',
    category: '保養知識',
    cover: 'images/articles/winter.jpg',
    excerpt: '天氣轉涼，電瓶衰退與胎壓不足的問題特別常見。出遊前花 10 分鐘檢查，旅途更安心。',
    status: 'published', views: 1290, createdAt: daysAgo(20), publishedAt: daysAgo(20),
    content: `<p>低溫會讓電瓶的啟動能力下降，也會讓胎壓自然降低。</p>
<h2>檢查清單</h2>
<ol><li><p>胎壓：冷車時依照車門邊標示補足</p></li><li><p>電瓶：使用超過 2 年建議檢測 CCA 值</p></li><li><p>水箱精：確認比例與液面高度</p></li></ol>`,
  },
  {
    title: 'BMW M4 Competition 試駕：日常也能駕馭的性能跑車',
    slug: 'bmw-m4-competition-review',
    category: '車款介紹',
    cover: 'images/cars/m4-1.jpg',
    excerpt: '450 匹直六雙渦輪、精準的轉向手感，M4 Competition 是一台能每天開去上班的賽道武器。',
    status: 'published', views: 1980, createdAt: daysAgo(26), publishedAt: daysAgo(26),
    content: `<p>F82 世代的 M4 Competition 搭載 S55 引擎，最大馬力 450 匹。</p>
<h2>駕駛感受</h2>
<p>舒適模式下懸吊意外地柔和，切換到 Sport+ 後排氣聲浪與油門反應立刻變得兇猛。</p>`,
  },
  {
    title: 'MOTORBASE 年終感恩回饋：指定車款享延長保固',
    slug: 'year-end-warranty-promotion',
    category: '店家消息',
    cover: 'images/articles/workshop.jpg',
    excerpt: '即日起至年底，購買指定車款即贈送一年延長保固與免費基礎保養一次。',
    status: 'published', views: 960, createdAt: daysAgo(1), publishedAt: daysAgo(1),
    content: `<p>感謝大家一年來的支持！年終期間購買店內指定車款，即享：</p>
<ul><li><p>引擎與變速箱延長保固一年</p></li><li><p>免費基礎保養一次</p></li><li><p>全車鍍膜五折優惠</p></li></ul>
<p>詳情歡迎來電或加 LINE 洽詢。</p>`,
  },
  {
    title: '貸款買車怎麼算？分期、利率與頭期款規劃',
    slug: 'car-loan-guide',
    category: '購車指南',
    cover: 'images/cars/interior-2.jpg',
    excerpt: '想買車但預算有限？從頭期款比例、貸款年限到利率差異，帶你算出每月最適合的負擔金額。',
    status: 'published', views: 1610, createdAt: daysAgo(33), publishedAt: daysAgo(33),
    content: `<p>一般建議每月車貸不超過月收入的三分之一。</p>
<h2>頭期款比例</h2>
<p>頭期款越高，總利息越少。建議至少準備車價 20%～30%。</p>`,
  },
  {
    title: 'Tesla Model 3 二手值得買嗎？續航、保固與殘值分析',
    slug: 'used-tesla-model-3-worth-it',
    category: '車款介紹',
    cover: 'images/cars/model3-1.jpg',
    excerpt: '電動車殘值下滑快，反而是買二手的好時機？分析 Model 3 的電池衰退與保固重點。',
    status: 'draft', views: 0, createdAt: daysAgo(0, 9), publishedAt: null,
    content: `<p>Tesla 電池保固為 8 年或 19.2 萬公里，二手購買時保固仍可延續。</p>
<h2>電池衰退</h2>
<p>（撰寫中…）</p>`,
  },
  {
    title: '經典永不退流行：老車收藏入門指南',
    slug: 'classic-car-collecting-101',
    category: '車款介紹',
    cover: 'images/articles/classic.jpg',
    excerpt: '老車不只是交通工具，更是一段歷史。入門收藏該注意的車況、零件與保存方式。',
    status: 'draft', views: 0, createdAt: daysAgo(7), publishedAt: null,
    content: `<p>收藏老車，最重要的是零件來源與維修資源。</p>`,
  },
].map(a)

export const ARTICLE_CATEGORIES = ['購車指南', '保養知識', '車款介紹', '店家消息']

// 前台只顯示已發布文章，依發布日期新到舊
export const articles = raw
  .filter((x) => x.status === 'published')
  .sort((x, y) => new Date(y.publishedAt) - new Date(x.publishedAt))

export const getArticle = (slug) => articles.find((x) => x.slug === slug)
