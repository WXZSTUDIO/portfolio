// Landing page content. The 12-slide deck keeps its own content.ts.
// Every visible string and asset path on the landing page lives here.

import { COMPANY, IMAGES, IMAGE_ALTS, MISSION, CAPABILITIES } from './content'

export const SITE = {
  brand: COMPANY.name,
  nav: [
    { label: '影像', href: '#motion' },
    { label: '作品', href: '#work' },
    { label: '能力', href: '#capabilities' },
    { label: '联系', href: '#contact' },
  ],
  deckLabel: '12 页资料',
  deckHref: './deck.html',
  hero: {
    eyebrow: 'WXZ STUDIO · SEOUL',
    lines: ['vision', 'driven', 'design.'],
    season: '把画面拍得清楚，也让它被记住',
    intro: '影像不只是被看见，更要被记住。WXZ STUDIO 把企划、拍摄与后期放进同一套视觉语言里完成。',
    introAlt: '从一句想法到一支成片，我们让品牌在不同媒介里保持清晰、克制，并且有辨识度。',
    scroll: '向下滚动',
    creditsTitle: '这次呈现，来自这些人',
    credits: [
      { role: '创意 / 企划', name: '先把要讲的事说清楚' },
      { role: '现场 / 拍摄', name: '小团队，快判断' },
      { role: '后期 / 交付', name: '一次给齐，多平台适配' },
    ],
  },
  metric: {
    eyebrow: 'AT A GLANCE',
    items: MISSION.kpis.map(k => ({ value: k.value, unit: k.unit, label: k.label, note: k.note })),
  },
  motion: {
    eyebrow: 'MOTION STUDIES / 03',
    title: '设计在动的时候，才被真正看见。',
    body: '三段界面动态样本。节奏、层级和留白，决定一个品牌被怎样记住。',
    items: [
      { src: './assets/motion/work.mp4', poster: './assets/motion/work.jpg', no: '01', title: '作品索引', en: 'WORK INDEX', note: '把大量内容收进清晰的结构' },
      { src: './assets/motion/product.mp4', poster: './assets/motion/product.jpg', no: '02', title: '产品叙事', en: 'PRODUCT STORY', note: '让信息按顺序被读完' },
      { src: './assets/motion/vision.mp4', poster: './assets/motion/vision.jpg', no: '03', title: '明暗之间', en: 'LIGHT & DARK', note: '用对比建立节奏与气质' },
    ],
  },
  work: {
    eyebrow: 'SELECTED WORK / 06',
    title: '作品，先说话。',
    body: '广告影像、品牌内容、零售空间与人物现场。每一件都来自真实合作。',
    items: [
      { src: IMAGES.cover, alt: IMAGE_ALTS.cover, title: 'MAKE UP FOR EVER × Joshua', tag: 'BRAND FILM' },
      { src: IMAGES.beauty, alt: IMAGE_ALTS.beauty, title: 'KERASYS Royal Propolis', tag: 'CAMPAIGN' },
      { src: IMAGES.editorial, alt: IMAGE_ALTS.editorial, title: 'VITALBEAUTIE', tag: 'CONTENT' },
      { src: IMAGES.retail, alt: IMAGE_ALTS.retail, title: '新世界免税店 Seoul Moon', tag: 'SPACE' },
      { src: IMAGES.talent, alt: IMAGE_ALTS.talent, title: 'mooekiss × 金允植', tag: 'ON SET' },
      { src: IMAGES.process, alt: IMAGE_ALTS.process, title: '从企划到交付', tag: 'PROCESS' },
    ],
  },
  capabilities: {
    eyebrow: 'CAPABILITIES / 04',
    title: '一套语言，贯穿所有画面。',
    items: CAPABILITIES.items.map(item => ({ no: item.no, title: item.title, body: item.body, tags: [...item.tags] })),
  },
  contact: {
    eyebrow: 'START A PROJECT',
    lines: ['frame', 'your', 'brand.'],
    body: '告诉我们项目目标、所需内容、预算范围与预期时间。通常 1 个工作日内回复。',
    emailLabel: 'PARTNERSHIP DESK',
    email: COMPANY.email,
    wechatLabel: 'WECHAT',
    wechat: COMPANY.wechat,
    languagesLabel: 'LANGUAGES',
    languages: COMPANY.languages,
    copy: '复制邮箱',
    copied: '已复制',
    backToDeck: '查看 12 页资料',
    footer: '© 2026 WXZ STUDIO',
  },
} as const
