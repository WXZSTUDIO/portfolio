import { HUBS, MAP, type Hub } from '../content'

type Props = {
  selected: string
  onSelect: (hub: Hub) => void
}

const LAND = [
  // north america
  'M120 110 L210 88 L268 108 L258 146 L222 162 L210 196 L176 188 L150 156 Z',
  // south america
  'M232 214 L276 226 L286 282 L262 340 L236 316 L228 262 Z',
  // europe
  'M462 104 L520 96 L540 122 L512 150 L474 144 L456 124 Z',
  // africa
  'M470 166 L536 162 L548 218 L516 282 L482 250 L466 200 Z',
  // asia
  'M548 92 L700 82 L790 112 L772 158 L706 178 L648 160 L588 170 L552 138 Z',
  // southeast asia / oceania
  'M726 196 L782 196 L800 236 L764 264 L728 240 Z',
  'M806 300 L868 292 L886 330 L852 356 L810 336 Z',
]

export default function WorldMap({ selected, onSelect }: Props) {
  const active = HUBS.find((h) => h.id === selected) ?? HUBS[0]
  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3">
      <div className="flex-1 min-h-0 relative rounded-plate border border-hairline bg-white/45 overflow-hidden">
        <svg viewBox="0 0 1000 400" className="absolute inset-0 w-full h-full" role="img" aria-label="全球项目足迹地图">
          <defs>
            <pattern id="mapgrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D8D3C8" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1000" height="400" fill="url(#mapgrid)" opacity="0.7" />
          {LAND.map((d, i) => (
            <path key={i} d={d} fill="#E2DED5" stroke="#CFC9BD" strokeWidth="1.2" />
          ))}
          {HUBS.map((h) => {
            const cx = (h.x / 100) * 1000
            const cy = (h.y / 100) * 400
            const isActive = h.id === selected
            return (
              <g
                key={h.id}
                className="hub-dot"
                role="button"
                tabIndex={0}
                aria-label={`${h.name} ${h.nameEn}`}
                aria-pressed={isActive}
                onClick={() => onSelect(h)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(h) } }}
                style={{ cursor: 'pointer' }}
              >
                <circle cx={cx} cy={cy} r={isActive ? 18 : 12} fill={isActive ? '#0F766E' : '#C26D3D'} opacity="0.18" />
                <circle cx={cx} cy={cy} r={isActive ? 8 : 6} fill={isActive ? '#0F766E' : '#C26D3D'} stroke="#F6F4EF" strokeWidth="2" />
                <text
                  x={cx + (h.id === 'seoul' ? -14 : 14)}
                  y={cy + (h.id === 'seoul' ? -14 : 4)}
                  textAnchor={h.id === 'seoul' ? 'end' : 'start'}
                  fontSize="12"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#4B5563"
                >
                  {h.nameEn.split(' · ')[0]}
                </text>
              </g>
            )
          })}
        </svg>
        <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-widest text-graphite/70">
          {MAP.hint}
        </span>
      </div>

      <div className="rounded-plate border border-hairline bg-white/70 p-4 md:p-5" aria-live="polite">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="eyebrow">{MAP.cardLabel} / {active.nameEn}</div>
            <h3 className="font-display font-extrabold tracking-tight text-xl md:text-3xl mt-1">{active.name}</h3>
          </div>
          <span className="badge border-emerald text-emerald">LIVE</span>
        </div>
        <p className="slide-sub mt-2 max-w-[52ch]">{active.note}</p>
        <div className="grid grid-cols-3 gap-3 mt-4 pt-3 border-t border-hairline">
          {[
            [MAP.fields.works, active.works],
            [MAP.fields.sector, active.sector],
            [MAP.fields.sla, active.sla],
          ].map(([label, value]) => (
            <div key={label}>
              <div className="font-mono text-[9px] tracking-wider text-graphite">{label}</div>
              <div className="font-display font-bold text-base md:text-xl mt-1 leading-tight">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
