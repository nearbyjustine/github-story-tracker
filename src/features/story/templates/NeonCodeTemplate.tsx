import type { StoryTemplateProps } from '../types'

export function NeonCodeTemplate({ metrics, githubLogin, includeReviews }: StoryTemplateProps) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-[#020617] p-8 text-cyan-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(6,182,212,0.25),transparent_40%),radial-gradient(circle_at_80%_75%,rgba(168,85,247,0.2),transparent_40%)]" />
      <div className="relative flex h-full flex-col justify-between rounded-[28px] border border-cyan-400/40 bg-[#020617]/70 p-5 shadow-glow">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300/80">NeonCode.story</p>
          <p className="mt-2 font-mono text-sm text-cyan-200">@{githubLogin}</p>
          <h3 className="mt-3 text-4xl font-black text-white">{metrics.rangeLabel}</h3>
        </div>

        <div className="space-y-2 font-mono text-sm">
          <StatLine label="commits" value={metrics.commits} />
          <StatLine label="pull_requests" value={metrics.pullRequests} />
          <StatLine label="merged_prs" value={metrics.mergedPrs} />
          <StatLine label="streak_days" value={metrics.streakDays} />
          <StatLine label="loc_added" value={metrics.linesAdded} />
          <StatLine label="loc_removed" value={metrics.linesRemoved} />
          {includeReviews && <StatLine label="reviews" value={metrics.reviews} />}
          <StatLine label="top_repo" value={metrics.topRepos[0]?.repo ?? 'n/a'} />
        </div>
      </div>
    </div>
  )
}

function StatLine({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-cyan-400/30 bg-cyan-950/40 px-3 py-2">
      <span className="text-cyan-300">{label}</span>
      <span className="text-white">{value}</span>
    </div>
  )
}
