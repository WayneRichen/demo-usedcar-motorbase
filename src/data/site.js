// 店家資訊：電話、地址、LINE、社群沿用後台「基本設定」；其餘為作品集示範用的擬真資料
export const site = {
  name: 'MOTORBASE',
  slogan: '每一台好車，都值得被認真介紹。',
  sloganEn: 'Every good car deserves a proper introduction.',
  phone: '02-2345-6789',
  mobile: '0912-345-678',
  email: 'hello@motorbase.tw',
  lineId: '@motorbase',
  lineUrl: 'https://line.me/R/ti/p/@motorbase',
  address: '台北市內湖區瑞光路 168 號',
  addressEn: 'No. 168, Ruiguang Rd., Neihu Dist., Taipei',
  facebook: 'https://www.facebook.com/motorbase',
  instagram: 'https://www.instagram.com/motorbase',
  siteUrl: 'https://www.motorbase.tw',
  founded: 2014,
  hours: [
    { day: '週一至週六', time: '10:00 – 20:00' },
    { day: '週日', time: '預約制 10:00 – 18:00' },
  ],
  warranty: '引擎、變速箱 1 年或 2 萬公里保固',
}

export const telHref = (phone = site.phone) => `tel:${phone.replace(/[^\d+]/g, '')}`

/** 服務特色：首頁與關於我們共用 */
export const promises = [
  {
    key: 'inspection',
    title: '第三方鑑定',
    en: 'Certified Inspection',
    desc: '每台車上架前皆經第三方公證單位檢驗，鑑定報告完整公開，看得到才安心。',
  },
  {
    key: 'clean',
    title: '非事故・非泡水',
    en: 'Clean History',
    desc: '書面保證非重大事故、非泡水、里程未調整。不符合，全額退款。',
  },
  {
    key: 'records',
    title: '保養紀錄透明',
    en: 'Full Service Records',
    desc: '原廠保養履歷、維修紀錄與車主數，詢問即提供，不需要猜。',
  },
  {
    key: 'warranty',
    title: '售後保固',
    en: 'After-sales Warranty',
    desc: '全車系附引擎、變速箱 1 年或 2 萬公里保固，交車不是服務的終點。',
  },
]
