import type { AggregatedMetrics } from '../../lib/github/types'
import { StoryComposer } from '../story/StoryComposer'

interface DashboardPageProps {
  metrics: AggregatedMetrics
  githubLogin: string
  includeReviews: boolean
  setIncludeReviews: (value: boolean) => void
}

export function DashboardPage({
  metrics,
  githubLogin,
  includeReviews,
  setIncludeReviews,
}: DashboardPageProps) {
  return (
    <div className="space-y-6">
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Commits" value={metrics.commits} />
        <MetricCard label="Pull Requests" value={metrics.pullRequests} />
        <MetricCard label="Merged PRs" value={metrics.mergedPrs} />
        <MetricCard label="Reviews" value={metrics.reviews} muted={!includeReviews} />
        <MetricCard label="LOC Added" value={metrics.linesAdded} />
        <MetricCard label="LOC Removed" value={metrics.linesRemoved} />
        <MetricCard label="Streak" value={`${metrics.streakDays} days`} />
        <MetricCard label="Net LOC" value={metrics.linesAdded - metrics.linesRemoved} />
      </section>

      <section className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-white">Top Active Repositories</h2>
          <label className="inline-flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              className="h-4 w-4 accent-cyan-400"
              checked={includeReviews}
              onChange={(event) => setIncludeReviews(event.target.checked)}
            />
            Include reviews in story card
          </label>
        </div>
        <div className="space-y-2">
          {metrics.topRepos.length === 0 && (
            <p className="text-sm text-slate-400">No repository activity found in this period.</p>
          )}
          {metrics.topRepos.map((repo) => (
            <div
              key={repo.repo}
              className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-900 px-3 py-2"
            >
              <p className="truncate text-sm font-medium text-slate-100">{repo.repo}</p>
              <span className="text-xs font-semibold text-cyan-300">{repo.score} pts</span>
            </div>
          ))}
        </div>
      </section>

      <StoryComposer metrics={metrics} githubLogin={githubLogin} includeReviews={includeReviews} />
    </div>
  )
}

function MetricCard({ label, value, muted }: { label: string; value: number | string; muted?: boolean }) {
  return (
    <article
      className={`rounded-2xl border p-4 ${
        muted
          ? 'border-slate-800 bg-slate-900/40 text-slate-500'
          : 'border-slate-700 bg-slate-900/70 text-slate-100'
      }`}
    >
      <p className="text-xs uppercase tracking-wide">{label}</p>
      <p className="mt-2 text-2xl font-extrabold">{value}</p>
    </article>
  )
}
