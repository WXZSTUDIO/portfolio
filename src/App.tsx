import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ChevronLeft, ChevronRight, Grid2X2, StickyNote, Maximize2, Printer, X, Play, Pause,
} from 'lucide-react'
import { COMPANY, NOTES, SLIDE_TITLES } from './content'
import { SLIDES } from './components/Slides'

type Overlay = 'none' | 'overview' | 'notes'

export default function App() {
  const [current, setCurrent] = useState(0)
  const [overlay, setOverlay] = useState<Overlay>('none')
  const [notesRunning, setNotesRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [scale, setScale] = useState(1)
  const [isMobile, setIsMobile] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const touchX = useRef<number | null>(null)

  const total = SLIDES.length

  const go = useCallback((next: number) => {
    setCurrent((c) => Math.max(0, Math.min(total - 1, typeof next === 'number' ? next : c)))
    setOverlay('none')
  }, [total])

  const step = useCallback((dir: number) => {
    setCurrent((c) => Math.max(0, Math.min(total - 1, c + dir)))
    setOverlay('none')
  }, [total])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); step(1) }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); step(-1) }
      else if (e.key === 'Home') { e.preventDefault(); go(0) }
      else if (e.key === 'End') { e.preventDefault(); go(total - 1) }
      else if (e.key.toLowerCase() === 'g') { e.preventDefault(); setOverlay((o) => (o === 'overview' ? 'none' : 'overview')) }
      else if (e.key.toLowerCase() === 'n') { e.preventDefault(); setOverlay((o) => (o === 'notes' ? 'none' : 'notes')) }
      else if (e.key.toLowerCase() === 'f') { e.preventDefault(); toggleFullscreen() }
      else if (e.key === 'Escape') setOverlay('none')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step, go, total])

  useEffect(() => {
    if (!notesRunning) return
    const id = window.setInterval(() => setElapsed((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [notesRunning])

  useLayoutEffect(() => {
    function fit() {
      const el = stageRef.current
      if (!el) return
      const mobile = window.innerWidth <= 900
      setIsMobile(mobile)
      if (mobile) return
      const w = el.clientWidth
      const h = el.clientHeight
      setScale(Math.min(w / 1440, h / 810))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {})
    else document.exitFullscreen?.().catch(() => {})
  }

  const CurrentSlide = SLIDES[current]
  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0')
  const ss = String(elapsed % 60).padStart(2, '0')

  return (
    <>
      <div className="screen-only h-full w-full flex flex-col items-center justify-center gap-3 px-3 py-3 md:px-6 md:py-5">
        <div className={`w-full max-w-[1440px] ${isMobile ? '' : 'flex-1 min-h-0 flex items-center justify-center'}`}>
          <div
            ref={stageRef}
            className={`w-full ${isMobile ? '' : 'h-full max-h-[calc(100vh-104px)]'} relative`}
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1)
              touchX.current = null
            }}
          >
            {isMobile ? (
              <div className="w-full stage-shadow rounded-stage overflow-hidden mobile-stage">
                <CurrentSlide key={current} />
              </div>
            ) : (
              <div
                className="absolute left-1/2 top-1/2 origin-center stage-shadow rounded-stage overflow-hidden"
                style={{
                  width: 1440,
                  height: 810,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                }}
              >
                <CurrentSlide key={current} />
              </div>
            )}
          </div>
        </div>

        <div className="w-full max-w-[1440px] shrink-0 h-[3px] bg-hairline">
          <div className="progress-bar h-full" style={{ width: `${total > 1 ? (current / (total - 1)) * 100 : 0}%` }} />
        </div>

        <div className="screen-only shrink-0 w-full max-w-[1440px] bg-charcoal rounded-stage px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button className="hud-btn" onClick={() => step(-1)} disabled={current === 0} aria-label="上一页">
              <ChevronLeft size={13} /> <span className="hidden md:inline">PREV</span>
            </button>
            <button className="hud-btn" onClick={() => step(1)} disabled={current === total - 1} aria-label="下一页">
              <span className="hidden md:inline">NEXT</span> <ChevronRight size={13} />
            </button>
            <span className="font-mono text-[10px] text-stone/70 ml-2 tracking-widest">
              {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="hidden lg:inline font-body text-[10px] text-stone/40 ml-3 max-w-[26ch] truncate">
              {SLIDE_TITLES[current]}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button className={`hud-btn ${overlay === 'overview' ? 'active' : ''}`} onClick={() => setOverlay((o) => (o === 'overview' ? 'none' : 'overview'))}>
              <Grid2X2 size={13} /> <span className="hidden md:inline">G</span>
            </button>
            <button className={`hud-btn ${overlay === 'notes' ? 'active' : ''}`} onClick={() => setOverlay((o) => (o === 'notes' ? 'none' : 'notes'))}>
              <StickyNote size={13} /> <span className="hidden md:inline">N</span>
            </button>
            <button className="hud-btn" onClick={toggleFullscreen} aria-label="全屏">
              <Maximize2 size={13} /> <span className="hidden md:inline">F</span>
            </button>
            <button className="hud-btn" onClick={() => window.print()} aria-label="打印 PDF">
              <Printer size={13} /> <span className="hidden lg:inline">PDF</span>
            </button>
          </div>
        </div>
        <a href={COMPANY.credit.url} target="_blank" rel="noreferrer" className="screen-only shrink-0 font-mono text-[9px] text-graphite/60 hover:text-emerald transition-colors">
          {COMPANY.credit.label}
        </a>
      </div>

      {overlay === 'overview' && (
        <div className="screen-only fixed inset-0 z-40 bg-linen/98 overflow-auto p-5 md:p-10 fade-enter">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="eyebrow">OVERVIEW · G</div>
                <h2 className="font-display font-extrabold text-2xl md:text-4xl tracking-tight mt-1">全部 12 页</h2>
              </div>
              <button className="hud-btn !border-charcoal/20 !text-charcoal" onClick={() => setOverlay('none')} aria-label="关闭总览">
                <X size={15} />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {SLIDE_TITLES.map((title, i) => (
                <button key={title} className={`overview-card ${i === current ? 'current' : ''}`} onClick={() => go(i)}>
                  <div className="font-mono text-[10px] text-copper tracking-widest">{String(i + 1).padStart(2, '0')}</div>
                  <div className="font-display font-bold text-xs md:text-sm mt-3">{title}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {overlay === 'notes' && (
        <div className="screen-only fixed inset-0 z-40 bg-charcoal/97 text-stone overflow-auto p-5 md:p-10 fade-enter">
          <div className="max-w-[900px] mx-auto">
            <div className="flex items-start justify-between gap-4 mb-8">
              <div>
                <div className="eyebrow !text-copper">PRESENTER NOTES · N</div>
                <h2 className="font-display font-extrabold text-2xl md:text-4xl tracking-tight mt-2">
                  {String(current + 1).padStart(2, '0')} · {SLIDE_TITLES[current]}
                </h2>
              </div>
              <button className="hud-btn" onClick={() => setOverlay('none')} aria-label="关闭备注">
                <X size={15} />
              </button>
            </div>
            <div className="flex items-center gap-4 mb-8">
              <button className="hud-btn active" onClick={() => setNotesRunning((r) => !r)}>
                {notesRunning ? <Pause size={13} /> : <Play size={13} />}
                {notesRunning ? '暂停' : '开始'}
              </button>
              <span className="font-mono text-2xl md:text-4xl tracking-widest">{mm}:{ss}</span>
              <button className="hud-btn" onClick={() => setElapsed(0)}>重置</button>
            </div>
            <p className="font-body text-sm md:text-lg leading-8 text-stone/85 max-w-[70ch]">{NOTES[current]}</p>
            <div className="mt-10 pt-5 border-t border-stone/20 font-mono text-[9px] tracking-widest text-stone/40">
              ARROWS / SPACE — 翻页 · G — 总览 · N — 备注 · F — 全屏
            </div>
          </div>
        </div>
      )}

      <div className="print-root">
        {SLIDES.map((S, i) => (
          <div className="print-sheet" key={i}>
            <S />
          </div>
        ))}
      </div>
    </>
  )
}
