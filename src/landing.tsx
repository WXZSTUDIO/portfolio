import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react'
import { SITE } from './site'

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
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })
    nodes.forEach(n => io.observe(n))
    return () => io.disconnect()
  }, [])
}

function Hero() {
  const h = SITE.hero
  return (
    <header className="hero" id="top">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <div className="ambient ambient-c" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-inner">
        <div className="mono eyebrow">{h.eyebrow}</div>
        <h1 className="hero-title" aria-label={`${h.lines[0]} ${h.lines[1]} ${h.lines[2]}`}>
          {h.lines.map((line, i) => <span key={line} className={`hero-line hero-line-${i + 1}`}>{line}</span>)}
        </h1>
        <p className="hero-season">{h.season}</p>
        <div className="hero-copy">
          <p>{h.intro}</p>
          <p>{h.introAlt}</p>
        </div>
      </div>
      <a className="scroll-cue mono" href="#motion"><ArrowDown size={13} /> {h.scroll}</a>
      <div className="hero-credits" data-reveal>
        <div className="mono credits-title">{h.creditsTitle}</div>
        <div className="credits-grid">
          {h.credits.map(c => (
            <div className="credit" key={c.role}>
              <div className="mono credit-role">{c.role}</div>
              <div className="credit-name">{c.name}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

function Metrics() {
  return (
    <section className="metrics" aria-label="WXZ STUDIO 概览">
      <div className="mono eyebrow">{SITE.metric.eyebrow}</div>
      <div className="metrics-grid">
        {SITE.metric.items.map(item => (
          <div className="metric" key={item.note}>
            <div className="metric-value"><span>{item.value}</span><small>{item.unit}</small></div>
            <div className="metric-label">{item.label}</div>
            <div className="mono metric-note">{item.note}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function MotionSection() {
  const s = SITE.motion
  const refs = useRef<(HTMLVideoElement | null)[]>([])
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    refs.current.forEach(v => {
      if (!v) return
      if (reduced) { v.pause(); return }
      v.play().catch(() => {})
    })
  }, [])
  return (
    <section className="section motion-section" id="motion" data-reveal>
      <div className="section-head">
        <div>
          <div className="mono eyebrow">{s.eyebrow}</div>
          <h2 className="section-title">{s.title}</h2>
        </div>
        <p className="section-body">{s.body}</p>
      </div>
      <div className="motion-grid">
        {s.items.map((item, i) => (
          <article className="motion-card" key={item.no}>
            <div className="motion-frame">
              <video
                ref={el => { refs.current[i] = el }}
                src={item.src}
                poster={item.poster}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                aria-label={`${item.title} 动态影像`}
              />
              <span className="mono motion-no">{item.no} / 03</span>
            </div>
            <div className="motion-meta">
              <div>
                <h3>{item.title}</h3>
                <div className="mono motion-en">{item.en}</div>
              </div>
              <p>{item.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function WorkSection() {
  const s = SITE.work
  return (
    <section className="section work-section" id="work" data-reveal>
      <div className="section-head">
        <div>
          <div className="mono eyebrow">{s.eyebrow}</div>
          <h2 className="section-title">{s.title}</h2>
        </div>
        <p className="section-body">{s.body}</p>
      </div>
      <div className="work-grid">
        {s.items.map((item, i) => (
          <figure className={`work-item work-item-${i + 1}`} key={item.title}>
            <div className="work-frame"><img src={item.src} alt={item.alt} loading="lazy" /></div>
            <figcaption>
              <span className="work-title">{item.title}</span>
              <span className="mono work-tag">{item.tag}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <a className="text-link" href={SITE.deckHref}>在 12 页资料中查看完整案例 <ArrowUpRight size={15} /></a>
    </section>
  )
}

function Capabilities() {
  const s = SITE.capabilities
  return (
    <section className="section cap-section" id="capabilities" data-reveal>
      <div className="mono eyebrow">{s.eyebrow}</div>
      <h2 className="section-title cap-title">{s.title}</h2>
      <div className="cap-grid">
        {s.items.map(item => (
          <article className="cap-card" key={item.no}>
            <div className="mono cap-no">{item.no}</div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <div className="cap-tags">
              {item.tags.map(t => <span className="mono tag" key={t}>{t}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const s = SITE.contact
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(s.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch { setCopied(false) }
  }
  return (
    <footer className="contact" id="contact" data-reveal>
      <div className="ambient ambient-d" />
      <div className="mono eyebrow">{s.eyebrow}</div>
      <h2 className="contact-title" aria-label={`${s.lines[0]} ${s.lines[1]} ${s.lines[2]}`}>
        {s.lines.map((line, i) => <span key={line} className={`hero-line hero-line-${i + 1}`}>{line}</span>)}
      </h2>
      <p className="contact-body">{s.body}</p>
      <div className="contact-grid">
        <div className="contact-item">
          <div className="mono contact-label">{s.emailLabel}</div>
          <a href={`mailto:${s.email}`}>{s.email}</a>
          <button className="copy-btn" onClick={copy} type="button">
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? s.copied : s.copy}
          </button>
        </div>
        <div className="contact-item">
          <div className="mono contact-label">{s.wechatLabel}</div>
          <div className="contact-value">{s.wechat}</div>
        </div>
        <div className="contact-item">
          <div className="mono contact-label">{s.languagesLabel}</div>
          <div className="contact-value">{s.languages}</div>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="mono">{s.footer}</span>
        <a className="mono footer-link" href={SITE.deckHref}>{s.backToDeck} <ArrowUpRight size={13} /></a>
      </div>
    </footer>
  )
}

export default function Landing() {
  useReveal()
  return (
    <div className="site">
      <nav className="topnav">
        <a className="brand" href="#top">{SITE.brand}</a>
        <div className="nav-links">
          {SITE.nav.map(n => <a key={n.href} href={n.href}>{n.label}</a>)}
        </div>
        <a className="deck-btn mono" href={SITE.deckHref}>{SITE.deckLabel} <ArrowUpRight size={13} /></a>
      </nav>
      <main>
        <Hero />
        <Metrics />
        <MotionSection />
        <WorkSection />
        <Capabilities />
      </main>
      <Contact />
    </div>
  )
}
