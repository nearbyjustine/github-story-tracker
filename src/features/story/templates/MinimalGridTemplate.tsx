import type { StoryTemplateProps } from '../types'

export function MinimalGridTemplate({ metrics, githubLogin, includeReviews }: StoryTemplateProps) {
  const rows: Array<[string, number]> = [
    ['Commits', metrics.commits],
    ['Pull Requests', metrics.pullRequests],
    ['Merged PRs', metrics.mergedPrs],
    ['Streak Days', metrics.streakDays],
    ['LOC Added', metrics.linesAdded],
    ['LOC Removed', metrics.linesRemoved],
  ]

  if (includeReviews) {
    rows.push(['Reviews', metrics.reviews])
  }

  return (
    <div className="h-full w-full rounded-[36px] bg-[#f8fafc] p-9 text-slate-900">
      <div className="flex h-full flex-col justify-between rounded-[26px] border-2 border-slate-200 p-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Daily Build Log</p>
          <h3 className="text-4xl font-black leading-tight">{metrics.rangeLabel}</h3>
          <p className="font-semibold text-slate-600">@{githubLogin}</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {rows.map(([label, value]) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="text-[10px] uppercase tracking-wider text-slate-500">{label}</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
