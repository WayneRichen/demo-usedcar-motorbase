// 車輛資料：複製自後台專案（motorbase/src/data/seed.js），並補上多張相簿照片
// 照片來源：Unsplash（Unsplash License）
const daysAgo = (n, hour = 10) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  d.setHours(hour, (n * 17) % 60, 0, 0)
  return d.toISOString()
}

const g = (...names) => names.map((n) => `images/${n}.jpg`)

const v = (o, i) => ({
  status: 'published',
  ...o,
  id: `v${String(i + 1).padStart(3, '0')}`,
  order: i,
  updatedAt: o.createdAt,
})

const raw = [
  {
    brand: 'Toyota', model: 'Camry 2.5 Hybrid 尊爵', year: 2022, price: 758000, mileage: 35000,
    displacement: 2487, transmission: 'CVT 無段變速', fuel: '油電混合', color: '灰色',
    images: g('cars/camry-1', 'extra/camry-a', 'extra/toyota-wheel', 'cars/interior-2', 'extra/steering'), views: 1250, createdAt: daysAgo(2),
    description: '一手車、原廠保養紀錄齊全。油電系統省油安靜，市區平均油耗可達 20 km/L。配備 TSS 2.0 主動安全系統、ACC 跟車、車道維持，全車無事故無泡水，提供第三方鑑定報告。',
  },
  {
    brand: 'Tesla', model: 'Model 3 Long Range', year: 2021, price: 1380000, mileage: 40000,
    displacement: 0, transmission: '電動單速', fuel: '純電', color: '白色',
    images: g('cars/model3-1', 'extra/tesla-charge', 'extra/wheel-silver', 'extra/keys-seat'), views: 2860, createdAt: daysAgo(4),
    description: '雙馬達四輪驅動，滿電續航約 580 km。已升級 FSD 硬體，電池健康度 93%，附原廠充電座。內裝白色座椅保養良好，無異味。',
  },
  {
    brand: 'BMW', model: 'M4 Competition', year: 2018, price: 2580000, mileage: 29000,
    displacement: 2979, transmission: '雙離合', fuel: '汽油', color: '灰色',
    images: g('cars/m4-1', 'cars/m4-3', 'cars/m4-2', 'extra/bmw-interior'), views: 2410, createdAt: daysAgo(5),
    description: 'F82 世代 M4 Competition，S55 雙渦輪直六 450 匹。碳纖維車頂、M 款碳陶煞車選配，原廠保固內車況，熱愛性能的你不容錯過。',
  },
  {
    brand: 'Mazda', model: 'CX-5 2.0 SKY-G 旗艦', year: 2020, price: 628000, mileage: 51000,
    displacement: 1998, transmission: '手自排', fuel: '汽油', color: '紅色',
    images: g('cars/cx5-1', 'extra/mazda-black', 'extra/steering', 'extra/wheel-wash'), views: 1430, createdAt: daysAgo(6),
    description: '經典魂動紅，女用一手車。配備 360 環景、HUD 抬頭顯示、BOSE 音響。定期原廠保養，輪胎去年更換，交車即可上路。',
  },
  {
    brand: 'Porsche', model: '911 GT3 Touring', year: 2019, price: 7880000, mileage: 12000,
    displacement: 3996, transmission: '手排', fuel: '汽油', color: '銀色',
    images: g('cars/911-1', 'cars/911-2', 'extra/steering-black', 'extra/leather-brown', 'extra/porsche-emblem'), views: 3120, createdAt: daysAgo(8),
    description: '稀有六速手排 Touring 版本，4.0L 自然進氣水平對臥六缸 500 匹。總代理車，選配 Bose 音響、前軸升降。收藏與駕馭兼具。',
  },
  {
    brand: 'Mercedes-Benz', model: 'C300 Coupe AMG Line', year: 2020, price: 1680000, mileage: 30000,
    displacement: 1991, transmission: '手自排', fuel: '汽油', color: '白色',
    images: g('cars/benz-c-1', 'extra/benz-coupe-black', 'extra/benz-coupe-silver', 'extra/interior-redblack'), views: 1890, createdAt: daysAgo(10),
    description: '總代理 C300 Coupe，AMG Line 外觀套件、全景天窗、Burmester 音響。原廠保養至今，保固延長至 2026 年。',
  },
  {
    brand: 'Toyota', model: 'RAV4 2.0 豪華', year: 2021, price: 768000, mileage: 42000,
    displacement: 1987, transmission: 'CVT 無段變速', fuel: '汽油', color: '銀色',
    images: g('cars/rav4-1', 'extra/rav4-silver', 'extra/rav4-black', 'extra/toyota-wheel'), views: 980, createdAt: daysAgo(12),
    description: '家庭休旅首選，空間寬敞、妥善率高。配備電動尾門、TSS 主動安全。全車原鈑件，里程保證。',
  },
  {
    brand: 'BMW', model: 'M5', year: 2019, price: 3380000, mileage: 33000,
    displacement: 4395, transmission: '手自排', fuel: '汽油', color: '白色',
    images: g('cars/m5-1', 'extra/bmw-silver-sedan', 'extra/showroom-4', 'extra/bmw-night'), views: 2210, createdAt: daysAgo(14),
    description: 'F90 M5，V8 雙渦輪 600 匹，M xDrive 可切換後驅模式。日常舒適、賽道兇猛的全能房車。',
  },
  {
    brand: 'Porsche', model: '718 Spyder', year: 2021, price: 5980000, mileage: 8000,
    displacement: 3995, transmission: '手排', fuel: '汽油', color: '黃色',
    images: g('cars/718-1', 'extra/porsche-conv', 'extra/porsche-track', 'extra/steering-black'), views: 1760, createdAt: daysAgo(16),
    description: '4.0L 水平對臥六缸自然進氣，搭配六速手排。極低里程、全車包膜，原廠保固中。',
  },
  {
    brand: 'Audi', model: 'RS7 Sportback', year: 2021, price: 4980000, mileage: 18000,
    displacement: 3996, transmission: '手自排', fuel: '汽油', color: '灰色',
    images: g('cars/rs7-1', 'cars/rs7-2', 'extra/audi-garage', 'extra/grille', 'extra/taillight'), views: 1980, createdAt: daysAgo(19),
    description: 'Nardo Grey 經典色，4.0 V8 雙渦輪 600 匹。陶瓷煞車、動態轉向、B&O 音響，一手車庫車。',
  },
  {
    brand: 'Ford', model: 'Mustang 2.3 EcoBoost', year: 2019, price: 1580000, mileage: 26000,
    displacement: 2261, transmission: '手自排', fuel: '汽油', color: '黑色',
    images: g('cars/mustang-1', 'cars/mustang-2', 'extra/mustang-black', 'extra/shelby-black', 'extra/hero-red'), views: 1540, createdAt: daysAgo(22),
    description: '美式肌肉跑車入門首選，10 速手自排，Performance Pack。Shaker 音響、液晶儀表，車況極佳。',
  },
  {
    brand: 'Volkswagen', model: 'Polo 1.0 TSI', year: 2018, price: 398000, mileage: 58000,
    displacement: 999, transmission: '手自排', fuel: '汽油', color: '藍色',
    images: g('cars/polo-1', 'extra/hatch-white', 'extra/vw-steering'), views: 860, createdAt: daysAgo(25),
    description: '小巧好停、省油穩定，新手與通勤族的最佳選擇。原廠定保，附一年引擎變速箱保固。',
  },
  {
    brand: 'Mercedes-Benz', model: 'AMG GT S', year: 2018, price: 4680000, mileage: 21000,
    displacement: 3982, transmission: '雙離合', fuel: '汽油', color: '黃色',
    images: g('cars/amggt-1', 'cars/amggt-2', 'cars/amggt-3', 'extra/leather-brown'), views: 2050, createdAt: daysAgo(28),
    description: 'AMG 自主研發跑車，4.0 V8 雙渦輪，前中置引擎配置帶來完美配重。Solarbeam 黃，選配碳纖維套件。',
  },
  {
    brand: 'BMW', model: '420i Coupe M Sport', year: 2019, price: 1180000, mileage: 38000,
    displacement: 1998, transmission: '手自排', fuel: '汽油', color: '藍色',
    images: g('cars/bmw420-1', 'extra/bmw-coupe-black'), views: 1620, createdAt: daysAgo(31), status: 'sold',
    description: '經典 Estoril 藍，M Sport 套件。總代理一手車，原廠保養紀錄完整，HK 音響。',
  },
  {
    brand: 'Porsche', model: 'Panamera 4', year: 2018, price: 3280000, mileage: 45000,
    displacement: 2894, transmission: '雙離合', fuel: '汽油', color: '黑色',
    images: g('cars/panamera-1', 'extra/hero', 'extra/panamera-arch', 'extra/panamera-coast', 'extra/steering-black'), views: 1320, createdAt: daysAgo(35), status: 'reserved',
    description: '四門跑車兼具舒適與性能，空氣懸吊、全景天窗、四區恆溫。總代理車，保養履歷齊全。',
  },
  {
    brand: 'Land Rover', model: 'Range Rover Sport HSE', year: 2019, price: 2680000, mileage: 52000,
    displacement: 2993, transmission: '手自排', fuel: '柴油', color: '黑色',
    images: g('cars/rrsport-1', 'extra/rr-white', 'extra/rr-green'), views: 1150, createdAt: daysAgo(40), status: 'reserved',
    description: '3.0 柴油 V6，扭力充沛油耗經濟。Meridian 音響、氣壓懸吊、全地形反應系統。',
  },
  {
    brand: 'Audi', model: 'A7 Sportback 45 TFSI', year: 2020, price: 2180000, mileage: 34000,
    displacement: 1984, transmission: '雙離合', fuel: '汽油', color: '白色',
    images: g('cars/rs7-2'), views: 720, createdAt: daysAgo(44), status: 'unpublished',
    description: '整備中，近期上架。Quattro 四驅、Matrix LED 頭燈、虛擬座艙。',
  },
  {
    brand: 'Chevrolet', model: 'Camaro 2.0T', year: 2018, price: 1280000, mileage: 41000,
    displacement: 1998, transmission: '手自排', fuel: '汽油', color: '藍色',
    images: g('cars/camaro-1', 'cars/camaro-2'), views: 940, createdAt: daysAgo(50), status: 'sold',
    description: '大黃蜂同款車型，2.0 渦輪 275 匹。感謝台中陳先生的支持，已順利交車。',
  },
  {
    brand: 'Ford', model: 'Expedition 3.5 EcoBoost', year: 2018, price: 1880000, mileage: 68000,
    displacement: 3497, transmission: '手自排', fuel: '汽油', color: '白色',
    images: g('cars/expedition-1'), views: 610, createdAt: daysAgo(58), status: 'unpublished',
    description: '三排七人座大型休旅，拖曳能力強，適合大家庭與露營族。',
  },
].map(v)

// 前台只顯示：上架、已預訂、已售出（下架不顯示）
export const vehicles = raw.filter((x) => x.status !== 'unpublished')

export const getVehicle = (id) => vehicles.find((x) => x.id === id)
