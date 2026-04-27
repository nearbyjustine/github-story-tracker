import type { StoryTemplateProps } from '../types'

export function VelocityTemplate({ metrics, githubLogin, includeReviews }: StoryTemplateProps) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-gradient-to-b from-fuchsia-600 via-indigo-700 to-slate-950 p-9 text-slate-100">
      <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl" />
      <div className="absolute -bottom-20 right-0 h-60 w-60 rounded-full bg-amber-300/30 blur-3xl" />
      <div className="relative flex h-full flex-col justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-fuchsia-100/80">Commit Pulse</p>
          <p className="mt-2 text-2xl font-bold">@{githubLogin}</p>
          <h3 className="mt-3 text-5xl font-black leading-tight">{metrics.rangeLabel}</h3>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Metric label="Commits" value={metrics.commits} />
          <Metric label="PRs" value={metrics.pullRequests} />
          <Metric label="Merged" value={metrics.mergedPrs} />
          <Metric label="Streak" value={`${metrics.streakDays}d`} />
          {includeReviews && <Metric label="Reviews" value={metrics.reviews} />}
          <Metric label="Net LOC" value={metrics.linesAdded - metrics.linesRemoved} />
        </div>
      </div>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur">
      <p className="text-[11px] uppercase tracking-wider text-white/70">{label}</p>
      <p className="mt-1 text-2xl font-bold text-white">{value}</p>
    </div>
  )
}
