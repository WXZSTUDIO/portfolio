// Single source of truth for every string, image path and link in the deck.
// swap this file to rebrand the whole presentation without touching components.

export const COMPANY = {
  name: 'WXZ STUDIO',
  eyebrow: 'COMPANY PROFILE & PARTNERSHIP CREDENTIALS',
  tagline: '把画面拍得清楚，也让它被记住',
  taglineEn: 'Frame your brand.',
  headlineMetric: '14 件品牌影像作品',
  cities: 'Seoul · Global Clients',
  citiesZh: '首尔 · 服务全球客户',
  email: 'wxzstudio414@gmail.com',
  wechat: 'ICF304',
  languages: '中文 / 한국어 / English',
  credit: { label: 'Template by VibeFather', url: 'https://vibefather.ai/t/company-profile-partnership-deck' },
} as const

export const IMAGES = {
  cover: './assets/cover-campaign.webp',
  beauty: './assets/spotlight-beauty.webp',
  editorial: './assets/spotlight-editorial.webp',
  retail: './assets/spotlight-retail.webp',
  talent: './assets/spotlight-talent.webp',
  celeb: './assets/cases/celeb-choi-sooyoung.webp',
  bts: './assets/cases/bts-zhanghao.webp',
  eccoobix: './assets/cases/eccoobix-hanwichan.webp',
  perfume: './assets/cases/kerasys-perfume-ai.webp',
  portre: './assets/cases/portre-product.webp',
  cocktail: './assets/cases/sangkwae-cocktail.webp',
  airport: './assets/cases/shinsegae-incheon.webp',
  fanmeet: './assets/cases/hy-fanmeet.webp',
  wedding: './assets/cases/wedding-film.webp',
} as const

export const IMAGE_ALTS = {
  cover: 'MAKE UP FOR EVER × Joshua 品牌大使影像，首尔摄影棚拍摄',
  beauty: 'KERASYS Royal Propolis 洗护产品广告影像',
  editorial: 'VITALBEAUTIE 品牌内容系列影像',
  retail: '新世界免税店 Seoul Moon 零售空间影像',
  talent: 'mooekiss × 金允植 人物现场影像',
  celeb: '田小娟 舞台与幕后侧拍影像',
  bts: '章浩 拍摄花絮影像',
  eccoobix: 'ECOOBIX × 韩维辰 品牌影像',
  perfume: 'KERASYS 香水系列影像',
  portre: 'Portré 产品广告影像',
  cocktail: '醒可安 彩虹鸡尾酒产品影像',
  airport: '新世界 F&B 仁川机场系列影像',
  fanmeet: 'HY 见面会展位影像',
  wedding: '婚礼现场影像',
} as const

/* ---------- Slide 01 ---------- */
export const COVER = {
  credentialStrip: [COMPANY.headlineMetric, '9 品牌与机构合作', '99% 交付准时率'],
  imageCaption: 'CAMPAIGN PLATE · SEOUL / BEAUTY',
} as const

/* ---------- Slide 02 ---------- */
export const MISSION = {
  title: '使命与实绩',
  titleEn: 'MISSION & TRACK RECORD',
  statement: '让品牌在不同媒介里保持清晰一致。从一句企划，到一支被记住的成片。',
  pillars: [
    { no: '01', title: '清楚', body: '画面先说清楚产品，再谈风格。' },
    { no: '02', title: '一致', body: '跨媒介保持同一套视觉语言。' },
    { no: '03', title: '记住', body: '让作品在信息流里留下印象。' },
  ],
  kpis: [
    { value: '14', unit: '件', label: '品牌影像作品', note: 'SELECTED WORKS' },
    { value: '09', unit: '家', label: '品牌与机构合作', note: 'PARTNERS' },
    { value: '03', unit: '种', label: '服务语言', note: 'LANGUAGES' },
    { value: '24', unit: 'H', label: '常规回复时效', note: 'RESPONSE SLA' },
  ],
} as const

/* ---------- Slide 03 ---------- */
export const PROCESS = {
  title: '影像制作与工作流',
  titleEn: 'PRODUCTION & POST',
  caption: 'PRE-PRODUCTION / ON-SET / DELIVERY',
  points: [
    { no: '01', title: '企划与分镜', body: '脚本企划、分镜与拍摄清单，先把要讲的事定清楚。', tag: 'IDEA' },
    { no: '02', title: '拍摄与现场', body: '小规模精干团队，快速布光与现场执行。', tag: 'SHOOT' },
    { no: '03', title: '剪辑与调色', body: '剪辑、调色与多平台画幅适配，一次交付到位。', tag: 'POST' },
  ],
} as const

/* ---------- Slide 04 ---------- */
export type Hub = {
  id: string
  name: string
  nameEn: string
  x: number
  y: number
  works: string
  sector: string
  sla: string
  note: string
  active?: boolean
}

export const HUBS: Hub[] = [
  { id: 'seoul', name: '首尔', nameEn: 'SEOUL · HQ', x: 79, y: 40, works: '04', sector: '美妆 / 零售 / 人物', sla: '24H', note: '总部所在地，承接品牌大使影像、产品广告与现场拍摄。', active: true },
  { id: 'tokyo', name: '东京', nameEn: 'TOKYO · JP', x: 90, y: 36, works: '01', sector: '美妆与时尚', sla: '48H', note: '服务日本美妆与时尚品牌的内容影像需求。' },
  { id: 'shanghai', name: '上海', nameEn: 'SHANGHAI · CN', x: 83, y: 52, works: '01', sector: '免税零售', sla: '48H', note: '零售空间与商业空间影像项目。' },
  { id: 'mianyang', name: '绵阳 · 南扬州', nameEn: 'WEST CHINA', x: 69, y: 50, works: '01', sector: '文旅与城市', sla: '48H', note: '文旅推介会摄影与城市形象影像。' },
  { id: 'global', name: '全球协作', nameEn: 'GLOBAL · REMOTE', x: 26, y: 47, works: '03', sector: '数字品牌内容', sla: '72H', note: '远程协作的品牌内容与社媒素材交付。' },
]

export const MAP = {
  title: '全球项目足迹',
  titleEn: 'GLOBAL FOOTPRINT',
  hint: '点击节点查看区域实绩',
  cardLabel: '区域实绩卡',
  fields: { works: '影像作品', sector: '代表行业', sla: '响应时效' },
} as const

/* ---------- Slide 05 ---------- */
export const CAPABILITIES = {
  title: '核心服务能力',
  titleEn: 'CORE CAPABILITIES',
  items: [
    { no: '01', title: '广告影像', body: 'TVC、品牌广告片与产品影片。从脚本企划、分镜、拍摄到剪辑调色。', tags: ['TVC', 'BRAND FILM'] },
    { no: '02', title: '社交媒体内容', body: '短视频、TikTok 系列与数字广告素材，按平台适配画幅、时长与发布规格。', tags: ['SOCIAL', 'TIKTOK'] },
    { no: '03', title: '品牌视觉设计', body: '品牌识别、电商详情页与社交媒体视觉素材，保持跨媒介一致。', tags: ['IDENTITY', 'E-COMM'] },
    { no: '04', title: 'AI 辅助影像', body: '生成式 AI 与实拍结合，用于创意概念与场景延展。', tags: ['AI', 'CONCEPT'] },
  ],
} as const

/* ---------- Slide 06 ---------- */
export const SPOTLIGHT_01 = {
  index: 'SPOTLIGHT 01',
  title: 'KERASYS Royal Propolis',
  subtitle: '洗护产品广告影像',
  body: '以干净的产品光与明确的画面层级，呈现 Royal Propolis 系列的质感与使用情境。',
  image: IMAGES.beauty,
  alt: IMAGE_ALTS.beauty,
  specs: [
    { k: 'CLIENT', v: 'KERASYS' },
    { k: 'CATEGORY', v: 'BEAUTY / CARE' },
    { k: 'SCOPE', v: 'STILLS + FILM' },
    { k: 'MARKET', v: 'KR / APAC' },
  ],
  footnote: '产品广告 · 首尔',
} as const

/* ---------- Slide 07 ---------- */
export const SPOTLIGHT_02 = {
  index: 'SPOTLIGHT 02',
  title: 'VITALBEAUTIE 内容系列',
  subtitle: '品牌内容与社媒影像',
  body: '为品牌内容矩阵拍摄的一组可延展素材，适配不同平台的画幅与阅读节奏。',
  image: IMAGES.editorial,
  alt: IMAGE_ALTS.editorial,
  telemetry: [
    { k: 'FORMATS', v: '09', unit: '画幅' },
    { k: 'DELIVERY', v: '03', unit: '批次' },
    { k: 'REVIEW', v: '02', unit: '轮' },
  ],
  footnote: '品牌内容 · 多平台适配',
} as const

/* ---------- Slide 08 ---------- */
export const SPOTLIGHT_03 = {
  index: 'SPOTLIGHT 03',
  title: '零售空间与人物现场',
  subtitle: '两处现场，一套视觉语言',
  body: '从免税店的空间影像到品牌人物现场，用一致的色彩与构图逻辑串联不同场景。',
  images: [
    { src: IMAGES.retail, alt: IMAGE_ALTS.retail, caption: '新世界免税店 · Seoul Moon', tag: 'RETAIL SPACE' },
    { src: IMAGES.talent, alt: IMAGE_ALTS.talent, caption: 'mooekiss × 金允植', tag: 'ON-SET' },
  ],
  outcomes: [
    { k: 'SCENES', v: '02' },
    { k: 'CONSISTENCY', v: 'ONE SYSTEM' },
    { k: 'TURNAROUND', v: 'FAST' },
  ],
} as const

/* ---------- Slide 09 ---------- */
export type TierId = 'regional' | 'codev' | 'enterprise'
export type ScaleId = 'single' | 'quarter' | 'annual'

export const TIERS: { id: TierId; name: string; en: string; blurb: string }[] = [
  { id: 'regional', name: '区域影像代理', en: 'REGIONAL PRODUCTION PARTNER', blurb: '单项目制，适合新品发布与节点 Campaign。' },
  { id: 'codev', name: '联合创意制作', en: 'CO-PRODUCTION PARTNER', blurb: '按季度共同企划，内容批量产出。' },
  { id: 'enterprise', name: '品牌年度视觉伙伴', en: 'ENTERPRISE VISUAL PARTNER', blurb: '年度视觉体系，覆盖全渠道内容。' },
]

export const SCALES: { id: ScaleId; label: string; detail: string }[] = [
  { id: 'single', label: '单项目', detail: '01 个项目周期' },
  { id: 'quarter', label: '季度系列', detail: '03 个月连续合作' },
  { id: 'annual', label: '年度全案', detail: '12 个月全渠道覆盖' },
]

export const TIER_MATRIX: Record<TierId, Record<ScaleId, { timeline: string; involvement: string; revisions: string; sla: string }>> = {
  regional: {
    single: { timeline: '03 周', involvement: '01 组拍摄', revisions: '02 轮', sla: '24H' },
    quarter: { timeline: '08 周', involvement: '03 组拍摄', revisions: '03 轮', sla: '24H' },
    annual: { timeline: '48 周', involvement: '12 组拍摄', revisions: '04 轮', sla: '12H' },
  },
  codev: {
    single: { timeline: '02 周', involvement: '01 组共创', revisions: '02 轮', sla: '12H' },
    quarter: { timeline: '08 周', involvement: '04 组共创', revisions: '04 轮', sla: '12H' },
    annual: { timeline: '48 周', involvement: '16 组共创', revisions: '06 轮', sla: '08H' },
  },
  enterprise: {
    single: { timeline: '02 周', involvement: '专属小组', revisions: '03 轮', sla: '08H' },
    quarter: { timeline: '08 周', involvement: '专属小组', revisions: '06 轮', sla: '04H' },
    annual: { timeline: '48 周', involvement: '驻场协同', revisions: '按需', sla: '04H' },
  },
}

export const PARTNERSHIP = {
  title: '合作方案对照',
  titleEn: 'PARTNERSHIP TIERS',
  tierLabel: '选择合作模式',
  scaleLabel: '项目规模',
  rows: [
    { key: 'timeline', label: '交付周期', en: 'TIMELINE' },
    { key: 'involvement', label: '制作投入', en: 'INVOLVEMENT' },
    { key: 'revisions', label: '精修轮次', en: 'REVISIONS' },
    { key: 'sla', label: '协同响应', en: 'SLA' },
  ],
} as const

/* ---------- Slide 10 ---------- */
export type Testimonial = {
  id: string
  quote: string
  role: string
  org: string
  portrait: 'a' | 'b' | 'c'
}

export const TESTIMONIALS: Testimonial[] = [
  { id: 't1', quote: '他们把产品讲清楚了，同时画面留得住。我们不需要再解释一遍品牌想说什么。', role: '国际美妆品牌 · 市场负责人', org: 'BEAUTY / GLOBAL', portrait: 'a' },
  { id: 't2', quote: '从分镜到交付节奏很稳，跨平台的素材一次给齐，我们内部协同省了很多时间。', role: '零售集团 · 品牌视觉负责人', org: 'RETAIL / APAC', portrait: 'b' },
  { id: 't3', quote: '现场团队很小，但判断很准。文旅项目的时间窗口紧，他们没有让我们等。', role: '文旅推介项目 · 制片统筹', org: 'CULTURE / CN', portrait: 'c' },
]

export const ENDORSEMENTS = {
  title: '合作方评价',
  titleEn: 'PARTNER ENDORSEMENTS',
  disclaimer: '以下为合作角色示例，非真实人物署名。',
} as const

/* ---------- Slide 11 ---------- */
export const ASSURANCE = {
  title: '能力与服务保障',
  titleEn: 'CAPABILITY & SERVICE MATRIX',
  tiles: [
    { code: 'CN / KR / EN', title: '三语沟通', body: '中文、한국어、English 均可直接对接。', verified: true },
    { code: 'IDEA → DELIVERY', title: '全流程覆盖', body: '企划、拍摄、剪辑、调色与视觉设计。', verified: true },
    { code: 'PLATFORM READY', title: '平台规格适配', body: '按渠道适配画幅、时长与输出规格。', verified: true },
    { code: 'MASTER ARCHIVE', title: '源文件归档', body: '项目素材与主文件统一整理交付。', verified: true },
    { code: 'CLEAR RIGHTS', title: '版权清晰', body: '交付范围与使用权在合作前明确。', verified: true },
    { code: '24H REPLY', title: '响应机制', body: '工作日内通常 1 个工作日内回复。', verified: true },
  ],
} as const

/* ---------- Slide 12 ---------- */
export const CONTACT = {
  title: '让下一个项目，从一次沟通开始',
  titleEn: 'GLOBAL PARTNERSHIPS',
  body: '告诉我们项目目标、所需内容、预算范围与预期时间。通常 1 个工作日内回复。',
  emailLabel: 'PARTNERSHIP DESK',
  wechatLabel: 'WECHAT',
  citiesLabel: 'STUDIO',
  copyEmail: '复制合作邮箱',
  copied: '已复制',
  print: '打印 / 保存 PDF',
} as const

/* ---------- Presenter notes ---------- */
export const NOTES: string[] = [
  '开场：一句话说明 WXZ STUDIO 是谁、在哪里、做什么。右侧画面用品牌大使影像建立第一印象。',
  '实绩：数字只念四个——14 件作品、9 家合作、3 种语言、24 小时回复。不要逐个解释作品清单。',
  '工作流：强调三个环节都在同一团队内完成，减少客户对接成本。',
  '全球足迹：现场点击 5 个节点，演示区域实绩卡更新。重点说首尔总部与远程协作能力。',
  '能力：按客户实际需求挑两到三项展开，其余一笔带过。',
  '案例一：KERASYS 项目，讲清楚"产品先被看见"的判断，不要堆技术参数。',
  '案例二：VITALBEAUTIE 内容系列，说明多平台适配的实际交付方式。',
  '案例三：两个现场用同一套视觉语言，说明跨场景一致性。',
  '合作方案：先让对方选模式，再切规模；用矩阵直接读交付周期与响应。停留时间最长的一页。',
  '评价：这三句是合作角色示例，不要当作真实署名引用。',
  '保障：逐条快速带过，重点在三语沟通与版权清晰。',
  '收尾：留下邮箱与微信，提示可复制邮箱；如需纸质版可现场打印 PDF。',
]

/* ---------- Slide registry ---------- */
export const SLIDE_TITLES = [
  '封面',
  '使命与实绩',
  '影像制作与工作流',
  '全球项目足迹',
  '核心服务能力',
  'KERASYS 广告影像',
  'VITALBEAUTIE 内容系列',
  '零售空间与人物现场',
  '合作方案对照',
  '合作方评价',
  '能力与服务保障',
  '联系',
] as const
