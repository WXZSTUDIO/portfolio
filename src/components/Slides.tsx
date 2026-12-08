import { useState } from 'react'
import {
  ASSURANCE, CAPABILITIES, COMPANY, CONTACT, COVER, ENDORSEMENTS, IMAGE_ALTS, IMAGES,
  MISSION, PARTNERSHIP, PROCESS, SPOTLIGHT_01, SPOTLIGHT_02, SPOTLIGHT_03, TESTIMONIALS,
  type Hub,
} from '../content'
import WorldMap from './WorldMap'
import TierComparator from './TierComparator'
import Portrait from './Portrait'

function SlideHead({ no, kicker, title, dark = false }: { no: string; kicker: string; title: string; dark?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-3 mb-4 md:mb-6">
      <div>
        <div className="eyebrow">{kicker}</div>
        <h2 className="slide-title mt-2">{title}</h2>
      </div>
      <span className={`font-mono text-[10px] tracking-widest ${dark ? 'text-stone/50' : 'text-graphite/70'}`}>{no}</span>
    </div>
  )
}

/* 01 — Cover spread */
export function CoverSlide() {
  return (
    <div className="slide flex-col md:flex-row gap-0 p-0 fade-enter">
      <div className="cover-side w-full md:w-1/2 flex flex-col justify-between p-7 md:p-[clamp(32px,4.2vw,64px)]">
        <div>
          <div className="eyebrow">{COMPANY.eyebrow}</div>
          <h1 className="font-display font-extrabold tracking-[-.055em] leading-[.95] mt-5 md:mt-8 text-[clamp(44px,7.2vw,104px)]">
            {COMPANY.name}
          </h1>
          <p className="font-display font-semibold tracking-tight mt-3 md:mt-5 text-[clamp(16px,2vw,30px)]">
            {COMPANY.tagline}
          </p>
          <p className="font-mono text-[10px] md:text-xs tracking-wider text-graphite mt-2">{COMPANY.taglineEn}</p>
        </div>
        <div className="mt-6 md:mt-0">
          <div className="rule-copper mb-5" />
          <div className="flex flex-wrap gap-x-4 gap-y-2 items-baseline">
            {COVER.credentialStrip.map((c, i) => (
              <span key={c} className="flex items-baseline gap-4">
                {i > 0 && <span className="text-copper">·</span>}
                <span className="font-mono text-[10px] md:text-xs tracking-wide text-charcoal">{c}</span>
              </span>
            ))}
          </div>
          <div className="font-mono text-[9px] md:text-[11px] tracking-widest text-graphite mt-4">{COMPANY.cities}</div>
        </div>
      </div>
      <div className="cover-photo w-full md:w-1/2 relative min-h-[220px] md:min-h-0">
        <img src={IMAGES.cover} alt={IMAGE_ALTS.cover} className="absolute inset-0 w-full h-full object-cover" />
        <div className="photo-caption absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/80 to-transparent p-5 md:p-7 pt-16">
          <div className="font-mono text-[9px] md:text-[11px] tracking-widest text-stone caption">{COVER.imageCaption}</div>
        </div>
      </div>
    </div>
  )
}

/* 02 — Mission & metrics */
export function MissionSlide() {
  return (
    <div className="slide fade-enter">
      <SlideHead no="02 / 12" kicker={MISSION.titleEn} title={MISSION.title} />
      <p className="slide-sub max-w-[70ch] mb-5 md:mb-8">{MISSION.statement}</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {MISSION.kpis.map((k) => (
          <div key={k.note} className="border border-hairline rounded-plate p-4 md:p-5 bg-white/50 flex flex-col justify-between min-h-[112px] md:min-h-[150px]">
            <div>
              <div className="font-display font-extrabold tracking-tight text-[clamp(34px,4.6vw,64px)] leading-none text-emerald">
                {k.value}<span className="text-copper text-[.45em] ml-1">{k.unit}</span>
              </div>
              <div className="text-xs md:text-sm font-medium mt-2">{k.label}</div>
            </div>
            <div className="font-mono text-[8px] md:text-[9px] tracking-widest text-graphite mt-3">{k.note}</div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-5 md:pt-8 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 border-t border-hairline">
        {MISSION.pillars.map((p) => (
          <div key={p.no} className="flex gap-3">
            <span className="font-mono text-[10px] text-copper mt-1">{p.no}</span>
            <div>
              <div className="font-display font-bold text-sm md:text-lg">{p.title}</div>
              <div className="slide-sub mt-1 text-[11px] md:text-xs">{p.body}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 03 — Production workflow */
export function ProcessSlide() {
  return (
    <div className="slide fade-enter">
      <SlideHead no="03 / 12" kicker={PROCESS.titleEn} title={PROCESS.title} />
      <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-4 md:gap-6">
        <div className="w-full md:w-[44%] plate relative min-h-[180px] md:min-h-0">
          <img src={IMAGES.process} alt={IMAGE_ALTS.process} className="w-full h-full object-cover" />
          <span className="absolute bottom-3 left-3 font-mono text-[9px] tracking-widest text-stone bg-charcoal/70 px-2 py-1 rounded-badge caption">
            {PROCESS.caption}
          </span>
        </div>
        <div className="flex-1 flex flex-col justify-between gap-3 md:gap-4">
          {PROCESS.points.map((p) => (
            <div key={p.no} className="flex-1 border border-hairline rounded-plate bg-white/50 p-4 md:p-5 flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <span className="badge border-emerald text-emerald">{p.tag}</span>
                <h3 className="font-display font-bold text-base md:text-2xl">{p.no} · {p.title}</h3>
              </div>
              <p className="slide-sub mt-2 text-[11px] md:text-sm max-w-[54ch]">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* 04 — Interactive global footprint */
export function FootprintSlide() {
  const [selected, setSelected] = useState('seoul')
  return (
    <div className="slide fade-enter">
      <SlideHead no="04 / 12" kicker="GLOBAL FOOTPRINT" title="全球项目足迹" />
      <WorldMap selected={selected} onSelect={(h: Hub) => setSelected(h.id)} />
    </div>
  )
}

/* 05 — Capabilities */
export function CapabilitiesSlide() {
  return (
    <div className="slide fade-enter">
      <SlideHead no="05 / 12" kicker={CAPABILITIES.titleEn} title={CAPABILITIES.title} />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 md:gap-4 flex-1 min-h-0">
        {CAPABILITIES.items.map((it, i) => (
          <article
            key={it.no}
            className={`rounded-plate border border-hairline p-4 md:p-5 flex flex-col ${i === 0 ? 'bg-charcoal text-stone' : 'bg-white/55'}`}
          >
            <div className={`font-mono text-[10px] tracking-widest ${i === 0 ? 'text-copper' : 'text-emerald'}`}>{it.no}</div>
            <h3 className="font-display font-bold text-base md:text-xl mt-3">{it.title}</h3>
            <p className={`mt-2 text-[11px] md:text-xs leading-relaxed ${i === 0 ? 'text-stone/70' : 'text-graphite'}`}>{it.body}</p>
            <div className="mt-auto pt-4 flex flex-wrap gap-1">
              {it.tags.map((t) => (
                <span key={t} className={`badge ${i === 0 ? 'border-stone/30' : ''}`}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

/* 06 — Spotlight 01 */
export function SpotlightOne() {
  return (
    <div className="slide fade-enter">
      <SlideHead no="06 / 12" kicker={SPOTLIGHT_01.index} title={SPOTLIGHT_01.title} />
      <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-4 md:gap-6">
        <div className="w-full md:w-[52%] plate min-h-[180px] md:min-h-0 relative">
          <img src={SPOTLIGHT_01.image} alt={SPOTLIGHT_01.alt} className="w-full h-full object-cover object-top" />
          <span className="absolute top-3 left-3 badge bg-stone/90 border-stone caption">{SPOTLIGHT_01.footnote}</span>
        </div>
        <div className="flex-1 flex flex-col">
          <h3 className="font-display font-bold text-lg md:text-2xl">{SPOTLIGHT_01.subtitle}</h3>
          <p className="slide-sub mt-3">{SPOTLIGHT_01.body}</p>
          <div className="grid grid-cols-2 gap-2 mt-5">
            {SPOTLIGHT_01.specs.map((s) => (
              <div key={s.k} className="border border-hairline rounded-badge p-3 bg-white/50">
                <div className="font-mono text-[8px] tracking-widest text-graphite">{s.k}</div>
                <div className="font-mono text-[11px] md:text-sm mt-1 font-medium">{s.v}</div>
              </div>
            ))}
          </div>
          <div className="mt-auto pt-4 border-t border-hairline font-mono text-[9px] tracking-widest text-graphite">
            TECHNICAL SPECIFICATION SHEET
          </div>
        </div>
      </div>
    </div>
  )
}

/* 07 — Spotlight 02 */
export function SpotlightTwo() {
  return (
    <div className="slide fade-enter">
      <div className="flex-1 min-h-0 flex flex-col-reverse md:flex-row gap-4 md:gap-6">
        <div className="w-full md:w-[42%] flex flex-col justify-center">
          <div className="eyebrow">{SPOTLIGHT_02.index}</div>
          <h2 className="slide-title mt-2">{SPOTLIGHT_02.title}</h2>
          <h3 className="font-display font-bold text-base md:text-xl mt-4">{SPOTLIGHT_02.subtitle}</h3>
          <p className="slide-sub mt-3">{SPOTLIGHT_02.body}</p>
          <div className="grid grid-cols-3 gap-2 mt-5">
            {SPOTLIGHT_02.telemetry.map((t) => (
              <div key={t.k} className="border-l-2 border-copper pl-2">
                <div className="font-mono text-[8px] tracking-wider text-graphite">{t.k}</div>
                <div className="font-display font-extrabold text-xl md:text-3xl leading-none mt-1">{t.v}</div>
                <div className="text-[10px] text-graphite">{t.unit}</div>
              </div>
            ))}
          </div>
          <div className="font-mono text-[9px] tracking-widest text-graphite mt-5">{SPOTLIGHT_02.footnote}</div>
        </div>
        <div className="w-full md:w-[58%] plate min-h-[200px] md:min-h-0">
          <img src={SPOTLIGHT_02.image} alt={SPOTLIGHT_02.alt} className="w-full h-full object-cover object-top" />
        </div>
      </div>
    </div>
  )
}

/* 08 — Spotlight 03 dual visual */
export function SpotlightThree() {
  return (
    <div className="slide fade-enter">
      <SlideHead no="08 / 12" kicker={SPOTLIGHT_03.index} title={SPOTLIGHT_03.title} />
      <p className="slide-sub mb-4 md:mb-5 max-w-[70ch]">{SPOTLIGHT_03.body}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 flex-1 min-h-0">
        {SPOTLIGHT_03.images.map((im) => (
          <figure key={im.src} className="plate relative m-0 min-h-[150px] md:min-h-0">
            <img src={im.src} alt={im.alt} className="w-full h-full object-cover object-top" />
            <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/85 to-transparent text-stone p-4 pt-12">
              <div className="font-mono text-[8px] tracking-widest text-stone/70">{im.tag}</div>
              <div className="font-display font-semibold text-xs md:text-sm mt-1 caption">{im.caption}</div>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-3 mt-4 pt-3 border-t border-hairline">
        {SPOTLIGHT_03.outcomes.map((o) => (
          <div key={o.k}>
            <div className="font-mono text-[8px] tracking-widest text-graphite">{o.k}</div>
            <div className="font-display font-bold text-sm md:text-base">{o.v}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 09 — Partnership tier comparator */
export function PartnershipSlide() {
  return (
    <div className="slide fade-enter">
      <SlideHead no="09 / 12" kicker={PARTNERSHIP.titleEn} title={PARTNERSHIP.title} />
      <TierComparator />
    </div>
  )
}

/* 10 — Endorsements */
export function EndorsementSlide() {
  return (
    <div className="slide fade-enter">
      <SlideHead no="10 / 12" kicker={ENDORSEMENTS.titleEn} title={ENDORSEMENTS.title} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 flex-1 min-h-0">
        {TESTIMONIALS.map((t) => (
          <figure key={t.id} className="border border-hairline rounded-plate bg-white/55 p-4 md:p-5 flex flex-col m-0">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border border-hairline shrink-0">
              <Portrait variant={t.portrait} />
            </div>
            <blockquote className="font-display font-semibold text-xs md:text-base leading-relaxed mt-4 flex-1">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-4 pt-3 border-t border-hairline">
              <div className="text-[11px] md:text-xs font-medium">{t.role}</div>
              <div className="font-mono text-[8px] tracking-widest text-graphite mt-1">{t.org}</div>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="font-mono text-[9px] text-graphite mt-4">{ENDORSEMENTS.disclaimer}</div>
    </div>
  )
}

/* 11 — Assurance matrix */
export function AssuranceSlide() {
  return (
    <div className="slide fade-enter">
      <SlideHead no="11 / 12" kicker={ASSURANCE.titleEn} title={ASSURANCE.title} />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 flex-1 min-h-0">
        {ASSURANCE.tiles.map((tile) => (
          <div key={tile.code} className="border border-hairline rounded-plate bg-white/55 p-4 md:p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-2">
              <span className="badge">{tile.code}</span>
              {tile.verified && (
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-emerald shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-label="verified">
                  <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <div>
              <h3 className="font-display font-bold text-sm md:text-lg">{tile.title}</h3>
              <p className="slide-sub mt-1 text-[10px] md:text-xs">{tile.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* 12 — Contact */
export function ContactSlide() {
  const [copied, setCopied] = useState(false)
  function copyEmail() {
    const done = () => { setCopied(true); window.setTimeout(() => setCopied(false), 2000) }
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(COMPANY.email).then(done, fallback)
    else fallback()
    function fallback() {
      const ta = document.createElement('textarea')
      ta.value = COMPANY.email
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      try { document.execCommand('copy'); done() } catch { /* noop */ }
      document.body.removeChild(ta)
    }
  }
  return (
    <div className="slide dark fade-enter">
      <div className="flex-1 flex flex-col justify-center">
        <div className="eyebrow">{CONTACT.titleEn}</div>
        <h2 className="font-display font-extrabold tracking-[-.05em] leading-[1.05] mt-4 text-[clamp(32px,5.4vw,76px)] max-w-[16ch]">
          {COMPANY.name}<br />{CONTACT.title}
        </h2>
        <div className="rule-copper my-6" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-[52rem]">
          <div>
            <div className="font-mono text-[9px] tracking-widest text-stone/50">{CONTACT.emailLabel}</div>
            <a href={`mailto:${COMPANY.email}`} className="font-mono text-[11px] md:text-sm text-stone break-all hover:text-emerald transition-colors">
              {COMPANY.email}
            </a>
          </div>
          <div>
            <div className="font-mono text-[9px] tracking-widest text-stone/50">{CONTACT.wechatLabel}</div>
            <div className="font-display font-bold text-sm md:text-base">{COMPANY.wechat}</div>
          </div>
          <div>
            <div className="font-mono text-[9px] tracking-widest text-stone/50">{CONTACT.citiesLabel}</div>
            <div className="font-display font-bold text-sm md:text-base">{COMPANY.cities}</div>
          </div>
        </div>
        <p className="slide-sub mt-6 max-w-[60ch]">{CONTACT.body}</p>
        <div className="flex flex-wrap gap-3 mt-6">
          <button type="button" onClick={copyEmail} className="hud-btn active hover:!bg-emerald">
            {copied ? CONTACT.copied : CONTACT.copyEmail}
          </button>
          <button type="button" onClick={() => window.print()} className="hud-btn hover:!bg-stone/10">
            {CONTACT.print}
          </button>
        </div>
      </div>
      <div className="font-mono text-[9px] tracking-widest text-stone/40 pt-4 border-t border-stone/20">
        {COMPANY.languages} · © 2026 {COMPANY.name}
      </div>
    </div>
  )
}

export const SLIDES = [
  CoverSlide, MissionSlide, ProcessSlide, FootprintSlide, CapabilitiesSlide, SpotlightOne,
  SpotlightTwo, SpotlightThree, PartnershipSlide, EndorsementSlide, AssuranceSlide, ContactSlide,
]
