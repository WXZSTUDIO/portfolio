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

function Hero() {
  const h = SITE.hero
  const zoneRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const zone = zoneRef.current
    const mark = markRef.current
    if (!zone || !mark) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      mark.style.transform = 'translate3d(0,0,0) scale(1)'
      return
    }

    let raf = 0
    const render = () => {
      raf = 0
      const rect = zone.getBoundingClientRect()
      // travel = tall outer region minus the one sticky viewport
      const travel = Math.max(1, rect.height - window.innerHeight)
      const p = Math.min(1, Math.max(0, -rect.top / travel))
      const eased = p * p * (3 - 2 * p) // smoothstep: shrinks across the whole scroll
      // Only transform changes → compositor-only, no layout/reflow, 60fps.
      // font-size is never touched.
      mark.style.transform = `translate3d(0,0,0) scale(${(1 - eased * 0.78).toFixed(4)})`
      // Scroll progress drives the holographic gradient + refraction halo.
      zone.style.setProperty('--p', p.toFixed(4))
      zone.style.setProperty('--flow', `${(p * 260).toFixed(2)}%`)
      zone.style.setProperty('--hue', `${(p * 220).toFixed(1)}deg`)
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

  const word = SITE.wordmark
  return (
    // Outer tall region: the scroll distance that drives the effect.
    <div className="hero-zone" id="top" ref={zoneRef}>
      {/* Inner sticky layer: the letters stay pinned at the screen centre. */}
      <header className="hero">
        <div className="hero-side hero-side-left mono hero-chrome">
          {h.left.map(t => <span key={t}>{t}</span>)}
        </div>

        <div className="hero-mark" ref={markRef} role="img" aria-label={`${SITE.brand} wordmark`}>
          <span className="mark-layer mark-halo" aria-hidden="true">{word}</span>
          <span className="mark-layer mark-refract" aria-hidden="true">{word}</span>
          <span className="mark-layer mark-glass" aria-hidden="true">{word}</span>
          <span className="mark-layer mark-sheen" aria-hidden="true">{word}</span>
          <span className="mark-layer mark-rim" aria-hidden="true">{word}</span>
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
