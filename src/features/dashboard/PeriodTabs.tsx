import clsx from 'clsx'
import type { TimeRange } from '../../lib/github/types'

const ranges: TimeRange[] = ['day', 'week', 'month']

interface PeriodTabsProps {
  value: TimeRange
  onChange: (value: TimeRange) => void
}

export function PeriodTabs({ value, onChange }: PeriodTabsProps) {
  return (
    <div className="inline-flex rounded-xl border border-slate-700 bg-slate-900/70 p-1">
      {ranges.map((range) => (
        <button
          key={range}
          type="button"
          onClick={() => onChange(range)}
          className={clsx(
            'rounded-lg px-4 py-2 text-sm font-semibold capitalize transition',
            value === range
              ? 'bg-cyan-500 text-slate-950'
              : 'text-slate-300 hover:bg-slate-800 hover:text-slate-100',
          )}
        >
          {range}
        </button>
      ))}
    </div>
  )
}
