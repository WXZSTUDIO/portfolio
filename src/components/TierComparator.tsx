import { useState } from 'react'
import {
  PARTNERSHIP, SCALES, TIERS, TIER_MATRIX,
  type ScaleId, type TierId,
} from '../content'

export default function TierComparator() {
  const [tier, setTier] = useState<TierId>('regional')
  const [scale, setScale] = useState<ScaleId>('single')
  const activeTier = TIERS.find((t) => t.id === tier)!

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[9px] tracking-widest text-graphite mr-1">{PARTNERSHIP.tierLabel}</span>
        {TIERS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tier === t.id}
            onClick={() => setTier(t.id)}
            className={`badge transition-colors ${tier === t.id ? 'bg-emerald text-white border-emerald' : 'hover:border-emerald'}`}
          >
            {t.name}
          </button>
        ))}
        <span className="font-mono text-[9px] tracking-widest text-graphite ml-auto mr-1">{PARTNERSHIP.scaleLabel}</span>
        {SCALES.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={scale === s.id}
            onClick={() => setScale(s.id)}
            className={`badge transition-colors ${scale === s.id ? 'bg-charcoal text-white border-charcoal' : 'hover:border-charcoal'}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="text-xs text-graphite slide-sub">{activeTier.blurb} · {SCALES.find((s) => s.id === scale)!.detail}</div>

      <div className="rounded-plate border border-hairline overflow-hidden flex-1 min-h-0">
        <table className="w-full h-full border-collapse text-left">
          <thead>
            <tr className="bg-charcoal text-stone">
              <th className="p-3 md:p-4 font-mono text-[9px] tracking-widest font-normal w-[22%]">SCOPE</th>
              {TIERS.map((t) => (
                <th key={t.id} className={`p-3 md:p-4 align-top ${tier === t.id ? 'bg-emerald' : ''}`}>
                  <div className="font-display font-bold text-xs md:text-base leading-tight">{t.name}</div>
                  <div className="font-mono text-[8px] tracking-wider opacity-70 mt-1 hidden md:block">{t.en}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PARTNERSHIP.rows.map((row, ri) => (
              <tr key={row.key} className={ri % 2 ? 'bg-white/40' : 'bg-white/70'}>
                <th className="p-3 md:p-4 align-top border-t border-hairline font-normal">
                  <div className="text-xs md:text-sm font-medium">{row.label}</div>
                  <div className="font-mono text-[8px] tracking-wider text-graphite mt-1">{row.en}</div>
                </th>
                {TIERS.map((t) => {
                  const data = TIER_MATRIX[t.id][scale]
                  const value = data[row.key as keyof typeof data]
                  const isActive = tier === t.id
                  return (
                    <td key={t.id} className={`p-3 md:p-4 border-t border-hairline align-top ${isActive ? 'bg-emerald/10' : ''}`}>
                      <div className={`font-display font-bold text-sm md:text-xl leading-tight ${isActive ? 'text-emerald' : ''}`}>{value}</div>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
