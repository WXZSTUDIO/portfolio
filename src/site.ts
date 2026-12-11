// Landing page content. The 12-slide deck keeps its own content.ts.
// Every visible string and asset path on the landing page lives here.

import { COMPANY, IMAGES, IMAGE_ALTS } from './content'

export type WorkCategory = 'all' | 'campaign' | 'content' | 'space' | 'people'

export const SITE = {
  brand: COMPANY.name,
  // Hero wordmark is live text in Raleway Bold — no image file.
  wordmark: 'wxz',
  nav: [
    { label: '作品', href: '#work' },
    { label: '服务', href: '#services' },
    { label: '关于', href: '#about' },
    { label: '联系', href: '#contact' },
  ],
  langs: ['中文', 'EN'],
  deckLabel: '12 页资料',
  deckHref: './deck.html',

  hero: {
    left: ['策略', '企划', '品牌'],
    right: ['影像', '设计', '现场'],
    cta: '去作品',
    ctaHref: '#work',
    scroll: 'SCROLL',
  },

  intro: {
    stats: [
      { value: '14+', label: '品牌影像作品' },
      { value: '09+', label: '合作品牌与机构' },
      { value: '03', label: '服务语言' },
      { value: '10Y', label: '影像与制作经验' },
    ],
    body: 'WXZ STUDIO 常驻首尔，为品牌提供从企划、拍摄到后期的影像服务。我们把画面拍清楚，也让它被记住——广告、品牌内容、零售空间与人物现场，使用同一套视觉语言。',
    more: '更多关于我们',
    moreHref: '#about',
    buttons: [
      { label: '免费聊聊项目', href: '#contact', primary: true },
      { label: '常见问题', href: '#faq', primary: false },
    ],
  },

  work: {
    eyebrow: 'PROJECTS',
    title: '作品',
    arrow: '↗',
    body: '选择分类，快速浏览我们做过的项目。每一件都来自真实合作。',
    categories: [
      { id: 'all', label: '全部', count: 14 },
      { id: 'campaign', label: '广告影像', count: 5 },
      { id: 'content', label: '品牌内容', count: 3 },
      { id: 'space', label: '零售空间', count: 2 },
      { id: 'people', label: '人物现场', count: 4 },
    ] as { id: WorkCategory; label: string; count: number }[],
    items: [
      { src: IMAGES.cover, alt: IMAGE_ALTS.cover, title: 'MAKE UP FOR EVER × Joshua', category: 'campaign', categoryLabel: '广告影像' },
      { src: IMAGES.beauty, alt: IMAGE_ALTS.beauty, title: 'KERASYS Royal Propolis', category: 'campaign', categoryLabel: '广告影像' },
      { src: IMAGES.celeb, alt: IMAGE_ALTS.celeb, title: '田小娟 · 侧拍影像', category: 'people', categoryLabel: '人物现场' },
      { src: IMAGES.bts, alt: IMAGE_ALTS.bts, title: '章浩 · 拍摄花絮', category: 'people', categoryLabel: '人物现场' },
      { src: IMAGES.editorial, alt: IMAGE_ALTS.editorial, title: 'VITALBEAUTIE 内容系列', category: 'content', categoryLabel: '品牌内容' },
      { src: IMAGES.eccoobix, alt: IMAGE_ALTS.eccoobix, title: 'ECOOBIX × 韩维辰', category: 'campaign', categoryLabel: '广告影像' },
      { src: IMAGES.perfume, alt: IMAGE_ALTS.perfume, title: 'KERASYS 香水系列', category: 'campaign', categoryLabel: '广告影像' },
      { src: IMAGES.portre, alt: IMAGE_ALTS.portre, title: 'Portré 产品影像', category: 'content', categoryLabel: '品牌内容' },
      { src: IMAGES.cocktail, alt: IMAGE_ALTS.cocktail, title: '醒可安 · 彩虹鸡尾酒', category: 'content', categoryLabel: '品牌内容' },
      { src: IMAGES.retail, alt: IMAGE_ALTS.retail, title: '新世界免税店 Seoul Moon', category: 'space', categoryLabel: '零售空间' },
      { src: IMAGES.airport, alt: IMAGE_ALTS.airport, title: '新世界 F&B · 仁川机场', category: 'space', categoryLabel: '零售空间' },
      { src: IMAGES.fanmeet, alt: IMAGE_ALTS.fanmeet, title: 'HY · 李敏镐见面会', category: 'people', categoryLabel: '人物现场' },
      { src: IMAGES.talent, alt: IMAGE_ALTS.talent, title: 'mooekiss × 金允植', category: 'people', categoryLabel: '人物现场' },
      { src: IMAGES.wedding, alt: IMAGE_ALTS.wedding, title: '婚礼影像', category: 'campaign', categoryLabel: '广告影像' },
    ] as { src: string; alt: string; title: string; category: WorkCategory; categoryLabel: string }[],
    more: '更多作品',
    archive: '查看 12 页资料',
  },

  services: {
    eyebrow: 'SERVICES',
    title: 'Everything',
    titleAlt: 'under one roof.',
    body: '策略、设计与影像制作在同一个团队里完成。没有层层转包，你直接和真正执行的人沟通。常驻首尔，服务全球客户。',
    all: '全部服务',
    allHref: '#contact',
    items: [
      { no: '01', title: '广告影像', body: 'TVC、品牌广告片与产品影片。从脚本企划、分镜、拍摄到剪辑调色，一次交付到位。', tags: ['TVC', 'BRAND FILM', 'POST'] },
      { no: '02', title: '品牌内容', body: '为品牌内容矩阵拍摄可延展的素材，按平台适配画幅、时长与发布节奏。', tags: ['CONTENT', 'SOCIAL', 'TIKTOK'] },
      { no: '03', title: '品牌视觉设计', body: '品牌识别、电商详情页与社交媒体视觉素材，保持跨媒介的一致语言。', tags: ['IDENTITY', 'E-COMM', 'PRINT'] },
      { no: '04', title: 'AI 辅助影像', body: '生成式 AI 与实拍结合，用于创意概念、分镜预览与场景延展。', tags: ['AI', 'CONCEPT', 'PREVIS'] },
      { no: '05', title: '企划与分镜', body: '先把要讲的事定清楚。脚本、分镜、拍摄清单与现场执行方案一次给齐。', tags: ['IDEA', 'STORYBOARD', 'PLAN'] },
      { no: '06', title: '现场拍摄', body: '小规模精干团队，快速布光与现场判断，适合时间窗口紧的品牌项目。', tags: ['ON SET', 'LIGHTING', 'CREW'] },
      { no: '07', title: '剪辑与调色', body: '剪辑、调色、字幕与多平台画幅适配，输出规格按投放渠道整理。', tags: ['EDIT', 'COLOR', 'DELIVERY'] },
      { no: '08', title: '影像顾问与交付', body: '从素材归档到使用授权，把交付范围与版权边界在合作前明确。', tags: ['ARCHIVE', 'RIGHTS', 'SLA'] },
    ],
  },

  quick: {
    eyebrow: 'FREE PROJECT BRIEF',
    title: '先把项目聊清楚，再开始。',
    body: '告诉我们你是谁、要拍什么、希望什么时候上线。我们会在 1 个工作日内回复，先给出可执行的判断。',
    cta: '免费聊聊项目',
    ctaHref: 'mailto:wxzstudio414@gmail.com',
    steps: [
      { no: '01', title: '留下项目信息', body: '品牌、内容类型、预算范围与时间。约 2 分钟。' },
      { no: '02', title: '1 个工作日内回复', body: '我们先判断可行性，再给出初步方向。' },
      { no: '03', title: '再决定是否合作', body: '沟通清楚后再谈执行，不急着下结论。' },
    ],
  },

  about: {
    eyebrow: 'ABOUT US',
    title: 'We shape',
    titleAlt: 'visual stories.',
    body: 'WXZ STUDIO 把创意判断和制作执行放在同一个团队里。从一支广告到一组社媒素材，我们关注画面是否清楚、是否一致，以及是否真的被记住。',
    closing: '我们用影像建立识别，也用节奏和排版让它变得可记忆。广告、品牌内容与现场拍摄，都可以从同一套语言出发。',
    stats: [
      { label: 'Experience', value: '10Y' },
      { label: 'Brands', value: '14+' },
      { label: 'Projects', value: '09+' },
      { label: 'Reply time', value: '24H' },
    ],
    toolsLabel: 'TOOLS',
    tools: ['Plus Jakarta Sans', 'JetBrains Mono', 'Raleway', 'React', 'Vite', 'Tailwind', 'GSAP', 'Figma', 'Photoshop', 'Lightroom', 'Premiere', 'DaVinci Resolve'],
  },

  brandWall: {
    eyebrow: 'CLIENTS',
    note: '合作与服务过的品牌',
    items: ['MAKE UP FOR EVER', 'KERASYS', 'VITALBEAUTIE', 'SHINSEGAE', 'mooekiss', 'Samyang', 'Buldak', 'Hwahae', 'HY'],
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Everything you',
    titleAlt: 'need to know',
    body: '关于合作方式、周期与交付，我们把它说清楚。',
    contact: '还有问题？',
    contactCta: '现在联系',
    items: [
      { q: '一次品牌影像项目大概需要多久？', a: '常规广告或品牌内容从企划到交付约 2–3 周；涉及多场景、多平台批量素材的项目通常为 4–8 周。具体周期在第一次沟通后确定。' },
      { q: '可以只拍不剪，或者只做后期吗？', a: '可以。我们可以按项目阶段参与，也可以覆盖全流程。报价会按实际范围拆分，不捆绑不需要的服务。' },
      { q: '你们在哪些城市可以做项目？', a: '常驻首尔，可承接中国、日本与亚太地区的拍摄项目。远程协作的品牌内容也可按线上流程完成。' },
      { q: '交付包含哪些格式？', a: '按投放渠道整理主文件、社媒画幅、字幕版本与源文件归档。版权与使用权范围在合作前写清楚。' },
      { q: '拍摄前需要提供什么？', a: '品牌资料、产品信息、目标平台与期望时间。若还没有完整脚本，我们会先帮你把要讲的事定下来。' },
      { q: '如何开始合作？', a: '先发邮件或微信说明项目目标、内容类型、预算范围和时间。通常 1 个工作日内回复。' },
    ],
  },

  contact: {
    eyebrow: 'GET IN TOUCH!',
    title: '准备好开始了吗？',
    body: '告诉我们你的项目目标、所需内容、预算范围与预期时间。',
    emailLabel: 'PARTNERSHIP DESK',
    email: COMPANY.email,
    wechatLabel: 'WECHAT',
    wechat: COMPANY.wechat,
    languagesLabel: 'LANGUAGES',
    languages: COMPANY.languages,
    copy: '复制邮箱',
    copied: '已复制',
    message: '发邮件聊聊',
    schedule: '复制微信',
    step1: '第 1 步 · 联系',
    step2: '第 2 步 · 项目信息',
    next: '下一步',
  },

  footer: {
    brand: 'WXZ STUDIO',
    tagline: '把画面拍得清楚，也让它被记住。',
    columns: [
      { title: '导航', links: [
        { label: '作品', href: '#work' },
        { label: '服务', href: '#services' },
        { label: '关于', href: '#about' },
        { label: '联系', href: '#contact' },
      ] },
      { title: '更多', links: [
        { label: '12 页资料', href: './deck.html' },
        { label: '常见问题', href: '#faq' },
      ] },
    ],
    copyright: '© 2026 WXZ STUDIO',
    seoul: 'SEOUL · GLOBAL CLIENTS',
  },
} as const
