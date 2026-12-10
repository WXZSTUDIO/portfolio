import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, Copy, Minus, Plus } from 'lucide-react'
import { SITE, type WorkCategory } from './site'

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(n => n.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).classList.add('is-visible')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' })
    nodes.forEach(n => io.observe(n))
    return () => io.disconnect()
  }, [])
}

function TopNav() {
  return (
    <nav className="topnav">
      <a className="nav-brand mono" href="#top">{SITE.brand}</a>
      <div className="nav-center">
        {SITE.nav.map(n => <a key={n.href} href={n.href} className="mono">{n.label}</a>)}
      </div>
      <div className="nav-right">
        <span className="mono lang">{SITE.langs[0]} / {SITE.langs[1]}</span>
        <a className="pill pill-outline mono" href={SITE.deckHref}>{SITE.deckLabel} <ArrowUpRight size={13} /></a>
      </div>
    </nav>
  )
}

/* ------------------------------------------------------------------ *
 * Liquid-glass wordmark
 *
 * One <text> per letter, laid out with measured widths so w / x / z never
 * touch. Every visual layer re-uses the exact same glyph geometry; the
 * glow is drawn by SVG stroke on the glyph OUTLINE, not by stacked copies
 * of the whole word. A dash pattern with a 2000u period is animated by
 * exactly one period (stroke-dashoffset 0 → -2000), so the light band
 * travels along the contour and loops with no seam.
 * ------------------------------------------------------------------ */
const CHARS = SITE.wordmark.split('')
const LAP = 5.2 // seconds per seamless lap (4s–6s band)

function GlyphSet({ className, filter }: { className: string; filter?: string }) {
  return (
    <g className={`lg-set ${className}`} filter={filter}>
      {CHARS.map((ch, i) => (
        <text
          key={ch}
          className="lg-glyph"
          data-ch={ch}
          y={250}
          textAnchor="start"
          // Stagger each glyph by 1/3 of a lap: the beam relays w → x → z.
          style={{ animationDelay: `${(-i * LAP) / CHARS.length}s` }}
        >{ch}</text>
      ))}
    </g>
  )
}

function LiquidMark() {
  const svgRef = useRef<SVGSVGElement>(null)

  // Measure the real glyph advances once Raleway is ready, then place the
  // three letters with an even, positive gap and centre the whole group.
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    let cancelled = false
    const layout = () => {
      if (cancelled) return
      const probe = (ch: string) =>
        svg.querySelector<SVGTextElement>(`.lg-body .lg-glyph[data-ch="${ch}"]`)
      const widths = CHARS.map(ch => {
        const node = probe(ch)
        return node ? node.getComputedTextLength() : 210
      })
      const gap = 54
      const total = widths.reduce((a, b) => a + b, 0) + gap * (CHARS.length - 1)
      let x = (1000 - total) / 2
      const xs = widths.map(w => { const at = x; x += w + gap; return at })
      svg.querySelectorAll<SVGTextElement>('.lg-glyph[data-ch]').forEach(node => {
        const i = CHARS.indexOf(node.getAttribute('data-ch') || '')
        if (i >= 0) node.setAttribute('x', xs[i].toFixed(2))
      })
      svg.classList.add('is-ready')
    }
    document.fonts.ready.then(layout)
    const fallback = window.setTimeout(layout, 900)
    return () => { cancelled = true; window.clearTimeout(fallback) }
  }, [])

  return (
    <svg className="lg-svg" viewBox="0 0 1000 400" ref={svgRef} aria-hidden="true">
      <defs>
        {/* Flow palette. All three stops read CSS variables → easy to retune. */}
        <linearGradient id="lg-flow" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">
          <stop offset="0" style={{ stopColor: 'var(--lg-cyan)' }} />
          <stop offset=".20" style={{ stopColor: 'var(--lg-emerald)' }} />
          <stop offset=".42" style={{ stopColor: 'var(--lg-amber)' }} />
          <stop offset=".62" style={{ stopColor: 'var(--lg-cyan)' }} />
          <stop offset=".82" style={{ stopColor: 'var(--lg-emerald)' }} />
          <stop offset="1" style={{ stopColor: 'var(--lg-cyan)' }} />
        </linearGradient>

        {/* Glass body: bright top edge, deep translucent core, warm bottom bounce. */}
        <linearGradient id="lg-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: '#ffffff', stopOpacity: .22 }} />
          <stop offset=".22" style={{ stopColor: 'var(--lg-cyan)', stopOpacity: .12 }} />
          <stop offset=".52" style={{ stopColor: '#0a1224', stopOpacity: .82 }} />
          <stop offset=".78" style={{ stopColor: 'var(--lg-amber)', stopOpacity: .09 }} />
          <stop offset="1" style={{ stopColor: '#ffffff', stopOpacity: .14 }} />
        </linearGradient>

        {/* Narrow diagonal specular stripe. */}
        <linearGradient id="lg-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: '#ffffff', stopOpacity: 0 }} />
          <stop offset=".34" style={{ stopColor: '#ffffff', stopOpacity: 0 }} />
          <stop offset=".44" style={{ stopColor: '#ffffff', stopOpacity: .6 }} />
          <stop offset=".50" style={{ stopColor: '#ffffff', stopOpacity: .12 }} />
          <stop offset=".58" style={{ stopColor: '#ffffff', stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: '#ffffff', stopOpacity: 0 }} />
        </linearGradient>

        {/* Inset glow: top + bottom inner light. */}
        <linearGradient id="lg-inset" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: '#ffffff', stopOpacity: .3 }} />
          <stop offset=".18" style={{ stopColor: '#ffffff', stopOpacity: .07 }} />
          <stop offset=".45" style={{ stopColor: '#ffffff', stopOpacity: 0 }} />
          <stop offset=".86" style={{ stopColor: '#ffffff', stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: '#d2f0ff', stopOpacity: .18 }} />
        </linearGradient>

        {/* Three stacked gaussian blurs → soft ambient bloom around the beam. */}
        <filter id="lg-bloom" x="-70%" y="-70%" width="240%" height="240%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="26" result="b1" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="13" result="b2" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b3" />
          <feMerge>
            <feMergeNode in="b1" />
            <feMergeNode in="b2" />
            <feMergeNode in="b3" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* 1. constant, very soft coloured contour so the glass never looks flat */}
      <GlyphSet className="lg-ambient" />
      {/* 2. the flowing beam + its multi-blur halo */}
      <GlyphSet className="lg-bloom" filter="url(#lg-bloom)" />
      {/* 3. liquid-glass body */}
      <GlyphSet className="lg-body" />
      {/* 4. light bleeding through the glass → faint internal refraction */}
      <GlyphSet className="lg-refract" />
      {/* 5. clean static outline / flow track */}
      <GlyphSet className="lg-track" />
      {/* 6. white-hot beam core */}
      <GlyphSet className="lg-beam-core" />
      {/* 7. specular highlight, inset glow, crisp rim */}
      <GlyphSet className="lg-sheen" />
      <GlyphSet className="lg-inset" />
      <GlyphSet className="lg-rim" />
    </svg>
  )
}

function Hero() {
  const h = SITE.hero
  const zoneRef = useRef<HTMLDivElement>(null)
  const scaleRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const zone = zoneRef.current
    const scaleEl = scaleRef.current
    if (!zone || !scaleEl) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      scaleEl.style.transform = 'translate3d(0,0,0) scale(1)'
      return
    }

    let raf = 0
    const render = () => {
      raf = 0
      const rect = zone.getBoundingClientRect()
      const travel = Math.max(1, rect.height - window.innerHeight)
      const p = Math.min(1, Math.max(0, -rect.top / travel))
      const eased = p * p * (3 - 2 * p) // smoothstep
      // transform only → compositor, no reflow. Hover scale lives on a
      // separate nested node so the two transforms never overwrite.
      scaleEl.style.transform = `translate3d(0,0,0) scale(${(1 - eased * 0.78).toFixed(4)})`
      zone.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(render) }
    render()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Hover: change playbackRate instead of animation-duration → the beam
  // speeds up continuously with no phase jump or restart.
  useEffect(() => {
    const mark = markRef.current
    if (!mark || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const setRate = (rate: number) => {
      mark.querySelectorAll<SVGTextElement>('.lg-glyph').forEach(node => {
        node.getAnimations().forEach(a => { a.playbackRate = rate })
      })
    }
    const enter = () => setRate(1.7)
    const leave = () => setRate(1)
    mark.addEventListener('pointerenter', enter)
    mark.addEventListener('pointerleave', leave)
    return () => {
      mark.removeEventListener('pointerenter', enter)
      mark.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div className="hero-zone" id="top" ref={zoneRef}>
      <header className="hero">
        <div className="hero-side hero-side-left mono hero-chrome">
          {h.left.map(t => <span key={t}>{t}</span>)}
        </div>

        <div className="hero-mark" ref={markRef} role="img" aria-label={`${SITE.brand} wordmark`}>
          <div className="mark-scale" ref={scaleRef}>
            <div className="mark-frame">
              <div className="lg-aura" aria-hidden="true" />
              <div className="lg-plate" aria-hidden="true" />
              <LiquidMark />
            </div>
          </div>
        </div>

        <div className="hero-side hero-side-right mono hero-chrome">
          {h.right.map(t => <span key={t}>{t}</span>)}
        </div>
        <a className="pill pill-outline hero-cta mono hero-chrome" href={h.ctaHref}>{h.cta} <ArrowUpRight size={14} /></a>
        <a className="hero-scroll mono hero-chrome" href="#intro"><ArrowDown size={13} /> {h.scroll}</a>
      </header>
    </div>
  )
}

function Intro() {
  const s = SITE.intro
  return (
    <section className="intro" id="intro" data-reveal>
      <div className="stat-strip">
        {s.stats.map(st => (
          <div className="stat" key={st.label}>
            <span className="stat-value">{st.value}</span>
            <span className="mono stat-label">{st.label}</span>
          </div>
        ))}
      </div>
      <div className="intro-main">
        <p className="intro-body">{s.body}</p>
        <a className="mono intro-more" href={s.moreHref}>{s.more} <ArrowUpRight size={14} /></a>
      </div>
      <div className="intro-actions">
        {s.buttons.map(b => (
          <a key={b.label} className={`pill mono ${b.primary ? 'pill-blue' : 'pill-outline'}`} href={b.href}>
            {b.label} <ArrowUpRight size={13} />
          </a>
        ))}
      </div>
    </section>
  )
}

function WorkSection() {
  const s = SITE.work
  const [active, setActive] = useState<WorkCategory>('all')
  const items = s.items.filter(item => active === 'all' || item.category === active)
  return (
    <section className="section work" id="work" data-reveal>
      <div className="work-head">
        <h2 className="display-title">{s.title}<span className="title-arrow">{s.arrow}</span></h2>
        <p className="section-body">{s.body}</p>
      </div>
      <div className="filter-row">
        {s.categories.map(c => (
          <button
            key={c.id}
            type="button"
            className={`pill filter mono ${active === c.id ? 'active' : ''}`}
            onClick={() => setActive(c.id)}
          >
            {c.label} <span>{c.count}</span>
          </button>
        ))}
      </div>
      <div className="work-grid">
        {items.map(item => (
          <figure className="work-card" key={item.title}>
            <div className="work-image"><img src={item.src} alt={item.alt} loading="lazy" /></div>
            <figcaption className="work-caption">
              <span className="circle-arrow"><ArrowUpRight size={16} /></span>
              <span className="work-name">{item.title}</span>
              <span className="pill pill-dark mono">{item.categoryLabel}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="center-actions">
        <a className="pill pill-outline mono" href={SITE.deckHref}>{s.more} <ArrowUpRight size={13} /></a>
        <a className="pill pill-blue mono" href={SITE.deckHref}>{s.archive} <ArrowUpRight size={13} /></a>
      </div>
    </section>
  )
}

function Services() {
  const s = SITE.services
  return (
    <section className="section services" id="services" data-reveal>
      <div className="services-head">
        <div>
          <div className="mono eyebrow">{s.eyebrow}</div>
          <h2 className="display-title">{s.title}<br />{s.titleAlt}</h2>
        </div>
        <div>
          <p className="section-body">{s.body}</p>
          <a className="pill pill-outline mono" href={s.allHref}>{s.all} <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="service-list">
        {s.items.map(item => (
          <article className="service-row" key={item.no}>
            <span className="mono service-no">{item.no}</span>
            <h3>{item.title}</h3>
            <div className="service-detail">
              <p>{item.body}</p>
              <div className="tag-row">
                {item.tags.map(t => <span className="pill pill-dark mono" key={t}>{t}</span>)}
              </div>
            </div>
            <span className="circle-arrow"><ArrowUpRight size={17} /></span>
          </article>
        ))}
      </div>
    </section>
  )
}

function QuickStart() {
  const s = SITE.quick
  return (
    <section className="section quick" data-reveal>
      <div className="quick-card">
        <div className="mono eyebrow">{s.eyebrow}</div>
        <h2 className="quick-title">{s.title}</h2>
        <p className="section-body">{s.body}</p>
        <a className="pill pill-blue mono" href={s.ctaHref}>{s.cta} <ArrowUpRight size={13} /></a>
        <div className="quick-steps">
          {s.steps.map(step => (
            <div className="quick-step" key={step.no}>
              <span className="mono">{step.no}</span>
              <strong>{step.title}</strong>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  const s = SITE.about
  return (
    <section className="section about" id="about" data-reveal>
      <div className="about-card about-head">
        <div className="mono eyebrow">{s.eyebrow}</div>
        <h2 className="display-title">{s.title}<br />{s.titleAlt}</h2>
      </div>
      <div className="about-card about-body">
        <p>{s.body}</p>
      </div>
      <div className="about-card about-closing">
        <p>{s.closing}</p>
      </div>
      <div className="about-stats">
        {s.stats.map(st => (
          <div className="stat-card" key={st.label}>
            <span className="mono">{st.label}</span>
            <strong>{st.value}</strong>
          </div>
        ))}
      </div>
      <div className="about-card tools-card">
        <div className="mono eyebrow">{s.toolsLabel}</div>
        <div className="tool-row">
          {s.tools.map(t => <span className="pill pill-dark mono" key={t}>{t}</span>)}
        </div>
      </div>
    </section>
  )
}

function BrandWall() {
  const s = SITE.brandWall
  const items = [...s.items, ...s.items]
  return (
    <section className="brandwall" aria-label="合作品牌">
      <div className="brandwall-head">
        <span className="mono eyebrow">{s.eyebrow}</span>
        <span className="mono brandwall-note">{s.note}</span>
      </div>
      <div className="brandwall-viewport">
        <div className="brandwall-track">
          {items.map((b, i) => (
            <span className="brandwall-item" key={`${b}-${i}`} aria-hidden={i >= s.items.length}>
              {b}
              <i className="brandwall-dot" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const s = SITE.faq
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="section faq" id="faq" data-reveal>
      <div className="faq-head">
        <div>
          <div className="mono eyebrow">{s.eyebrow}</div>
          <h2 className="display-title">{s.title}<br />{s.titleAlt}</h2>
          <p className="section-body">{s.body}</p>
        </div>
        <div>
          <p className="mono faq-contact">{s.contact}</p>
          <a className="pill pill-blue mono" href="#contact">{s.contactCta} <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <div className="faq-list">
        {s.items.map((item, i) => (
          <div className={`faq-item ${open === i ? 'open' : ''}`} key={item.q}>
            <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              <span className="mono faq-no">0{i + 1}</span>
              <span className="faq-q">{item.q}</span>
              <span className="faq-icon">{open === i ? <Minus size={18} /> : <Plus size={18} />}</span>
            </button>
            {open === i && <p className="faq-a">{item.a}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const s = SITE.contact
  const [copied, setCopied] = useState<'email' | 'wechat' | null>(null)
  async function copy(value: string, key: 'email' | 'wechat') {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      window.setTimeout(() => setCopied(null), 1800)
    } catch { setCopied(null) }
  }
  return (
    <section className="section contact" id="contact" data-reveal>
      <div className="mono eyebrow">{s.eyebrow}</div>
      <h2 className="display-title contact-title">{s.title}</h2>
      <p className="section-body">{s.body}</p>
      <div className="contact-actions">
        <a className="pill pill-blue mono" href={`mailto:${s.email}`}>{s.message} <ArrowUpRight size={13} /></a>
        <button className="pill pill-outline mono" type="button" onClick={() => copy(s.wechat, 'wechat')}>
          {copied === 'wechat' ? <Check size={13} /> : <Copy size={13} />} {copied === 'wechat' ? s.copied : s.schedule}
        </button>
      </div>
      <div className="contact-grid">
        <div>
          <div className="mono contact-label">{s.emailLabel}</div>
          <a href={`mailto:${s.email}`}>{s.email}</a>
          <button className="mono copy-link" type="button" onClick={() => copy(s.email, 'email')}>
            {copied === 'email' ? <Check size={13} /> : <Copy size={13} />} {copied === 'email' ? s.copied : SITE.contact.copy}
          </button>
        </div>
        <div>
          <div className="mono contact-label">{s.wechatLabel}</div>
          <strong>{s.wechat}</strong>
        </div>
        <div>
          <div className="mono contact-label">{s.languagesLabel}</div>
          <strong>{s.languages}</strong>
        </div>
      </div>
      <div className="contact-steps">
        <span className="mono">{s.step1}</span>
        <span className="mono">{s.step2}</span>
        <span className="mono">{s.next} <ArrowUpRight size={13} /></span>
      </div>
    </section>
  )
}

function Footer() {
  const f = SITE.footer
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-brand">{f.brand}</div>
          <p>{f.tagline}</p>
        </div>
        {f.columns.map(col => (
          <div className="footer-col" key={col.title}>
            <div className="mono footer-col-title">{col.title}</div>
            {col.links.map(l => <a key={l.label} href={l.href}>{l.label}</a>)}
          </div>
        ))}
      </div>
      <div className="footer-bottom mono">
        <span>{f.copyright}</span>
        <span>{f.seoul}</span>
      </div>
    </footer>
  )
}

export default function Landing() {
  useReveal()
  return (
    <div className="site">
      <TopNav />
      <main>
        <Hero />
        <Intro />
        <WorkSection />
        <BrandWall />
        <Services />
        <QuickStart />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
